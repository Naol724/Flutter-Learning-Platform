import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { EyeIcon, EyeSlashIcon, ArrowLeftIcon, CodeBracketIcon } from '@heroicons/react/24/outline'
import LoadingSpinner from '../components/LoadingSpinner'
import GoogleSignInButton from '../components/GoogleSignInButton'

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [validationErrors, setValidationErrors] = useState({})

  const { register, loginWithGoogle, isFirebaseConfigured, error, clearError } = useAuth()
  const navigate = useNavigate()
  const [googleLoading, setGoogleLoading] = useState(false)
  const [showEmailForm, setShowEmailForm] = useState(!isFirebaseConfigured)

  const handleGoogleLogin = async () => {
    setGoogleLoading(true)
    const result = await loginWithGoogle()
    if (result.success) {
      navigate(result.user.role === 'admin' ? '/admin' : '/dashboard')
    }
    setGoogleLoading(false)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))

    // Clear errors when user starts typing
    if (error) clearError()
    if (validationErrors[name]) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const errors = {}

    if (!formData.name.trim()) {
      errors.name = 'Name is required'
    } else if (formData.name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters'
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email'
    }

    if (!formData.password) {
      errors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters'
    }

    if (!formData.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password'
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match'
    }

    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsLoading(true)

    const result = await register(formData.name, formData.email, formData.password)

    if (result.success) {
      if (result.requiresEmailVerification) {
        // Redirect to email verification page - NO OTP exposure
        navigate(`/email-verification?email=${encodeURIComponent(formData.email)}`)
      } else {
        // Fallback for old behavior
        navigate('/dashboard')
      }
    }

    setIsLoading(false)
  }

  return (
    <div className="lp-body min-h-screen relative flex items-center justify-center py-12 px-4 sm:px-6 overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[420px] h-[420px] rounded-full bg-indigo-700/25 lp-auth-orb" />
        <div className="absolute -bottom-40 -left-40 w-[420px] h-[420px] rounded-full bg-cyan-500/15 lp-auth-orb" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Back to home */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-300 transition-colors mb-6"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          Back to home
        </Link>

        <div className="lp-glass rounded-3xl p-6 sm:p-9 shadow-2xl shadow-black/40">
          {/* Header */}
          <div className="text-center">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-6 group">
              <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform">
                <CodeBracketIcon className="w-6 h-6 text-white" />
              </span>
            </Link>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Create your account
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Join the 30-day Flutter challenge and start building
            </p>
          </div>

          {/* Challenge info */}
          <div className="mt-6 rounded-xl p-4 bg-gradient-to-r from-indigo-600/30 to-cyan-500/20 border border-indigo-400/25">
            <h3 className="font-semibold text-white text-sm mb-2">⚡ 30-Day Flutter Challenge</h3>
            <ul className="text-xs space-y-1 text-slate-300">
              <li>• 5 phases · 30 learning days · Sunday rest days</li>
              <li>• Daily lessons, auto-graded quizzes & projects</li>
              <li>• Finish with a portfolio-ready Flutter app</li>
            </ul>
          </div>

          <GoogleSignInButton loading={googleLoading} disabled={isLoading} onClick={handleGoogleLogin} label="Sign up with Google" showDivider={false} />

          {isFirebaseConfigured && (
            <button
              type="button"
              onClick={() => setShowEmailForm(v => !v)}
              className="mt-4 w-full text-center text-xs text-slate-500 hover:text-cyan-300 transition-colors"
            >
              {showEmailForm ? 'Hide email sign-up' : 'Sign up with email instead'}
            </button>
          )}

          {showEmailForm && (<>
          {/* Form */}
          <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-300 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="name" className="lp-label-dark">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className={`lp-input ${validationErrors.name ? 'lp-input-error' : ''}`}
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
              />
              {validationErrors.name && (
                <p className="mt-1 text-xs text-red-400">{validationErrors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="lp-label-dark">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className={`lp-input ${validationErrors.email ? 'lp-input-error' : ''}`}
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
              />
              {validationErrors.email && (
                <p className="mt-1 text-xs text-red-400">{validationErrors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="lp-label-dark">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  className={`lp-input pr-11 ${validationErrors.password ? 'lp-input-error' : ''}`}
                  placeholder="Create a password (min 6 characters)"
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-slate-300 transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeSlashIcon className="h-5 w-5" />
                  ) : (
                    <EyeIcon className="h-5 w-5" />
                  )}
                </button>
              </div>
              {validationErrors.password && (
                <p className="mt-1 text-xs text-red-400">{validationErrors.password}</p>
              )}
            </div>

            <div>
              <label htmlFor="confirmPassword" className="lp-label-dark">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  className={`lp-input pr-11 ${validationErrors.confirmPassword ? 'lp-input-error' : ''}`}
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-slate-300 transition-colors"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? (
                    <EyeSlashIcon className="h-5 w-5" />
                  ) : (
                    <EyeIcon className="h-5 w-5" />
                  )}
                </button>
              </div>
              {validationErrors.confirmPassword && (
                <p className="mt-1 text-xs text-red-400">{validationErrors.confirmPassword}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="lp-btn-primary w-full justify-center !py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <LoadingSpinner size="sm" text="" />
                  <span>Creating account...</span>
                </>
              ) : (
                'Create account'
              )}
            </button>
          </form>
          </>)}

          <p className="mt-6 text-center text-sm text-slate-400">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              Sign in here
            </Link>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-slate-600">
          Your challenge clock starts when you begin Day 1 — not before.
        </p>
      </div>
    </div>
  )
}

export default Register
