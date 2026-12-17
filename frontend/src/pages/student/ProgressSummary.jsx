import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { studentAPI } from '../../services/api'
import Layout from '../../components/Layout'
import LoadingSpinner from '../../components/LoadingSpinner'
import ProgressBar from '../../components/ProgressBar'
import {
  CheckCircleIcon,
  LockClosedIcon,
  PlayIcon,
  TrophyIcon
} from '@heroicons/react/24/outline'
import { format } from 'date-fns'
import toast from 'react-hot-toast'

const ProgressSummary = () => {
  const [progressData, setProgressData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProgressSummary()
  }, [])

  const loadProgressSummary = async () => {
    try {
      const response = await studentAPI.getProgressSummary()
      setProgressData(response.data)
    } catch (error) {
      console.error('Failed to load progress summary:', error)
      toast.error('Failed to load progress summary')
    } finally {
      setLoading(false)
    }
  }

  const handleViewCertificate = async () => {
    try {
      const response = await studentAPI.getCertificate()
      if (response.data && response.data.certificateUrl) {
        const link = document.createElement('a')
        link.href = response.data.certificateUrl
        link.download = 'flutter-certificate.pdf'
        link.click()
        toast.success('Certificate downloaded successfully!')
      } else {
        toast.error('Certificate not available. Complete all 30 days to earn your certificate.')
      }
    } catch (error) {
      console.error('Failed to download certificate:', error)
      toast.error('Failed to download certificate')
    }
  }

  if (loading) {
    return (
      <Layout title="Progress Summary">
        <LoadingSpinner size="lg" text="Loading your progress..." />
      </Layout>
    )
  }

  if (!progressData) {
    return (
      <Layout title="Progress Summary">
        <div className="text-center py-12">
          <p className="text-gray-500">Failed to load progress data</p>
        </div>
      </Layout>
    )
  }

  const { stats, schedule, progressSummary, days } = progressData
  const totalDays = stats?.totalDays || 30
  const completedDays = stats?.completedDays || 0
  const overallProgress = stats?.overallProgress ?? (totalDays ? Math.round((completedDays / totalDays) * 100) : 0)
  const isCourseCompleted = stats?.completedDays === stats?.totalDays && stats?.totalDays > 0

  const getPhaseIcon = (phaseNumber) => ['🌱', '🚀', '⚙️', '🏗️', '🎓'][phaseNumber - 1] || '📚'

  const getPhaseColorClass = (phaseNumber) => {
    switch (phaseNumber) {
      case 1: return 'phase-foundation'
      case 2: return 'phase-intermediate'
      case 3: return 'phase-advanced'
      case 4: return 'phase-advanced'
      default: return 'phase-foundation'
    }
  }

  const getDayBadge = (status) => {
    switch (status) {
      case 'completed': return { label: 'Done', cls: 'bg-success-100 text-success-800' }
      case 'in-progress': return { label: 'In Progress', cls: 'bg-blue-100 text-blue-800' }
      case 'available': return { label: 'Available', cls: 'bg-primary-100 text-primary-800' }
      case 'pending-review': return { label: 'Pending Review', cls: 'bg-warning-100 text-warning-800' }
      case 'rest-day': return { label: 'Rest Day', cls: 'bg-purple-100 text-purple-800' }
      case 'not-scheduled': return { label: 'Upcoming', cls: 'bg-gray-100 text-gray-500' }
      default: return { label: 'Locked', cls: 'bg-gray-100 text-gray-500' }
    }
  }

  return (
    <Layout title="Progress Summary">
      <div className="space-y-6">
        {/* Overall Progress Card */}
        <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl p-3 sm:p-4 lg:p-6 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold mb-1 sm:mb-2">30-Day Flutter Challenge</h1>
              <p className="text-primary-100 text-xs sm:text-sm mb-2 sm:mb-4">
                {completedDays} of {totalDays} learning days completed
                {schedule?.isRestDay && ' · Today is a rest day'}
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 text-xs sm:text-sm">
                <div>
                  <div className="text-lg sm:text-xl lg:text-2xl font-bold">{completedDays}</div>
                  <div className="text-primary-200 text-[10px] sm:text-xs">Days Completed</div>
                </div>
                <div>
                  <div className="text-lg sm:text-xl lg:text-2xl font-bold">{totalDays - completedDays}</div>
                  <div className="text-primary-200 text-[10px] sm:text-xs">Days Remaining</div>
                </div>
                <div>
                  <div className="text-lg sm:text-xl lg:text-2xl font-bold">{stats?.totalPoints ?? 0}</div>
                  <div className="text-primary-200 text-[10px] sm:text-xs">Points Earned</div>
                </div>
                <div>
                  <div className="text-lg sm:text-xl lg:text-2xl font-bold">{overallProgress}%</div>
                  <div className="text-primary-200 text-[10px] sm:text-xs">Overall Progress</div>
                </div>
              </div>
            </div>
            <div className="hidden sm:block">
              <TrophyIcon className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 text-primary-200" />
            </div>
          </div>

          <div className="mt-6">
            <ProgressBar
              progress={overallProgress}
              color="warning"
              className="bg-primary-400"
            />
          </div>
        </div>

        {/* Phase Progress */}
        <div className="space-y-6">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Phase Progress</h2>

          {progressSummary.map((phase) => {
            const phaseDays = (days || []).filter(d => d.phaseNumber === phase.phase.number)
            return (
              <div key={phase.phase.id} className="card p-3 sm:p-4 lg:p-6">
                <div className="flex flex-col space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                  <div className="flex items-center space-x-3 sm:space-x-4">
                    <div className={`p-2 sm:p-3 lg:p-4 rounded-xl flex-shrink-0 ${getPhaseColorClass(phase.phase.number)} border-2`}>
                      <span className="text-lg sm:text-xl lg:text-3xl">{getPhaseIcon(phase.phase.number)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm sm:text-base lg:text-xl font-bold text-gray-900 truncate">
                        Phase {phase.phase.number}: {phase.phase.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600">
                        Days {phase.startDay}–{phase.endDay} · {phase.completedWeeks} of {phase.totalWeeks} days completed
                        {!phase.unlocked && ' · Locked'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col space-y-1 sm:space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        {phase.isCompleted ? (
                          <CheckCircleIcon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-success-500 mr-2" />
                        ) : (
                          <div className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 mr-2" />
                        )}
                        <span className="text-base sm:text-lg lg:text-2xl font-bold text-gray-900">
                          {phase.progressPercentage}%
                        </span>
                      </div>
                      <div className="text-xs sm:text-sm text-gray-600">
                        {phase.earnedPoints}/{phase.totalPossiblePoints} points
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <ProgressBar
                    progress={phase.progressPercentage}
                    color={phase.phase.number <= 2 ? 'success' : phase.phase.number === 3 ? 'warning' : 'primary'}
                  />
                </div>

                {/* Day chips for this phase */}
                {phaseDays.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {phaseDays.map((day) => {
                      const badge = getDayBadge(day.status)
                      return (
                        <Link
                          key={day.id}
                          to={day.status !== 'locked' && day.status !== 'not-scheduled' ? `/week/${day.id}` : '#'}
                          onClick={(e) => { if (day.status === 'locked' || day.status === 'not-scheduled') e.preventDefault() }}
                          className={`px-2 py-1 rounded text-[10px] sm:text-xs font-medium border ${badge.cls} ${
                            day.status === 'locked' || day.status === 'not-scheduled' ? 'opacity-60 cursor-not-allowed' : 'hover:opacity-80'
                          }`}
                          title={`Day ${day.dayNumber}: ${day.title}`}
                        >
                          D{day.dayNumber} {badge.label}
                        </Link>
                      )
                    })}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs sm:text-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] sm:text-xs font-medium ${
                      phase.isCompleted
                        ? 'bg-success-100 text-success-800'
                        : phase.progressPercentage > 0
                        ? 'bg-warning-100 text-warning-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {phase.isCompleted ? 'Completed' : phase.progressPercentage > 0 ? 'In Progress' : 'Not Started'}
                    </span>
                    {!phase.unlocked && (
                      <span className="px-2 py-1 rounded-full text-[10px] sm:text-xs font-medium bg-gray-100 text-gray-600 flex items-center">
                        <LockClosedIcon className="w-3 h-3 mr-1" /> Locked
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] sm:text-xs text-gray-600">
                    Complete all {phase.totalWeeks} days to unlock the next phase
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Quick Actions */}
        <div className="card p-3 sm:p-4 lg:p-6">
          <h2 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-3 sm:mb-4">Quick Actions</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            <Link
              to="/dashboard"
              className="flex items-center p-3 sm:p-4 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors"
            >
              <PlayIcon className="w-6 h-6 sm:w-8 sm:h-8 text-primary-600 mr-2 sm:mr-3" />
              <div>
                <div className="font-medium text-primary-900 text-sm sm:text-base">Continue Learning</div>
                <div className="text-xs sm:text-sm text-primary-600">Go to your dashboard</div>
              </div>
            </Link>

            <button
              onClick={handleViewCertificate}
              disabled={!isCourseCompleted}
              className={`flex items-center p-3 sm:p-4 rounded-lg transition-colors ${
                isCourseCompleted
                  ? 'bg-success-50 hover:bg-success-100 text-success-700'
                  : 'bg-gray-50 hover:bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              <TrophyIcon className={`w-6 h-6 sm:w-8 sm:h-8 mr-2 sm:mr-3 ${
                isCourseCompleted ? 'text-success-600' : 'text-gray-400'
              }`} />
              <div>
                <div className="font-medium text-sm sm:text-base">
                  {isCourseCompleted ? 'Download Certificate' : 'Certificate Locked'}
                </div>
                <div className="text-xs sm:text-sm">
                  {isCourseCompleted ? 'Get your certificate' : 'Complete all 30 days to unlock'}
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default ProgressSummary
