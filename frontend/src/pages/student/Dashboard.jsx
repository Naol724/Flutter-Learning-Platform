import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { studentAPI } from '../../services/api'
import Layout from '../../components/Layout'
import LoadingSpinner from '../../components/LoadingSpinner'
import ProgressBar from '../../components/ProgressBar'
import {
  AcademicCapIcon,
  TrophyIcon,
  DocumentTextIcon,
  PlayIcon,
  LockClosedIcon,
  CheckCircleIcon,
  CalendarDaysIcon,
  MoonIcon
} from '@heroicons/react/24/outline'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

const STATUS_STYLES = {
  completed: { label: 'Completed', cls: 'bg-success-100 text-success-800' },
  'in-progress': { label: 'In Progress', cls: 'bg-blue-100 text-blue-800' },
  available: { label: 'Available', cls: 'bg-primary-100 text-primary-800' },
  'pending-review': { label: 'Pending Review', cls: 'bg-warning-100 text-warning-800' },
  locked: { label: 'Locked', cls: 'bg-gray-100 text-gray-500' },
  'not-scheduled': { label: 'Upcoming', cls: 'bg-gray-100 text-gray-500' },
  'rest-day': { label: 'Rest Day', cls: 'bg-purple-100 text-purple-800' },
  unpublished: { label: 'Coming Soon', cls: 'bg-gray-100 text-gray-500' }
}

const Dashboard = () => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboard()
  }, [])

  const loadDashboard = async () => {
    try {
      const response = await studentAPI.getDashboard()
      setData(response.data)
    } catch (error) {
      console.error('Failed to load dashboard:', error)
      toast.error('Failed to load dashboard')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteSubmission = async (submissionId) => {
    if (!window.confirm('Are you sure you want to delete this submission?')) return
    try {
      await studentAPI.deleteSubmission(submissionId)
      toast.success('Submission deleted successfully')
      loadDashboard()
    } catch (error) {
      toast.error('Failed to delete submission')
    }
  }

  if (loading) {
    return (
      <Layout title="Dashboard">
        <LoadingSpinner size="lg" text="Loading your dashboard..." />
      </Layout>
    )
  }

  if (!data) {
    return (
      <Layout title="Dashboard">
        <div className="text-center py-12">
          <p className="text-gray-500">Failed to load dashboard data</p>
        </div>
      </Layout>
    )
  }

  const { user, schedule, phases, days, stats, recentSubmissions, certificate } = data
  const currentDay = days.find(d => d.dayNumber === stats.currentDay) ||
    days.find(d => !d.completed && d.accessible) || null
  const nextRestDayLabel = schedule?.nextRestDay
    ? format(new Date(schedule.nextRestDay + 'T00:00:00'), 'EEEE, MMM d')
    : null

  return (
    <Layout title="Dashboard">
      <div className="space-y-6">
        {/* Welcome + challenge header */}
        <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl p-4 sm:p-6 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-sm sm:text-base lg:text-xl font-bold mb-1 sm:mb-2">
                30-Day Flutter Challenge
              </h1>
              <p className="text-primary-100 text-[10px] sm:text-xs mb-2 sm:mb-4">
                Welcome back, {user.name}! Keep your streak going.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 sm:space-x-6 text-xs sm:text-sm">
                <div className="flex items-center">
                  <TrophyIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                  <span>{stats.totalPoints} points</span>
                </div>
                <div className="flex items-center">
                  <CalendarDaysIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                  <span>
                    {schedule?.challengeStartDate
                      ? `Started ${format(new Date(schedule.challengeStartDate + 'T00:00:00'), 'MMM d, yyyy')}`
                      : 'No start date'}
                  </span>
                </div>
                {schedule?.isRestDay && (
                  <div className="flex items-center">
                    <MoonIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                    <span>Rest Day</span>
                  </div>
                )}
              </div>
            </div>
            <div className="text-right mt-2 sm:mt-0">
              <div className="text-2xl sm:text-3xl font-bold mb-1">{stats.overallProgress}%</div>
              <div className="text-primary-200 text-xs sm:text-sm">
                {stats.completedDays}/{stats.totalDays} days complete
              </div>
            </div>
          </div>
        </div>

        {/* Rest day / schedule banner */}
        {schedule?.isRestDay && (
          <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 flex items-start">
            <MoonIcon className="w-6 h-6 text-purple-500 mr-3 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-purple-900">REST DAY</h3>
              <p className="text-sm text-purple-700">
                Take a break, review what you have learned, and prepare for the next week.
              </p>
            </div>
          </div>
        )}
        {!schedule?.isRestDay && nextRestDayLabel && (
          <div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 flex items-center text-sm text-gray-600">
            <MoonIcon className="w-4 h-4 text-gray-400 mr-2" />
            Next rest day: <span className="font-medium ml-1">{nextRestDayLabel}</span>
          </div>
        )}
        {!schedule?.challengeStartDate && !schedule?.isRestDay && (
          <div className="bg-primary-50 border border-primary-200 rounded-xl p-4 text-sm text-primary-800">
            Your 30-day challenge clock starts when you begin Day 1. Open Day 1 from the Course Map to start!
          </div>
        )}
        {schedule?.isBeforeStart && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-800">
            Your challenge starts on {format(new Date(schedule.challengeStartDate + 'T00:00:00'), 'EEEE, MMM d, yyyy')}.
            Check back then to begin Day 1!
          </div>
        )}

        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          <div className="card p-3 sm:p-4 lg:p-6">
            <div className="flex items-center">
              <div className="p-2 sm:p-3 bg-primary-100 rounded-lg">
                <AcademicCapIcon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-primary-600" />
              </div>
              <div className="ml-2 sm:ml-3 lg:ml-4">
                <p className="text-[10px] sm:text-xs text-gray-600">Current Phase</p>
                <p className="text-sm sm:text-base lg:text-lg font-bold text-gray-900">
                  {stats.currentPhase ? `Phase ${stats.currentPhase}` : '—'}
                </p>
              </div>
            </div>
          </div>
          <div className="card p-3 sm:p-4 lg:p-6">
            <div className="flex items-center">
              <div className="p-2 sm:p-3 bg-success-100 rounded-lg">
                <CheckCircleIcon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-success-600" />
              </div>
              <div className="ml-2 sm:ml-3 lg:ml-4">
                <p className="text-[10px] sm:text-xs text-gray-600">Days Completed</p>
                <p className="text-sm sm:text-base lg:text-lg font-bold text-gray-900">
                  {stats.completedDays}/{stats.totalDays}
                </p>
              </div>
            </div>
          </div>
          <div className="card p-3 sm:p-4 lg:p-6">
            <div className="flex items-center">
              <div className="p-2 sm:p-3 bg-warning-100 rounded-lg">
                <TrophyIcon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-warning-600" />
              </div>
              <div className="ml-2 sm:ml-3 lg:ml-4">
                <p className="text-[10px] sm:text-xs text-gray-600">Total Points</p>
                <p className="text-sm sm:text-base lg:text-lg font-bold text-gray-900">{stats.totalPoints}</p>
              </div>
            </div>
          </div>
          <div className="card p-3 sm:p-4 lg:p-6">
            <div className="flex items-center">
              <div className="p-2 sm:p-3 bg-purple-100 rounded-lg">
                <DocumentTextIcon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-purple-600" />
              </div>
              <div className="ml-2 sm:ml-3 lg:ml-4">
                <p className="text-[10px] sm:text-xs text-gray-600">Certificate</p>
                <p className="text-sm sm:text-base font-bold text-gray-900">
                  {certificate ? 'Earned' : 'In Progress'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Current day */}
          {currentDay && (
            <div className="card p-4 sm:p-6 border-2 border-primary-300">
              <h2 className="text-sm sm:text-lg font-bold text-gray-900 mb-3">Up Next</h2>
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-primary-600 font-medium">
                    Phase {currentDay.phaseNumber} · Day {currentDay.dayNumber}
                    {currentDay.scheduledDate && (
                      <span className="text-gray-400 font-normal">
                        {' '}· {format(new Date(currentDay.scheduledDate), 'EEE, MMM d')}
                      </span>
                    )}
                  </p>
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mt-1 truncate">
                    {currentDay.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">{currentDay.description}</p>
                  {currentDay.status === 'pending-review' && (
                    <span className="inline-block mt-2 text-xs bg-warning-100 text-warning-800 px-2 py-1 rounded-full">
                      Assignment pending admin review
                    </span>
                  )}
                </div>
                <Link
                  to={`/week/${currentDay.id}`}
                  className="btn btn-primary flex items-center text-xs sm:text-sm px-3 py-2 ml-3 flex-shrink-0"
                >
                  <PlayIcon className="w-4 h-4 mr-1" />
                  {currentDay.completed ? 'Review' : currentDay.status === 'pending-review' ? 'View' : 'Start'}
                </Link>
              </div>
              <div className="mt-4">
                <ProgressBar progress={currentDay.points} color="primary" />
                <p className="text-xs text-gray-500 mt-1">{currentDay.points}/{currentDay.maxPoints} pts</p>
              </div>
            </div>
          )}

          {/* Phase overview */}
          <div className="card p-4 sm:p-6">
            <h2 className="text-sm sm:text-lg font-bold text-gray-900 mb-3 sm:mb-4">Challenge Phases</h2>
            <div className="space-y-3 sm:space-y-4">
              {phases.map((phase) => {
                const pct = phase.totalDays > 0 ? Math.round((phase.completedDays / phase.totalDays) * 100) : 0
                return (
                  <div
                    key={phase.id}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      phase.completed
                        ? 'border-success-300 bg-success-50'
                        : phase.unlocked
                        ? 'border-primary-300 bg-primary-50'
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center flex-1 min-w-0">
                        <span className="text-lg mr-2 flex-shrink-0">
                          {phase.completed ? '✅' : phase.unlocked ? '🚀' : '🔒'}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-xs sm:text-sm font-semibold text-gray-900 truncate">
                            Phase {phase.number}: {phase.title}
                          </h3>
                          <p className="text-[10px] sm:text-xs text-gray-600">
                            Days {phase.startDay}–{phase.endDay}
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] sm:text-xs font-medium whitespace-nowrap ml-2">
                        {phase.completedDays}/{phase.totalDays} · {pct}%
                      </span>
                    </div>
                    <ProgressBar progress={pct} color={phase.number <= 2 ? 'success' : phase.number === 3 ? 'warning' : 'primary'} showPercentage={false} />
                  </div>
                )
              })}
            </div>
          </div>

          {/* Recent submissions */}
          <div className="card p-4 sm:p-6">
            <h2 className="text-sm sm:text-lg font-bold text-gray-900 mb-3 sm:mb-4">Recent Submissions</h2>
            {recentSubmissions && recentSubmissions.length > 0 ? (
              <div className="space-y-2 sm:space-y-3">
                {recentSubmissions.slice(0, 5).map((submission) => (
                  <div key={submission.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-gray-900 text-xs sm:text-sm truncate">
                          Day {submission.week?.weekNumber}: {submission.week?.title}
                        </p>
                        <p className="text-[10px] sm:text-xs text-gray-600">
                          {format(new Date(submission.submittedAt), 'MMM d, yyyy')}
                        </p>
                      </div>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium flex-shrink-0 ml-2 ${
                        submission.status === 'approved' ? 'bg-success-100 text-success-800'
                        : submission.status === 'rejected' ? 'bg-red-100 text-red-800'
                        : submission.status === 'reviewed' ? 'bg-primary-100 text-primary-800'
                        : 'bg-warning-100 text-warning-800'
                      }`}>
                        {submission.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-end space-x-2 mt-2">
                      {submission.week && (
                        <Link to={`/week/${submission.week.id}`} className="text-xs bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700">
                          View
                        </Link>
                      )}
                      <button onClick={() => handleDeleteSubmission(submission.id)} className="text-xs bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700">
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 sm:py-8">
                <DocumentTextIcon className="w-8 h-8 sm:w-12 sm:h-12 text-gray-300 mx-auto mb-2 sm:mb-4" />
                <p className="text-sm sm:text-base text-gray-500">No submissions yet</p>
                <p className="text-xs sm:text-sm text-gray-400">Submit your first assignment to see it here</p>
              </div>
            )}
          </div>
        </div>

        {/* Upcoming days strip */}
        <div className="card p-4 sm:p-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm sm:text-lg font-bold text-gray-900">Learning Days</h2>
            <Link to="/course-map" className="text-xs sm:text-sm text-primary-600 hover:text-primary-800 font-medium">
              View full course map →
            </Link>
          </div>
          <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-10 gap-2">
            {days.map((day) => {
              const style = STATUS_STYLES[day.status] || STATUS_STYLES.locked
              const isCurrent = day.dayNumber === stats.currentDay
              return (
                <Link
                  key={day.id}
                  to={day.accessible ? `/week/${day.id}` : '#'}
                  onClick={(e) => { if (!day.accessible) e.preventDefault() }}
                  className={`relative flex flex-col items-center p-2 rounded-lg border text-center transition-all ${
                    day.completed
                      ? 'bg-success-50 border-success-300'
                      : day.accessible
                      ? 'bg-primary-50 border-primary-300 hover:bg-primary-100'
                      : 'bg-gray-50 border-gray-200 opacity-60'
                  } ${isCurrent ? 'ring-2 ring-primary-500' : ''}`}
                  title={`Day ${day.dayNumber}: ${day.title}`}
                >
                  <span className="text-[10px] text-gray-500">D{day.dayNumber}</span>
                  <span className="text-xs font-semibold text-gray-800 leading-tight line-clamp-2 mt-0.5">
                    {day.completed ? '✓' : day.status === 'pending-review' ? '…' : day.status === 'available' || day.status === 'in-progress' ? '▶' : day.status === 'rest-day' ? '☾' : '🔒'}
                  </span>
                  {isCurrent && <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary-500 rounded-full" />}
                </Link>
              )
            })}
          </div>
          <div className="flex flex-wrap gap-3 mt-3 text-[10px] sm:text-xs text-gray-500">
            {Object.entries(STATUS_STYLES).slice(0, 6).map(([k, v]) => (
              <span key={k} className="flex items-center">
                <span className={`inline-block w-2 h-2 rounded-full mr-1 ${k === 'completed' ? 'bg-success-500' : k === 'available' || k === 'in-progress' ? 'bg-primary-500' : k === 'pending-review' ? 'bg-warning-500' : k === 'rest-day' ? 'bg-purple-400' : 'bg-gray-300'}`} />
                {v.label}
              </span>
            ))}
          </div>
        </div>

        {/* Certificate */}
        {certificate && (
          <div className="card p-4 sm:p-6 bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-200 rounded-lg">
                <TrophyIcon className="w-8 h-8 text-yellow-600" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-bold text-yellow-900">Congratulations! You've earned your certificate!</h3>
                <p className="text-xs text-yellow-700">You completed the 30-Day Flutter Challenge</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default Dashboard
