const { Week, Content, QuizSubmission, Progress, User } = require('../models');
const { canAccessDay, loadContext, getSectionStatus, ensureChallengeStarted } = require('../services/progressEngine');

// Build a review of a quiz submission: per-question correctness,
// correct answers and explanations. Never trust client-side scores.
const buildQuizReview = (questions, answers) => {
  return (questions || []).map((q, index) => {
    const userAnswer = answers ? answers[index] : undefined;
    const correctAnswer = q.correctAnswer;
    return {
      index,
      question: q.question,
      options: q.options,
      userAnswer: userAnswer === undefined ? null : userAnswer,
      correctAnswer,
      isCorrect: userAnswer === correctAnswer,
      explanation: q.explanation || null,
      points: q.points || 1
    };
  });
};

// Submit quiz answers - evaluated securely on the backend
const submitQuiz = async (req, res) => {
  try {
    const { weekId } = req.params;
    const userId = req.user.id;

    let answers;
    if (req.body && typeof req.body === 'object') {
      answers = req.body.answers || req.body;
    }
    if (!answers || typeof answers !== 'object') {
      return res.status(400).json({ message: 'Answers are required' });
    }

    // Enforce day access (locked / rest day / unpublished / not scheduled)
    const access = await canAccessDay(userId, weekId);
    if (!access.allowed) {
      return res.status(403).json({ message: access.reason || 'This day is not accessible' });
    }

    await ensureChallengeStarted(userId);

    const week = await Week.findByPk(weekId, {
      include: [{ model: Content, as: 'content' }]
    });

    if (!week || !week.content) {
      return res.status(404).json({ message: 'Day or quiz not found' });
    }

    const questions = week.content.multipleChoiceQuestions || [];
    if (questions.length === 0) {
      return res.status(400).json({ message: 'No quiz questions available for this day' });
    }

    // Server-side evaluation
    const review = buildQuizReview(questions, answers);
    const score = review.filter(r => r.isCorrect).reduce((s, r) => s + r.points, 0);
    const maxScore = review.reduce((s, r) => s + r.points, 0);
    const percentage = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;

    // Upsert quiz submission (one per user per day)
    const [submission, created] = await QuizSubmission.findOrCreate({
      where: { userId, weekId },
      defaults: {
        answers,
        score,
        totalQuestions: questions.length,
        submittedAt: new Date()
      }
    });

    if (!created) {
      await submission.update({
        answers,
        score,
        totalQuestions: questions.length,
        submittedAt: new Date()
      });
    }

    // Update progress: quiz submitted + points
    let progress = await Progress.findOne({ where: { userId, weekId } });
    if (!progress) {
      progress = await Progress.create({ userId, weekId, isLocked: false });
    }

    const quizPoints = Math.round((percentage / 100) * (week.quizPoints || week.maxPoints * 0.4));
    await progress.update({
      quizSubmitted: true,
      quizSubmittedAt: new Date(),
      quizScore: score,
      quizPoints,
      points: Math.min((progress.points || 0) - (progress.quizPoints || 0) + quizPoints, week.maxPoints || 100)
    });

    // Recompute day completion
    const ctx = await loadContext(userId);
    const ctxWeek = ctx.phases.flatMap(p => p.weeks).find(w => w.id === week.id);
    const latestSubmission = ctx.submissionMap.get(week.id) || null;
    const sections = getSectionStatus(ctxWeek, ctxWeek.content, progress, latestSubmission, submission);
    await progress.update({
      completed: sections.completed,
      completedAt: sections.completed ? (progress.completedAt || new Date()) : null
    });

    // Update user total points
    const totalPoints = await Progress.sum('points', { where: { userId } });
    const user = await User.findByPk(userId);
    if (user) await user.update({ totalPoints: totalPoints || 0 });

    res.status(created ? 201 : 200).json({
      message: 'Quiz submitted successfully',
      score,
      maxScore,
      totalQuestions: questions.length,
      percentage,
      review,
      submission
    });
  } catch (error) {
    console.error('Quiz submission error:', error);
    res.status(500).json({ message: 'Failed to submit quiz', error: error.message });
  }
};

// Get quiz results with full review (correct answers + explanations)
const getQuizResults = async (req, res) => {
  try {
    const { weekId } = req.params;
    const userId = req.user.id;

    const submission = await QuizSubmission.findOne({
      where: { userId, weekId },
      include: [{
        model: Week,
        as: 'week',
        attributes: ['weekNumber', 'title']
      }]
    });

    if (!submission) {
      return res.status(404).json({ message: 'Quiz submission not found' });
    }

    const week = await Week.findByPk(weekId, {
      include: [{ model: Content, as: 'content' }]
    });
    const questions = week?.content?.multipleChoiceQuestions || [];
    const review = buildQuizReview(questions, submission.answers);

    res.json({
      submission,
      review,
      score: submission.score,
      totalQuestions: submission.totalQuestions,
      percentage: submission.totalQuestions > 0
        ? Math.round((submission.score / submission.totalQuestions) * 100)
        : 0
    });
  } catch (error) {
    console.error('Get quiz results error:', error);
    res.status(500).json({ message: 'Failed to get quiz results', error: error.message });
  }
};

module.exports = {
  submitQuiz,
  getQuizResults
};
