const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const { Phase, Week } = require('../models');
const { getChallengeState, loadContext, getSectionStatus } = require('../services/progressEngine');
const schedule = require('../services/schedule');

const router = express.Router();

// Apply authentication to all routes
router.use(authenticateToken);

// Check progress / unlock status.
// Access is computed dynamically from completion + schedule, so this
// endpoint reports the current state and next unlock info.
const checkAndUnlockProgress = async (req, res) => {
  try {
    const userId = req.user.id;
    const state = await getChallengeState(userId);

    if (!state) {
      return res.status(404).json({ message: 'User not found' });
    }

    const sched = state.schedule;
    const currentPhase = state.phases.find(p => !p.completed) || state.phases[state.phases.length - 1];
    const nextPhase = state.phases.find(p => !p.unlocked);

    res.json({
      message: sched.isRestDay
        ? 'Today is a rest day. Review what you have learned!'
        : 'Progress checked',
      schedule: sched,
      stats: state.stats,
      currentPhase: currentPhase ? { number: currentPhase.number, title: currentPhase.title } : null,
      nextUnlock: nextPhase ? {
        phase: nextPhase.number,
        title: nextPhase.title,
        firstDay: nextPhase.startDay,
        scheduledDate: schedule.scheduledDateForLearningDay(
          state.user.challengeStartDate, nextPhase.startDay
        )
      } : null
    });
  } catch (error) {
    console.error('Check progress error:', error);
    res.status(500).json({ message: 'Failed to check progress', error: error.message });
  }
};

// Get detailed progress for a specific phase (days 1-6 of that phase)
const getPhaseProgress = async (req, res) => {
  try {
    const { phaseId } = req.params;
    const userId = req.user.id;

    const state = await getChallengeState(userId);
    if (!state) {
      return res.status(404).json({ message: 'User not found' });
    }

    const phaseState = state.phases.find(p => p.id === parseInt(phaseId));
    if (!phaseState) {
      return res.status(404).json({ message: 'Phase not found' });
    }

    const days = state.days.filter(d => d.phaseNumber === phaseState.number);

    res.json({
      phase: phaseState,
      days,
      stats: {
        totalDays: phaseState.totalDays,
        completedDays: phaseState.completedDays,
        earnedPoints: phaseState.earnedPoints,
        totalPossiblePoints: phaseState.totalPossiblePoints,
        progressPercentage: phaseState.progressPercentage,
        isCompleted: phaseState.completed,
        unlocked: phaseState.unlocked
      }
    });
  } catch (error) {
    console.error('Get phase progress error:', error);
    res.status(500).json({ message: 'Failed to get phase progress', error: error.message });
  }
};

// Routes
router.post('/check-unlock', checkAndUnlockProgress);
router.get('/phase/:phaseId', getPhaseProgress);

module.exports = router;
