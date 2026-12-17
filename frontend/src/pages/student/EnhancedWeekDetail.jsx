import React, { useState, useEffect, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  PlayIcon,
  DocumentTextIcon,
  QuestionMarkCircleIcon,
  ClipboardDocumentCheckIcon,
  ArrowLeftIcon,
  CheckCircleIcon,
  ClockIcon,
  AcademicCapIcon,
  XCircleIcon
} from '@heroicons/react/24/outline'
import ReactPlayer from 'react-player'
import { studentAPI, quizAPI } from '../../services/api'
import toast from 'react-hot-toast'
import Layout from '../../components/Layout'
import LoadingSpinner from '../../components/LoadingSpinner'

const EnhancedWeekDetail = () => {
  const { weekId } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [submittingQuiz, setSubmittingQuiz] = useState(false)
  const [completingSection, setCompletingSection] = useState(null)
  const [week, setWeek] = useState(null)
  const [activeTab, setActiveTab] = useState('instructions')
  const [quizAnswers, setQuizAnswers] = useState({})
  const [quizSubmitted, setQuizSubmitted] = useState(false)
  const [quizResults, setQuizResults] = useState(null)
  const [expandedQuestions, setExpandedQuestions] = useState({})
  const lastVideoUpdate = useRef(0)

  useEffect(() => {
    loadWeekDetails()
    loadQuizResults()
  }, [weekId])

  const loadWeekDetails = async () => {
    try {
      setLoading(true)
      const response = await studentAPI.getWeekDetails(weekId)
      setWeek(response.data.week)
    } catch (error) {
      console.error('Failed to load day details:', error)
      toast.error(error.response?.data?.message || 'Failed to load day details')
      if (error.response?.status === 403) navigate('/course-map')
    } finally {
      setLoading(false)
    }
  }

  const loadQuizResults = async () => {
    try {
      const response = await quizAPI.getQuizResults(weekId)
      const { submission, review, score, totalQuestions, percentage } = response.data
      if (submission) {
        setQuizAnswers(submission.answers || {})
        setQuizResults({ score, maxScore: score, totalQuestions, percentage, review, submittedAt: submission.submittedAt })
        setQuizSubmitted(true)
      }
    } catch (error) {
      // Quiz not submitted yet, that's okay
    }
  }

  const handleSectionComplete = async (section) => {
    try {
      setCompletingSection(section)
      await studentAPI.completeSection(weekId, section)
      toast.success(`${section === 'instruction' ? 'Instructions' : 'Notes'} marked complete`)
      await loadWeekDetails()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update')
    } finally {
      setCompletingSection(null)
    }
  }

  const handleVideoProgress = async (progressData) => {
    // Throttle progress updates to every ~5 seconds
    const now = Date.now()
    if (now - lastVideoUpdate.current < 5000 && progressData.played < 0.95) return
    lastVideoUpdate.current = now
    try {
      await studentAPI.updateVideoProgress(weekId, {
        videoProgress: Math.round(progressData.played * 100),
        completed: progressData.played >= 0.95
      })
      if (progressData.played >= 0.95) {
        toast.success('Video watched! Points awarded.')
        loadWeekDetails()
      }
    } catch (error) {
      // Silent fail for progress tracking
    }
  }

  const handleQuizSubmit = async () => {
    try {
      const questions = week?.content?.multipleChoiceQuestions || []
      if (questions.length === 0) {
        toast.error('No quiz questions available for this day')
        return
      }
      const answeredCount = Object.keys(quizAnswers).length
      if (answeredCount !== questions.length) {
        toast.error(`Please answer all questions before submitting (${answeredCount}/${questions.length} answered)`)
        return
      }

      setSubmittingQuiz(true)
      const response = await quizAPI.submitQuiz(weekId, quizAnswers)
      const { score, maxScore, totalQuestions, percentage, review, submission } = response.data

      toast.success(`Quiz submitted! Score: ${score}/${maxScore}`)
      setQuizResults({ score, maxScore, totalQuestions, percentage, review, submittedAt: submission?.submittedAt })
      setQuizSubmitted(true)
      loadWeekDetails()
    } catch (error) {
      console.error('Failed to submit quiz:', error)
      toast.error(error.response?.data?.message || 'Failed to submit quiz')
    } finally {
      setSubmittingQuiz(false)
    }
  }

  const handleAnswerChange = (questionIndex, answer) => {
    setQuizAnswers(prev => ({
      ...prev,
      [questionIndex]: answer
    }))
  }

  const toggleQuestionExpansion = (questionIndex) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [questionIndex]: !prev[questionIndex]
    }))
  }

  const tabs = [
    { id: 'instructions', name: 'Instructions', icon: DocumentTextIcon },
    { id: 'notes', name: 'Notes', icon: DocumentTextIcon },
    { id: 'videos', name: 'Video', icon: PlayIcon },
    { id: 'quiz', name: 'Quiz', icon: QuestionMarkCircleIcon },
    { id: 'assignment', name: 'Assignment', icon: ClipboardDocumentCheckIcon }
  ]

  if (loading) {
    return (
      <Layout>
        <LoadingSpinner size="lg" text="Loading day details..." />
      </Layout>
    )
  }

  if (!week) {
    return (
      <Layout>
        <div className="text-center py-12">
          <p className="text-gray-500">Day not found or not accessible</p>
          <Link to="/course-map" className="btn btn-primary mt-4">
            Back to Course Map
          </Link>
        </div>
      </Layout>
    )
  }

  const content = week.content
  const progress = week.progress?.[0]
  const latestSubmission = week.submissions?.[0]
  const questions = content?.multipleChoiceQuestions || []
  const review = quizResults?.review || []
  const dayNumber = week.weekNumber
  const phaseNumber = Math.ceil(dayNumber / 6)

  const sectionDone = {
    instruction: !!progress?.instructionCompleted,
    notes: !!progress?.notesCompleted,
    video: !!progress?.videoWatched || (progress?.videoProgress || 0) >= 90,
    quiz: !!quizSubmitted || !!progress?.quizSubmitted,
    assignment: !!progress?.assignmentApproved || latestSubmission?.status === 'approved'
  }

  const SectionBadge = ({ done }) => done ? (
    <span className="inline-flex items-center text-xs font-medium text-success-700 bg-success-100 px-2 py-0.5 rounded-full ml-2">
      <CheckCircleIcon className="w-3 h-3 mr-1" /> Done
    </span>
  ) : null

  const MarkCompleteButton = ({ section, done }) => done ? null : (
    <button
      onClick={() => handleSectionComplete(section)}
      disabled={completingSection === section}
      className="btn btn-secondary text-xs px-3 py-1.5 mt-3"
    >
      {completingSection === section ? 'Saving...' : `Mark ${section === 'instruction' ? 'Instructions' : 'Notes'} Complete`}
    </button>
  )

  return (
    <Layout>
      <div className="max-w-6xl mx-auto py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0 mb-4 sm:mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
              <button
                onClick={() => navigate(-1)}
                className="btn btn-secondary flex items-center text-xs sm:text-sm px-2 py-1 sm:px-3 sm:py-2 w-full sm:w-auto justify-center"
              >
                <ArrowLeftIcon className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                Back
              </button>
              <div className="text-center sm:text-left">
                <p className="text-xs text-primary-600 font-medium">
                  Phase {phaseNumber} · Day {dayNumber}
                </p>
                <h1 className="text-sm sm:text-base lg:text-lg font-bold text-gray-900">
                  Day {dayNumber}: {week.title}
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">{week.description}</p>
              </div>
            </div>

            <div className="text-center sm:text-right">
              <div className="text-xs sm:text-sm text-gray-600 mb-1">Day Progress</div>
              <div className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
                {progress?.points || 0}/{week.maxPoints || 100}
              </div>
              {progress?.completed && (
                <span className="inline-flex items-center text-xs font-medium text-success-700 bg-success-100 px-2 py-0.5 rounded-full mt-1">
                  <CheckCircleIcon className="w-3 h-3 mr-1" /> Day Complete
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-1 sm:space-x-8 px-2 sm:px-6 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center py-2 sm:py-4 px-1 sm:px-2 border-b-2 font-medium text-xs sm:text-sm whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                  <span className="hidden xs:inline">{tab.name}</span>
                  <span className="xs:hidden text-[10px]">{tab.name.slice(0, 3)}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-3 sm:p-4 lg:p-6">
            {/* Instructions Tab */}
            {activeTab === 'instructions' && (
              <div className="prose max-w-none">
                <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">
                  Day Instructions
                  <SectionBadge done={sectionDone.instruction} />
                </h3>
                {content?.instructions ? (
                  <div className="whitespace-pre-wrap text-gray-700 bg-gray-50 p-3 sm:p-4 rounded-lg text-xs sm:text-sm">
                    {content.instructions}
                  </div>
                ) : (
                  <p className="text-gray-500 text-xs sm:text-sm">No instructions available yet.</p>
                )}
                <MarkCompleteButton section="instruction" done={sectionDone.instruction} />
              </div>
            )}

            {/* Notes Tab */}
            {activeTab === 'notes' && (
              <div className="prose max-w-none">
                <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">
                  Learning Notes
                  <SectionBadge done={sectionDone.notes} />
                </h3>
                {content?.notes ? (
                  <div className="whitespace-pre-wrap text-gray-700 bg-gray-50 p-3 sm:p-4 rounded-lg text-xs sm:text-sm">
                    {content.notes}
                  </div>
                ) : (
                  <p className="text-gray-500 text-xs sm:text-sm">No notes available yet.</p>
                )}
                <MarkCompleteButton section="notes" done={sectionDone.notes} />
              </div>
            )}

            {/* Video Tab */}
            {activeTab === 'videos' && (
              <div className="space-y-4 sm:space-y-6">
                <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">
                  Video Lesson
                  <SectionBadge done={sectionDone.video} />
                </h3>
                {sectionDone.video && (
                  <div className="bg-success-50 border border-success-200 rounded-lg p-3 text-sm text-success-800">
                    Video watched — {(progress?.videoProgress || 100)}% complete.
                  </div>
                )}

                {content?.video1Url && (
                  <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">
                      {content.video1Title || 'Video Lesson'}
                    </h4>
                    <div className="aspect-video bg-black rounded-lg overflow-hidden mb-2 sm:mb-3">
                      <ReactPlayer
                        url={content.video1Url}
                        width="100%"
                        height="100%"
                        controls
                        onProgress={handleVideoProgress}
                      />
                    </div>
                    <p className="text-xs text-gray-500">
                      Watch at least 90% of the video to mark this section complete.
                    </p>
                  </div>
                )}

                {!content?.video1Url && (
                  <p className="text-gray-500 text-xs sm:text-sm">No video lesson available yet.</p>
                )}
              </div>
            )}

            {/* Quiz Tab */}
            {activeTab === 'quiz' && (
              <div className="space-y-4 sm:space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-semibold">
                    Quiz
                    <SectionBadge done={sectionDone.quiz} />
                  </h3>
                  {!quizSubmitted && questions.length > 0 && (
                    <button
                      onClick={() => {
                        const allExpanded = questions.reduce((acc, _, index) => {
                          acc[index] = !expandedQuestions[index];
                          return acc;
                        }, {});
                        setExpandedQuestions(allExpanded);
                      }}
                      className="text-xs sm:text-sm text-primary-600 hover:text-primary-800 font-medium"
                    >
                      {Object.values(expandedQuestions).every(Boolean) ? 'Collapse All' : 'Expand All'}
                    </button>
                  )}
                </div>

                {quizSubmitted && quizResults ? (
                  <div className="space-y-4">
                    <div className={`rounded-lg p-3 sm:p-4 border ${
                      quizResults.percentage >= 70
                        ? 'bg-success-50 border-success-200'
                        : 'bg-warning-50 border-warning-200'
                    }`}>
                      <h4 className={`font-semibold mb-2 text-sm sm:text-base ${
                        quizResults.percentage >= 70 ? 'text-success-800' : 'text-warning-800'
                      }`}>
                        Quiz Results — {quizResults.percentage}%
                      </h4>
                      <p className={quizResults.percentage >= 70 ? 'text-success-700' : 'text-warning-700'}>
                        Score: {quizResults.score}/{quizResults.maxScore} ({quizResults.totalQuestions} questions)
                      </p>
                      {quizResults.submittedAt && (
                        <p className="text-[10px] sm:text-xs mt-1 opacity-75">
                          Submitted: {new Date(quizResults.submittedAt).toLocaleString()}
                        </p>
                      )}
                    </div>

                    {/* Per-question review */}
                    <div className="space-y-3">
                      {questions.map((question, index) => {
                        const item = review[index]
                        if (!item) return null
                        return (
                          <div key={index} className={`border rounded-lg p-3 sm:p-4 ${
                            item.isCorrect ? 'border-success-200 bg-success-50' : 'border-red-200 bg-red-50'
                          }`}>
                            <div className="flex items-start space-x-2">
                              {item.isCorrect ? (
                                <CheckCircleIcon className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
                              ) : (
                                <XCircleIcon className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                              )}
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-gray-900 text-sm">
                                  Q{index + 1}: {question.question}
                                </p>
                                <div className="mt-2 space-y-1">
                                  {(question.options || []).map((option, optIndex) => {
                                    const isUserPick = item.userAnswer === optIndex
                                    const isCorrectOpt = item.correctAnswer === optIndex
                                    return (
                                      <div
                                        key={optIndex}
                                        className={`flex items-center text-xs px-2 py-1 rounded ${
                                          isCorrectOpt
                                            ? 'bg-success-100 text-success-800 font-medium'
                                            : isUserPick
                                            ? 'bg-red-100 text-red-800'
                                            : 'text-gray-600'
                                        }`}
                                      >
                                        <span className="mr-2 font-semibold">{String.fromCharCode(65 + optIndex)}.</span>
                                        <span className="flex-1">{option}</span>
                                        {isCorrectOpt && <CheckCircleIcon className="w-3.5 h-3.5 ml-2 text-success-600" />}
                                        {isUserPick && !isCorrectOpt && <XCircleIcon className="w-3.5 h-3.5 ml-2 text-red-600" />}
                                        {isUserPick && <span className="ml-2 text-[10px] uppercase tracking-wide opacity-75">your choice</span>}
                                      </div>
                                    )
                                  })}
                                </div>
                                {item.explanation && (
                                  <p className="text-xs text-gray-600 mt-2 bg-white/60 p-2 rounded">
                                    <strong>Explanation:</strong> {item.explanation}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ) : (
                  <>
                    {questions.length > 0 ? (
                      <>
                        {questions.map((question, index) => (
                          <div key={index} className="bg-gray-50 border border-gray-200 rounded-lg overflow-hidden">
                            <button
                              onClick={() => toggleQuestionExpansion(index)}
                              className="w-full px-3 py-2 sm:px-4 sm:py-3 text-left flex items-center justify-between hover:bg-gray-100 transition-colors"
                            >
                              <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
                                <div className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                                  quizAnswers[index] !== undefined
                                    ? 'border-success-500 bg-success-500'
                                    : 'border-gray-300'
                                }`}>
                                  {quizAnswers[index] !== undefined && (
                                    <svg className="w-2 h-2 sm:w-3 sm:h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                  )}
                                </div>
                                <span className="text-xs sm:text-sm font-medium text-gray-900 truncate">
                                  Q{index + 1}: {question.question.length > 50 ? question.question.substring(0, 50) + '...' : question.question}
                                </span>
                              </div>
                              <svg
                                className={`w-4 h-4 text-gray-400 transition-transform flex-shrink-0 ${
                                  expandedQuestions[index] ? 'rotate-180' : ''
                                }`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </button>

                            {expandedQuestions[index] && (
                              <div className="px-3 pb-3 sm:px-4 sm:pb-4 border-t border-gray-200">
                                <div className="pt-3">
                                  <h4 className="font-semibold text-gray-900 mb-2 text-xs sm:text-sm">
                                    {question.question}
                                  </h4>
                                  <div className="space-y-1 sm:space-y-2">
                                    {(question.options || []).map((option, optIndex) => (
                                      <label key={optIndex} className="flex items-start sm:items-center space-x-2 sm:space-x-3 cursor-pointer p-2 rounded hover:bg-gray-100 transition-colors">
                                        <input
                                          type="radio"
                                          name={`question-${index}`}
                                          value={optIndex}
                                          checked={quizAnswers[index] === optIndex}
                                          onChange={() => handleAnswerChange(index, optIndex)}
                                          className="w-3 h-3 sm:w-4 sm:h-4 text-primary-600 mt-0.5 sm:mt-0 flex-shrink-0"
                                        />
                                        <span className="text-xs sm:text-sm text-gray-700 leading-tight">
                                          {String.fromCharCode(65 + optIndex)}. {option}
                                        </span>
                                      </label>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}

                        <div className="mt-4 sm:mt-6">
                          <button
                            onClick={handleQuizSubmit}
                            disabled={submittingQuiz || Object.keys(quizAnswers).length !== questions.length}
                            className="btn btn-primary flex items-center disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm px-3 py-2 sm:px-4 sm:py-2.5 w-full sm:w-auto"
                          >
                            <AcademicCapIcon className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                            {submittingQuiz ? 'Submitting...' : 'Submit Quiz'}
                          </button>
                          <p className="text-[10px] sm:text-xs text-gray-600 mt-2">
                            Please answer all questions before submitting.
                            {' '}({Object.keys(quizAnswers).length}/{questions.length} answered)
                          </p>
                        </div>
                      </>
                    ) : (
                      <p className="text-gray-500">No quiz questions available yet.</p>
                    )}
                  </>
                )}
              </div>
            )}

            {/* Assignment Tab */}
            {activeTab === 'assignment' && (
              <div className="space-y-4 sm:space-y-6">
                <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">
                  Assignment
                  <SectionBadge done={sectionDone.assignment} />
                </h3>

                {/* Submission status */}
                {latestSubmission && (
                  <div className={`rounded-lg p-3 sm:p-4 border ${
                    latestSubmission.status === 'approved' ? 'bg-success-50 border-success-200'
                    : latestSubmission.status === 'rejected' ? 'bg-red-50 border-red-200'
                    : 'bg-warning-50 border-warning-200'
                  }`}>
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <h4 className={`font-semibold text-sm sm:text-base ${
                        latestSubmission.status === 'approved' ? 'text-success-800'
                        : latestSubmission.status === 'rejected' ? 'text-red-800'
                        : 'text-warning-800'
                      }`}>
                        {latestSubmission.status === 'approved' ? 'Assignment Approved'
                          : latestSubmission.status === 'rejected' ? 'Assignment Rejected'
                          : latestSubmission.status === 'reviewed' ? 'Assignment Reviewed'
                          : 'Pending Admin Review'}
                      </h4>
                      {latestSubmission.score !== null && latestSubmission.score !== undefined && (
                        <span className="text-sm font-bold">Score: {latestSubmission.score}</span>
                      )}
                    </div>
                    <p className="text-xs mt-1 opacity-75">
                      Submitted: {new Date(latestSubmission.submittedAt).toLocaleString()}
                    </p>
                    {latestSubmission.feedback && (
                      <div className="mt-2 text-xs bg-white/60 p-2 rounded">
                        <strong>Feedback:</strong> {latestSubmission.feedback}
                      </div>
                    )}
                  </div>
                )}

                {content?.assignmentDescription ? (
                  <>
                    <div className="bg-gray-50 p-3 sm:p-4 rounded-lg mb-3 sm:mb-4">
                      <div className="whitespace-pre-wrap text-gray-700 text-xs sm:text-sm">
                        {content.assignmentDescription}
                      </div>
                    </div>

                    {content?.assignmentDeadline && (
                      <div className="bg-warning-50 border border-warning-200 rounded-lg p-3 sm:p-4 mb-3 sm:mb-4">
                        <div className="flex items-center">
                          <ClockIcon className="w-4 h-4 sm:w-5 sm:h-5 text-warning-600 mr-2" />
                          <span className="text-warning-800 font-medium text-xs sm:text-sm">
                            Deadline: {new Date(content.assignmentDeadline).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    )}

                    {content?.assignmentGradingCriteria && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4 mb-3 sm:mb-4">
                        <h4 className="font-semibold text-blue-800 mb-2 text-sm sm:text-base">Grading Criteria</h4>
                        <div className="whitespace-pre-wrap text-blue-700 text-xs sm:text-sm">
                          {content.assignmentGradingCriteria}
                        </div>
                      </div>
                    )}

                    <div className="text-center">
                      <Link
                        to={`/week/${weekId}/submit-assignment`}
                        className="btn btn-primary text-xs sm:text-sm px-3 py-2 sm:px-4 sm:py-2.5 w-full sm:w-auto"
                      >
                        {latestSubmission ? 'Submit Again' : 'Submit Assignment'}
                      </Link>
                      <p className="text-[10px] sm:text-xs text-gray-500 mt-2">
                        Assignments are reviewed by an admin before counting toward day completion.
                      </p>
                    </div>
                  </>
                ) : (
                  <p className="text-gray-500 text-xs sm:text-sm">No assignment available yet.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default EnhancedWeekDetail
