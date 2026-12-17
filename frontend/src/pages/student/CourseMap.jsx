import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../../components/Layout'
import LoadingSpinner from '../../components/LoadingSpinner'
import ProgressBar from '../../components/ProgressBar'
import { studentAPI, progressAPI } from '../../services/api'
import {
  AcademicCapIcon,
  LockClosedIcon,
  CheckCircleIcon,
  PlayIcon,
  MoonIcon,
  ChevronDownIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

const DAY_STATUS = {
  completed: { label: 'Completed', icon: CheckCircleIcon, cls: 'text-success-600' },
  'in-progress': { label: 'In Progress', icon: PlayIcon, cls: 'text-primary-600' },
  available: { label: 'Available', icon: PlayIcon, cls: 'text-primary-600' },
  'pending-review': { label: 'Pending Review', icon: ClockIconFallback, cls: 'text-warning-600' },
  locked: { label: 'Locked', icon: LockClosedIcon, cls: 'text-gray-400' },
  'not-scheduled': { label: 'Not Scheduled', icon: LockClosedIcon, cls: 'text-gray-300' },
  'rest-day': { label: 'Rest Day', icon: MoonIcon, cls: 'text-purple-500' },
  unpublished: { label: 'Coming Soon', icon: LockClosedIcon, cls: 'text-gray-300' }
}

// tiny fallback so the map above stays tidy
function ClockIconFallback(props) {
  return <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
}

const PhaseIcon = ({ number }) => ['🌱', '🚀', '⚙️', '🏆', '🎓'][number - 1] || '📚'

const CourseMap = () => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [checkingProgress, setCheckingProgress] = useState(false)
  const [expandedPhases, setExpandedPhases] = useState(new Set([1]))

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const response = await studentAPI.getDashboard()
      setData(response.data)
    } catch (error) {
      console.error('Failed to load course map:', error)
      toast.error('Failed to load course map')
    } finally {
      setLoading(false)
    }
  }

  const handleCheckUnlock = async () => {
    setCheckingProgress(true)
    try {
      const response = await progressAPI.checkUnlock()
      if (response.data?.message) toast.success(response.data.message)
      if (response.data?.schedule?.isRestDay) {
        toast('Today is a rest day — no new unlocks.', { icon: '🌙' })
      }
      await loadData()
    } catch (error) {
      toast.error('Failed to check progress')
    } finally {
      setCheckingProgress(false)
    }
  }

  const togglePhaseExpansion = (phaseId) => {
    setExpandedPhases(prev => {
      const next = new Set(prev)
      next.has(phaseId) ? next.delete(phaseId) : next.add(phaseId)
      return next
    })
  }

  if (loading) {
    return (
      <Layout title="Course Map">
        <LoadingSpinner size="lg" text="Loading course map..." />
      </Layout>
    )
  }

  if (!data) {
    return (
      <Layout title="Course Map">
        <div className="text-center py-12">
          <p className="text-gray-500">Failed to load course map</p>
        </div>
      </Layout>
    )
  }

  const { schedule, phases, days, stats } = data

  const getDayStatus = (day) => DAY_STATUS[day.status] || DAY_STATUS.locked

  return (
    <Layout title="Course Map">
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-4 sm:p-6 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold mb-1">30-Day Flutter Challenge</h1>
              <p className="text-blue-100 text-xs sm:text-sm mb-2">
                5 phases · 30 learning days · Monday–Saturday (Sunday = rest)
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm">
                <span className="flex items-center">
                  <AcademicCapIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-1" />
                  {stats.completedDays}/{stats.totalDays} days done
                </span>
                <span className="flex items-center">
                  <PlayIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-1" />
                  {schedule?.isRestDay
                    ? 'Rest Day today'
                    : schedule?.currentLearningDay
                    ? `Day ${schedule.currentLearningDay} of 30`
                    : stats.currentDay
                    ? `Next: Day ${stats.currentDay}`
                    : 'Challenge not started'}
                </span>
                {schedule?.nextRestDay && !schedule.isRestDay && (
                  <span className="flex items-center">
                    <MoonIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-1" />
                    Rest: {format(new Date(schedule.nextRestDay + 'T00:00:00'), 'EEE MMM d')}
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={handleCheckUnlock}
              disabled={checkingProgress}
              className="btn bg-white text-blue-700 hover:bg-blue-50 disabled:opacity-50 text-xs sm:text-sm px-3 sm:px-4 py-2 mt-3 sm:mt-0"
            >
              {checkingProgress ? 'Checking...' : 'Check Progress'}
            </button>
          </div>
        </div>

        {/* Phases */}
        <div className="space-y-6">
          {phases.map((phase) => {
            const phaseDays = days.filter(d => d.phaseNumber === phase.number)
            const isExpanded = expandedPhases.has(phase.id)
            const pct = phase.totalDays > 0 ? Math.round((phase.completedDays / phase.totalDays) * 100) : 0

            return (
              <div key={phase.id} className="card p-4 sm:p-6">
                <div
                  className="cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
                  onClick={() => togglePhaseExpansion(phase.id)}
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900">
                      {PhaseIcon(phase.number)} Phase {phase.number}: {phase.title}
                    </h2>
                    <div className="flex items-center space-x-2">
                      {phase.unlocked ? (
                        <span className="flex items-center text-xs sm:text-sm text-green-600">
                          <CheckCircleIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-1" />
                          <span className="hidden sm:inline">Unlocked</span>
                        </span>
                      ) : (
                        <span className="flex items-center text-xs sm:text-sm text-gray-400">
                          <LockClosedIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-1" />
                          <span className="hidden sm:inline">Locked</span>
                        </span>
                      )}
                      {isExpanded
                        ? <ChevronDownIcon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                        : <ChevronRightIcon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">{phase.description}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Days {phase.startDay}–{phase.endDay} · {phase.completedDays}/{phase.totalDays} complete
                  </p>
                  <div className="w-full bg-gray-200 rounded-full h-1.5 mt-3">
                    <div className="bg-blue-600 h-1.5 rounded-full transition-all" style={{ width: `${pct}%` }} />
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-4 space-y-3">
                    {phaseDays.map((day) => {
                      const st = getDayStatus(day)
                      const StatusIcon = st.icon
                      return (
                        <div
                          key={day.id}
                          className={`card p-3 sm:p-4 ${day.accessible ? 'hover:shadow-md transition-shadow' : 'opacity-75'}`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center flex-wrap gap-2">
                                <h3 className="text-sm sm:text-base font-semibold text-gray-900">
                                  Day {day.dayNumber}: {day.title}
                                </h3>
                                <span className={`inline-flex items-center text-xs font-medium ${st.cls}`}>
                                  <StatusIcon className="w-3.5 h-3.5 mr-1" />
                                  {st.label}
                                </span>
                                {day.scheduledDate && (
                                  <span className="text-[10px] sm:text-xs text-gray-400">
                                    {format(new Date(day.scheduledDate), 'EEE, MMM d')}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs sm:text-sm text-gray-600 mt-1 truncate">{day.description}</p>
                              {day.sections && (
                                <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2 text-[10px] sm:text-xs">
                                  {[
                                    ['Instruction', day.sections.instruction],
                                    ['Notes', day.sections.notes],
                                    ['Video', day.sections.video],
                                    ['Quiz', day.sections.quiz],
                                    ['Assignment', day.sections.assignment]
                                  ].map(([label, done]) => (
                                    <span key={label} className={done ? 'text-success-600' : 'text-gray-400'}>
                                      {done ? '✓' : '○'} {label}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                            <div className="flex items-center space-x-3 flex-shrink-0">
                              <span className="text-xs text-gray-500">{day.points}/{day.maxPoints} pts</span>
                              {day.accessible ? (
                                <Link to={`/week/${day.id}`} className="btn btn-primary flex items-center text-xs sm:text-sm px-3 py-1.5">
                                  <PlayIcon className="w-4 h-4 mr-1" />
                                  {day.completed ? 'Review' : day.status === 'pending-review' ? 'View' : 'Open'}
                                </Link>
                              ) : (
                                <span className="btn btn-secondary opacity-50 cursor-not-allowed text-xs sm:text-sm px-3 py-1.5 flex items-center">
                                  <LockClosedIcon className="w-4 h-4 mr-1" />
                                  {day.status === 'rest-day' ? 'Rest Day' : day.status === 'not-scheduled' ? 'Upcoming' : 'Locked'}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </Layout>
  )
}

export default CourseMap
