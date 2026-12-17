// Migration: upgrade to the 30-day challenge (5 phases x 6 learning days).
// - Adds new columns (Progress sections, User.challengeStartDate,
//   Content.assignmentRequiresApproval, nullable week dates).
// - Removes old curriculum rows (weeks/contents/progress/submissions/quiz
//   submissions) and reseeds the official 30-day curriculum.
// - Preserves all user accounts and authentication data.
const { sequelize } = require('../models');
const schedule = require('../services/schedule');
const curriculum = require('../seeders/curriculum30');

const run = async () => {
  console.log('Starting 30-day challenge migration...');

  // 1) Schema additions (idempotent)
  const alters = [
    `ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "challengeStartDate" DATE`,
    `ALTER TABLE "contents" ADD COLUMN IF NOT EXISTS "assignmentRequiresApproval" BOOLEAN DEFAULT true`,
    `ALTER TABLE "Progress" ADD COLUMN IF NOT EXISTS "assignmentApproved" BOOLEAN DEFAULT false`,
    `ALTER TABLE "Progress" ADD COLUMN IF NOT EXISTS "assignmentApprovedAt" TIMESTAMP WITH TIME ZONE`,
    `ALTER TABLE "Progress" ADD COLUMN IF NOT EXISTS "instructionCompleted" BOOLEAN DEFAULT false`,
    `ALTER TABLE "Progress" ADD COLUMN IF NOT EXISTS "instructionCompletedAt" TIMESTAMP WITH TIME ZONE`,
    `ALTER TABLE "Progress" ADD COLUMN IF NOT EXISTS "notesCompleted" BOOLEAN DEFAULT false`,
    `ALTER TABLE "Progress" ADD COLUMN IF NOT EXISTS "notesCompletedAt" TIMESTAMP WITH TIME ZONE`,
    `ALTER TABLE "Progress" ADD COLUMN IF NOT EXISTS "quizSubmitted" BOOLEAN DEFAULT false`,
    `ALTER TABLE "Progress" ADD COLUMN IF NOT EXISTS "quizSubmittedAt" TIMESTAMP WITH TIME ZONE`,
    `ALTER TABLE "Progress" ADD COLUMN IF NOT EXISTS "quizScore" INTEGER`,
    `ALTER TABLE "weeks" ALTER COLUMN "startDate" DROP NOT NULL`,
    `ALTER TABLE "weeks" ALTER COLUMN "endDate" DROP NOT NULL`
  ];
  for (const sql of alters) {
    await sequelize.query(sql);
  }
  console.log('Schema updated');

  // 2) Clear old curriculum data (users are preserved)
  await sequelize.query('DELETE FROM "Contents"');
  await sequelize.query('DELETE FROM "Progress"');
  await sequelize.query('DELETE FROM "Submission"');
  await sequelize.query('DELETE FROM "Submissions"');
  await sequelize.query('DELETE FROM quiz_submissions');
  await sequelize.query('DELETE FROM "Certificates"');
  await sequelize.query('DELETE FROM "weeks"');
  await sequelize.query('DELETE FROM "phases"');
  console.log('Old curriculum data cleared');

  // 3) Seed phases
  const { Phase, Week, Content, User } = require('../models');
  const phaseRows = [];
  for (const p of curriculum.phases) {
    const phase = await Phase.create({
      number: p.number,
      title: p.title,
      description: p.description,
      startWeek: p.startDay,
      endWeek: p.endDay,
      color: p.color,
      requiredPointsPercentage: 80,
      isActive: true
    });
    phaseRows.push(phase);
  }
  console.log('Phases created:', phaseRows.length);

  // 4) Seed days + content
  let dayCount = 0;
  for (const day of curriculum.days) {
    const phase = phaseRows.find(p => p.number === day.phase);
    const week = await Week.create({
      phaseId: phase.id,
      weekNumber: day.day,          // global learning day 1-30
      title: day.title,
      description: day.summary || '',
      startDate: null,
      endDate: null,
      maxPoints: 100,
      videoPoints: 40,
      assignmentPoints: 60,
      isActive: true,
      order: day.day
    });

    await Content.create({
      weekId: week.id,
      instructions: day.instructions,
      notes: day.notes,
      video1Url: day.video1Url || null,
      video1Title: day.video1Title || null,
      video1Duration: day.video1Duration || null,
      video2Url: day.video2Url || null,
      video2Title: day.video2Title || null,
      video2Duration: day.video2Duration || null,
      multipleChoiceQuestions: day.questions || [],
      assignmentDescription: day.assignment,
      assignmentGradingCriteria: day.gradingCriteria || null,
      assignmentRequiresApproval: true,
      resources: day.resources || [],
      isPublished: true
    });
    dayCount++;
  }
  console.log('Learning days created:', dayCount);

  // 5) Ensure every student has a challengeStartDate (default: today, EAT)
  const today = schedule.todayInAddis().toISOString().slice(0, 10);
  const [affected] = await User.update(
    { challengeStartDate: today },
    { where: { role: 'student', challengeStartDate: null } }
  );
  console.log(`challengeStartDate set for ${affected} student(s) -> ${today}`);

  console.log('Migration complete. 5 phases / 30 learning days / Sunday rest days.');
};

run()
  .then(() => sequelize.close())
  .catch(async (err) => {
    console.error('Migration failed:', err);
    await sequelize.close();
    process.exit(1);
  });
