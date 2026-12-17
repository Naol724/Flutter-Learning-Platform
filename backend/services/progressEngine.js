// Progress engine: computes per-day completion, scheduling and access
// for the 30-day challenge (5 phases x 6 learning days, Sunday = rest).
const { Op } = require('sequelize');
const { Phase, Week, Content, Progress, Submission, QuizSubmission, User } = require('../models');
const schedule = require('./schedule');

// Load all data needed to evaluate a student's challenge state.
const loadContext = async (userId) => {
  const phases = await Phase.findAll({
    include: [{
      model: Week,
      as: 'weeks',
      include: [{ model: Content, as: 'content' }],
      order: [['weekNumber', 'ASC']]
    }],
    order: [['number', 'ASC']]
  });

  const weeks = phases.flatMap(p => p.weeks);
  const weekIds = weeks.map(w => w.id);

  const [progressRows, submissions, quizSubs] = await Promise.all([
    Progress.findAll({ where: { userId, weekId: { [Op.in]: weekIds } } }),
    Submission.findAll({
      where: { userId, weekId: { [Op.in]: weekIds } },
      order: [['submittedAt', 'DESC']]
    }),
    QuizSubmission.findAll({ where: { userId, weekId: { [Op.in]: weekIds } } })
  ]);

  return {
    phases,
    progressMap: new Map(progressRows.map(p => [p.weekId, p])),
    // latest submission per week
    submissionMap: submissions.reduce((m, s) => (m.has(s.weekId) ? m : m.set(s.weekId, s)), new Map()),
    quizMap: new Map(quizSubs.map(q => [q.weekId, q]))
  };
};

const assignmentRequired = (content) =>
  !!(content && (content.assignmentDescription || content.assignmentGradingCriteria));

// Section-level completion for a day. Completion is independent of access:
// it only reflects what the student has actually finished.
const getSectionStatus = (week, content, progress, submission, quiz) => {
  const requiresAssignment = assignmentRequired(content);
  const requiresApproval = !content || content.assignmentRequiresApproval !== false;

  const videoDone = !!(progress && (progress.videoWatched || (progress.videoProgress || 0) >= 90));
  const quizDone = !!(quiz || (progress && progress.quizSubmitted));
  const assignmentDone = !requiresAssignment
    ? true
    : requiresApproval
      ? !!(progress && progress.assignmentApproved) || (submission && submission.status === 'approved')
      : !!submission;

  return {
    instruction: !!(progress && progress.instructionCompleted),
    notes: !!(progress && progress.notesCompleted),
    video: videoDone,
    quiz: quizDone,
    assignment: assignmentDone,
    assignmentPendingReview: requiresAssignment && !!submission && submission.status === 'submitted',
    assignmentRequiresApproval: requiresApproval,
    completed:
      !!(progress && progress.instructionCompleted) &&
      !!(progress && progress.notesCompleted) &&
      videoDone && quizDone && assignmentDone
  };
};

const phaseOfDay = (dayNumber) => Math.ceil(dayNumber / schedule.DAYS_PER_PHASE);

// Build the full challenge state for a user: schedule context, per-day
// states (completed/in-progress/available/pending-review/locked/
// not-scheduled/rest-day/unpublished) and per-phase summaries.
const getChallengeState = async (userId) => {
  const user = await User.findByPk(userId);
  if (!user) return null;

  const ctx = await loadContext(userId);
  const sched = schedule.getScheduleContext(user.challengeStartDate);

  const allWeeks = ctx.phases
    .flatMap(p => p.weeks)
    .sort((a, b) => a.weekNumber - b.weekNumber);

  // 1) Completion per day (independent of access rules)
  const completionByDay = new Map();
  const sectionByDay = new Map();
  const progressByDay = new Map();
  const submissionByDay = new Map();
  const quizByDay = new Map();

  for (const week of allWeeks) {
    const progress = ctx.progressMap.get(week.id) || null;
    const submission = ctx.submissionMap.get(week.id) || null;
    const quiz = ctx.quizMap.get(week.id) || null;
    const sections = getSectionStatus(week, week.content, progress, submission, quiz);
    completionByDay.set(week.weekNumber, sections.completed);
    sectionByDay.set(week.weekNumber, sections);
    progressByDay.set(week.weekNumber, progress);
    submissionByDay.set(week.weekNumber, submission);
    quizByDay.set(week.weekNumber, quiz);
  }

  const allDaysDoneBefore = (dayNumber) => {
    for (let d = 1; d < dayNumber; d++) {
      if (!completionByDay.get(d)) return false;
    }
    return true;
  };

  // Phase unlock is evaluated once per phase: a phase opens when all days
  // of every previous phase are completed AND its first day has been
  // reached on the calendar. Once open, ALL scheduled days inside the
  // phase are accessible (students may work through them in any order).
  const phaseUnlockedMap = new Map();
  for (const phase of ctx.phases) {
    const { firstDay } = schedule.phaseDayRange(phase.number);
    const prevPhaseDaysDone = allDaysDoneBefore(firstDay);
    const firstDayScheduled = !!user.challengeStartDate &&
      schedule.isDayScheduled(user.challengeStartDate, firstDay);
    phaseUnlockedMap.set(phase.number, phase.number === 1
      ? !sched.isBeforeStart
      : firstDayScheduled && prevPhaseDaysDone);
  }

  // 2) Per-day access evaluation, in order.
  const dayStates = allWeeks.map((week) => {
    const dayNumber = week.weekNumber;
    const phaseNumber = phaseOfDay(dayNumber);
    const sections = sectionByDay.get(dayNumber);
    const progress = progressByDay.get(dayNumber);
    const submission = submissionByDay.get(dayNumber);
    const quiz = quizByDay.get(dayNumber);

    // Days open as soon as their phase is unlocked — the schedule only
    // controls when a phase unlocks, not individual days inside it.
    const published = !week.content || week.content.isPublished !== false;
    const phaseUnlocked = phaseUnlockedMap.get(phaseNumber);

    let status;
    let accessible;

    if (sections.completed) {
      status = 'completed';
      accessible = true;
    } else if (!published) {
      status = 'unpublished';
      accessible = false;
    } else if (sched.isRestDay) {
      // Sunday: review of completed content only; nothing new unlocks.
      status = 'rest-day';
      accessible = false;
    } else if (!phaseUnlocked) {
      status = 'locked';
      accessible = false;
    } else if (sections.assignmentPendingReview) {
      status = 'pending-review';
      accessible = true;
    } else {
      const anyProgress = progress && (
        progress.instructionCompleted || progress.notesCompleted ||
        progress.videoWatched || (progress.videoProgress || 0) > 0 ||
        progress.quizSubmitted || progress.assignmentSubmitted ||
        !!submission || !!quiz
      );
      status = anyProgress ? 'in-progress' : 'available';
      accessible = true;
    }

    return {
      id: week.id,
      dayNumber,
      phaseNumber,
      weekNumber: week.weekNumber,
      title: week.title,
      description: week.description,
      scheduledDate: user.challengeStartDate
        ? schedule.scheduledDateForLearningDay(user.challengeStartDate, dayNumber)
        : null,
      status,
      accessible,
      sections,
      completed: sections.completed,
      points: progress ? Math.min(progress.points || 0, week.maxPoints || 100) : 0,
      maxPoints: week.maxPoints,
      hasContent: !!week.content
    };
  });

  // 3) Phase summaries
  const phaseStates = ctx.phases.map((phase) => {
    const days = dayStates.filter(d => d.phaseNumber === phase.number);
    const completedDays = days.filter(d => d.completed).length;
    const totalDays = days.length;
    const earnedPoints = days.reduce((s, d) => s + d.points, 0);
    const totalPossible = days.reduce((s, d) => s + d.maxPoints, 0);
    const { firstDay, lastDay } = schedule.phaseDayRange(phase.number);
    const unlocked = phaseUnlockedMap.get(phase.number);

    return {
      id: phase.id,
      number: phase.number,
      title: phase.title,
      description: phase.description,
      color: phase.color,
      startDay: firstDay,
      endDay: lastDay,
      totalDays,
      completedDays,
      earnedPoints,
      totalPossiblePoints: totalPossible,
      progressPercentage: totalPossible > 0 ? Math.round((earnedPoints / totalPossible) * 100) : 0,
      unlocked,
      completed: completedDays === totalDays && totalDays > 0
    };
  });

  const completedCount = dayStates.filter(d => d.completed).length;
  const currentDay =
    dayStates.find(d => d.status === 'pending-review') ||
    dayStates.find(d => !d.completed && d.accessible) ||
    dayStates.find(d => !d.completed && d.status !== 'not-scheduled' && d.status !== 'rest-day') ||
    null;

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      currentPhase: user.currentPhase,
      currentWeek: user.currentWeek,
      totalPoints: user.totalPoints,
      challengeStartDate: user.challengeStartDate
    },
    schedule: sched,
    phases: phaseStates,
    days: dayStates,
    stats: {
      totalDays: schedule.TOTAL_DAYS,
      totalPhases: schedule.TOTAL_PHASES,
      completedDays: completedCount,
      remainingDays: schedule.TOTAL_DAYS - completedCount,
      overallProgress: Math.round((completedCount / schedule.TOTAL_DAYS) * 100),
      totalPoints: user.totalPoints,
      currentDay: currentDay ? currentDay.dayNumber : null,
      currentPhase: currentDay ? currentDay.phaseNumber : null
    }
  };
};

// Recompute a day's `completed` flag from all five sections.
const recomputeDayCompletion = async (userId, weekId) => {
  const ctx = await loadContext(userId);
  const week = ctx.phases.flatMap(p => p.weeks).find(w => w.id === parseInt(weekId));
  if (!week) return null;

  const progress = ctx.progressMap.get(week.id) || null;
  if (!progress) return null;

  const submission = ctx.submissionMap.get(week.id) || null;
  const quiz = ctx.quizMap.get(week.id) || null;
  const sections = getSectionStatus(week, week.content, progress, submission, quiz);
  const maxPoints = week.maxPoints || 100;

  await progress.update({
    completed: sections.completed,
    completedAt: sections.completed ? (progress.completedAt || new Date()) : null,
    // A day can never earn more than its max points
    points: Math.min(progress.points || 0, maxPoints)
  });

  // Refresh user total points
  const { User: U } = require('../models');
  const totalPoints = await Progress.sum('points', { where: { userId } });
  const user = await U.findByPk(userId);
  if (user) await user.update({ totalPoints: totalPoints || 0 });

  return sections;
};

// Can this student access this learning day right now? Used to guard
// week-detail, video-progress, quiz and assignment endpoints.
const canAccessDay = async (userId, weekId) => {
  const user = await User.findByPk(userId);
  if (!user) return { allowed: false, reason: 'User not found' };

  const ctx = await loadContext(userId);
  const week = ctx.phases.flatMap(p => p.weeks).find(w => w.id === parseInt(weekId));
  if (!week) return { allowed: false, reason: 'Day not found' };

  const state = await getChallengeState(userId);
  const day = state.days.find(d => d.id === week.id);
  if (!day) return { allowed: false, reason: 'Day not found' };

  if (day.accessible) return { allowed: true, day, state };
  return { allowed: false, reason: `Day is ${day.status}`, day };
};

// Stamp the student's challenge start date the first time they actually
// do learning work (Day 1). Admins can still pre-assign a date, which
// takes precedence because this only fills in a null value.
const ensureChallengeStarted = async (userId) => {
  const user = await User.findByPk(userId);
  if (user && !user.challengeStartDate) {
    await user.update({
      challengeStartDate: schedule.todayInAddis().toISOString().slice(0, 10)
    });
  }
};

module.exports = {
  loadContext,
  getSectionStatus,
  assignmentRequired,
  getChallengeState,
  canAccessDay,
  recomputeDayCompletion,
  ensureChallengeStarted
};
