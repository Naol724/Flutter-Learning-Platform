import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { EyeIcon, EyeSlashIcon, ArrowLeftIcon, CodeBracketIcon } from '@heroicons/react/24/outline'
import LoadingSpinner from '../components/LoadingSpinner'
import GoogleSignInButton from '../components/GoogleSignInButton'

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)

  const { login, loginWithGoogle, isFirebaseConfigured, error, clearError } = useAuth()
  const navigate = useNavigate()
  // Email/password form stays hidden when Google sign-in is available,
  // but defaults open when Firebase isn't configured (e.g. missing env vars)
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
    if (error) clearError()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    const result = await login(formData.email, formData.password)

    if (result.success) {
      navigate(result.user.role === 'admin' ? '/admin' : '/dashboard')
    } else if (result.error && result.error.includes('Email not verified')) {
      // Redirect to email verification page
      navigate(`/email-verification?email=${encodeURIComponent(formData.email)}`)
    }

    setIsLoading(false)
  }

  const fillDemoCredentials = (role) => {
    if (role === 'admin') {
      setFormData({
        email: 'admin@example.com',
        password: 'admin123'
      })
    } else {
      setFormData({
        email: 'student@example.com',
        password: 'student123'
      })
    }
  }

  return (
    <div className="lp-body min-h-screen relative flex items-center justify-center py-12 px-4 sm:px-6 overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[420px] h-[420px] rounded-full bg-indigo-700/25 lp-auth-orb" />
        <div className="absolute -bottom-40 -right-40 w-[420px] h-[420px] rounded-full bg-cyan-500/15 lp-auth-orb" />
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
              Welcome back
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Sign in to continue your 30-day Flutter challenge
            </p>
          </div>

          <GoogleSignInButton loading={googleLoading} disabled={isLoading} onClick={handleGoogleLogin} showDivider={false} />

          {isFirebaseConfigured && (
            <button
              type="button"
              onClick={() => setShowEmailForm(v => !v)}
              className="mt-4 w-full text-center text-xs text-slate-500 hover:text-cyan-300 transition-colors"
            >
              {showEmailForm ? 'Hide email sign-in' : 'Sign in with email instead'}
            </button>
          )}

          {showEmailForm && (<>
          {/* Demo credentials */}
          <div className="mt-6 lp-glass rounded-xl p-4">
            <h3 className="text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-2.5">Demo accounts</h3>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => fillDemoCredentials('admin')}
                className="block w-full text-left text-xs text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 px-3 py-2 rounded-lg transition-colors"
              >
                Admin — admin@example.com / admin123
              </button>
              <button
                type="button"
                onClick={() => fillDemoCredentials('student')}
                className="block w-full text-left text-xs text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 px-3 py-2 rounded-lg transition-colors"
              >
                Student — student@example.com / student123
              </button>
            </div>
          </div>

          {/* Form */}
          <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-300 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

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
                className="lp-input"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
              />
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
                  autoComplete="current-password"
                  required
                  className="lp-input pr-11"
                  placeholder="Enter your password"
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
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="lp-btn-primary w-full justify-center !py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <LoadingSpinner size="sm" text="" />
                  <span>Signing in...</span>
                </>
              ) : (
                'Sign in'
              )}
            </button>
          </form>
          </>)}

          <p className="mt-6 text-center text-sm text-slate-400">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              Create one free
            </Link>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-slate-600">
          By signing in you agree to learn responsibly — one day at a time.
        </p>
      </div>
    </div>
  )
}

export default Login
