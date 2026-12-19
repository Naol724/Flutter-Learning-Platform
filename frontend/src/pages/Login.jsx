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

  const { login, loginWithGoogle, error, clearError } = useAuth()
  const navigate = useNavigate()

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
      navigate(`/email-verification?email=${encodeURIComponent(formData.email)}`)
    }

    setIsLoading(false)
  }

  return (
    <div className="ed-body min-h-screen relative flex items-center justify-center py-12 px-4 sm:px-6 overflow-hidden">
      {/* Subtle dot texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{
          backgroundImage: 'radial-gradient(rgba(28,25,23,0.08) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage: 'radial-gradient(ellipse 70% 55% at 50% 0%, #000 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 55% at 50% 0%, #000 30%, transparent 100%)'
        }}
      />

      <div className="relative w-full max-w-md">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-stone-900 transition-colors mb-6"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          Back to home
        </Link>

        <div className="ed-card p-6 sm:p-9 shadow-[0_24px_60px_-24px_rgba(28,25,23,0.25)]">
          <div className="text-center">
            <Link to="/" className="inline-flex items-center justify-center mb-5">
              <span className="w-11 h-11 rounded-xl bg-[#1D4ED8] flex items-center justify-center shadow-lg shadow-blue-900/20">
                <CodeBracketIcon className="w-5 h-5 text-white" />
              </span>
            </Link>
            <h2 className="ed-serif text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight">
              Welcome back
            </h2>
            <p className="mt-2 text-sm text-stone-500">
              Sign in to continue your 30-day Flutter challenge
            </p>
          </div>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="ed-label">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="ed-input"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="password" className="ed-label">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  className="ed-input pr-11"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-stone-500 hover:text-stone-700 transition-colors"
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
              className="ed-btn w-full justify-center !py-2.5 disabled:opacity-50 disabled:cursor-not-allowed"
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

          <GoogleSignInButton loading={googleLoading} disabled={isLoading} onClick={handleGoogleLogin} />

          <p className="mt-6 text-center text-sm text-stone-500">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="font-semibold text-[#1D4ED8] hover:text-blue-800 transition-colors"
            >
              Create one free
            </Link>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-stone-500">
          By signing in you agree to learn responsibly — one day at a time.
        </p>
      </div>
    </div>
  )
}

export default Login
