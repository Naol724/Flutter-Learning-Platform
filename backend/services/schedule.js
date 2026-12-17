// Challenge scheduling utilities.
// Rules: learning days are Monday-Saturday; Sunday is always a rest day.
// Schedules are computed per student from their challengeStartDate in
// the Africa/Addis_Ababa timezone (EAT, UTC+3, no DST).

const TIMEZONE_OFFSET_HOURS = 3; // Africa/Addis_Ababa = UTC+3 year-round
const DAYS_PER_PHASE = 6;
const TOTAL_DAYS = 30;
const TOTAL_PHASES = 5;

const DAY_MS = 24 * 60 * 60 * 1000;

// Get "today" as a Date at midnight UTC representing the calendar date
// in Africa/Addis_Ababa.
const todayInAddis = (now = new Date()) => {
  const addis = new Date(now.getTime() + TIMEZONE_OFFSET_HOURS * 60 * 60 * 1000);
  return new Date(Date.UTC(addis.getUTCFullYear(), addis.getUTCMonth(), addis.getUTCDate()));
};

// JS getUTCDay: 0=Sunday ... 6=Saturday
const isSunday = (date) => date.getUTCDay() === 0;
const isLearningDay = (date) => !isSunday(date);

const addDays = (date, n) => new Date(date.getTime() + n * DAY_MS);

// Parse a DATEONLY string / Date into a UTC-midnight Date.
const toUtcDate = (value) => {
  if (!value) return null;
  if (value instanceof Date) {
    return new Date(Date.UTC(value.getUTCFullYear(), value.getUTCMonth(), value.getUTCDate()));
  }
  const [y, m, d] = String(value).slice(0, 10).split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};

// First learning day (Mon-Sat) on or after the given date.
const firstLearningDayOnOrAfter = (date) => {
  let d = toUtcDate(date);
  while (isSunday(d)) d = addDays(d, 1);
  return d;
};

// The calendar date of learning day N (1-30) for a student.
// day1 = first Mon-Sat on/after challengeStartDate; each subsequent
// learning day skips Sundays.
const scheduledDateForLearningDay = (challengeStartDate, learningDayNumber) => {
  if (!challengeStartDate || learningDayNumber < 1) return null;
  let d = firstLearningDayOnOrAfter(challengeStartDate);
  let count = 1;
  while (count < learningDayNumber) {
    d = addDays(d, 1);
    if (isLearningDay(d)) count += 1;
  }
  return d;
};

// Learning-day number for a calendar date relative to the student's
// challenge start. Returns null for Sundays and dates before day 1.
const learningDayNumberForDate = (challengeStartDate, date) => {
  const start = firstLearningDayOnOrAfter(challengeStartDate);
  const target = toUtcDate(date);
  if (target < start || isSunday(target)) return null;

  let d = start;
  let n = 1;
  while (d < target) {
    d = addDays(d, 1);
    if (isLearningDay(d)) n += 1;
  }
  return n <= TOTAL_DAYS ? n : null;
};

// How many scheduled learning days have fully elapsed before today
// (i.e. learning days whose scheduled date is strictly before today).
// On a learning day, today itself counts as "arrived" but not elapsed
// for unlock purposes we use learningDayNumberForDate(today) instead.
const elapsedLearningDays = (challengeStartDate, today = todayInAddis()) => {
  if (!challengeStartDate) return 0;
  const t = toUtcDate(today);
  const start = firstLearningDayOnOrAfter(challengeStartDate);
  if (t < start) return 0;
  // count learning days d where start <= d < t
  let d = start;
  let n = 0;
  while (d < t) {
    if (isLearningDay(d)) n += 1;
    d = addDays(d, 1);
  }
  return Math.min(n, TOTAL_DAYS);
};

// Learning day number for today (null on Sunday or before start/after end).
const currentLearningDay = (challengeStartDate, today = todayInAddis()) =>
  challengeStartDate ? learningDayNumberForDate(challengeStartDate, today) : null;

// First day number of a phase (1-5) and last day number.
const phaseDayRange = (phaseNumber) => ({
  firstDay: (phaseNumber - 1) * DAYS_PER_PHASE + 1,
  lastDay: phaseNumber * DAYS_PER_PHASE
});

// Is `dayNumber` (1-30) scheduled to have arrived by `today`?
const isDayScheduled = (challengeStartDate, dayNumber, today = todayInAddis()) => {
  const scheduled = scheduledDateForLearningDay(challengeStartDate, dayNumber);
  if (!scheduled) return false;
  return scheduled <= toUtcDate(today);
};

// Next Sunday on/after today (for "upcoming rest day" display).
const nextRestDay = (today = todayInAddis()) => {
  let d = toUtcDate(today);
  while (!isSunday(d)) d = addDays(d, 1);
  return d;
};

// Today's schedule context for a student.
const getScheduleContext = (challengeStartDate, today = todayInAddis()) => {
  const t = toUtcDate(today);
  const start = challengeStartDate ? firstLearningDayOnOrAfter(challengeStartDate) : null;
  const dayNumber = challengeStartDate ? learningDayNumberForDate(challengeStartDate, t) : null;
  const challengeFinished =
    !!start && elapsedLearningDays(challengeStartDate, t) >= TOTAL_DAYS && dayNumber === null;

  return {
    timezone: 'Africa/Addis_Ababa',
    today: t.toISOString().slice(0, 10),
    isRestDay: isSunday(t),
    isBeforeStart: !!start && t < start,
    challengeFinished,
    currentLearningDay: dayNumber, // null on Sunday / before start / after end
    elapsedLearningDays: elapsedLearningDays(challengeStartDate, t),
    nextRestDay: nextRestDay(t).toISOString().slice(0, 10),
    challengeStartDate: start ? start.toISOString().slice(0, 10) : null
  };
};

module.exports = {
  TIMEZONE_OFFSET_HOURS,
  DAYS_PER_PHASE,
  TOTAL_DAYS,
  TOTAL_PHASES,
  todayInAddis,
  isSunday,
  isLearningDay,
  toUtcDate,
  firstLearningDayOnOrAfter,
  scheduledDateForLearningDay,
  learningDayNumberForDate,
  elapsedLearningDays,
  currentLearningDay,
  phaseDayRange,
  isDayScheduled,
  nextRestDay,
  getScheduleContext
};
