import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { isFirebaseConfigured } from '../config/firebase'
import LoadingSpinner from '../components/LoadingSpinner'
import {
  ArrowRightIcon,
  ArrowDownIcon,
  CodeBracketIcon,
  Bars3Icon,
  XMarkIcon,
  CheckCircleIcon,
  CalendarDaysIcon,
  ShieldCheckIcon,
  ClipboardDocumentCheckIcon,
  ChartBarIcon,
  AcademicCapIcon,
  FolderArrowDownIcon,
  BookOpenIcon,
  DocumentTextIcon,
  PlayCircleIcon,
  QuestionMarkCircleIcon,
  WrenchScrewdriverIcon
} from '@heroicons/react/24/outline'

/* ---------- Scroll reveal ---------- */
const Reveal = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`ed-reveal ${visible ? 'ed-visible' : ''} ${className}`}
      style={{ '--ed-delay': `${delay}ms` }}
    >
      {children}
    </div>
  )
}

/* ---------- Animated number (respects reduced motion) ---------- */
const CountUp = ({ end, suffix = '', duration = 1400 }) => {
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(end)
      return
    }
    let raf
    let start
    const tick = (t) => {
      if (start === undefined) start = t
      const p = Math.min((t - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(Math.round(end * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [end, duration])

  return <>{val}{suffix}</>
}

/* ---------- Content ---------- */
const PHASES = [
  {
    num: '01',
    name: 'Dart & Flutter Foundations',
    days: 'Days 1–6',
    desc: 'Variables to widgets — variables, null safety, layouts and your first responsive UI.',
    project: 'Mobile Dashboard'
  },
  {
    num: '02',
    name: 'Real App Development',
    days: 'Days 7–12',
    desc: 'Navigation, forms, Riverpod state, local storage and debugging real apps.',
    project: 'Task Manager'
  },
  {
    num: '03',
    name: 'Backend Integration',
    days: 'Days 13–18',
    desc: 'HTTP, REST APIs, JWT auth, Node.js + Express and production-grade error handling.',
    project: 'Full-Stack Store'
  },
  {
    num: '04',
    name: 'Professional Engineering',
    days: 'Days 19–24',
    desc: 'Clean Architecture, dependency injection, testing and Android release builds.',
    project: 'Architecture Refactor'
  },
  {
    num: '05',
    name: 'Ship & Portfolio',
    days: 'Days 25–30',
    desc: 'Plan, build, test and publish your own app — documented for GitHub and employers.',
    project: 'Your Published App'
  }
]

const METHOD = [
  {
    n: '01',
    title: 'Learn',
    desc: 'Short daily lessons — instruction, notes and curated video — that build on yesterday.'
  },
  {
    n: '02',
    title: 'Practice',
    desc: 'Auto-graded quizzes and hands-on projects turn concepts into muscle memory.'
  },
  {
    n: '03',
    title: 'Get reviewed',
    desc: 'An instructor scores every submission with feedback, then unlocks the next phase.'
  }
]

const DAY_FLOW = [
  { icon: BookOpenIcon, label: 'Instruction' },
  { icon: DocumentTextIcon, label: 'Notes' },
  { icon: PlayCircleIcon, label: 'Video' },
  { icon: QuestionMarkCircleIcon, label: 'Quiz' },
  { icon: WrenchScrewdriverIcon, label: 'Project' }
]

const FEATURES = [
  { icon: CalendarDaysIcon, title: '30-day schedule', desc: 'A personal clock with built-in Sunday rest days.' },
  { icon: ShieldCheckIcon, title: 'Sequential unlocking', desc: 'Phases open only when the previous one is complete.' },
  { icon: ClipboardDocumentCheckIcon, title: 'Instant quiz grading', desc: 'Scores and explanations the moment you submit.' },
  { icon: ChartBarIcon, title: 'Live progress', desc: 'Points, streaks and phase completion, tracked for you.' },
  { icon: AcademicCapIcon, title: 'Instructor review', desc: 'Every project scored with written feedback.' },
  { icon: FolderArrowDownIcon, title: 'Portfolio output', desc: 'Real apps with GitHub docs to show employers.' }
]

const PROJECTS = [
  { src: '/flutter-1.png', day: 'Day 6', title: 'Mobile Dashboard', desc: 'Widgets, responsive layouts, custom UI.' },
  { src: '/flutter-3.png', day: 'Day 12', title: 'Task Manager', desc: 'CRUD, Riverpod state, local persistence.' },
  { src: '/flutter-5.png', day: 'Day 18', title: 'Storefront App', desc: 'REST APIs, JWT auth, Node.js backend.' }
]

const FAQS = [
  { q: 'Do I need Flutter experience?', a: 'No. Phase 1 starts from Dart fundamentals and your first widgets.' },
  { q: 'How does the schedule work?', a: 'Your clock starts on Day 1 — six learning days a week, Sunday off. Each phase unlocks after its six days.' },
  { q: 'How is work graded?', a: 'Quizzes auto-score instantly. Projects are reviewed by an instructor with scores and feedback.' },
  { q: 'What do I finish with?', a: 'A dashboard, a task manager, a full-stack store and your own published portfolio app.' }
]

const TECH = ['Dart', 'Flutter', 'Riverpod', 'REST APIs', 'JWT', 'Node.js', 'SQLite', 'Git', 'Clean Architecture']

/* ---------- Nav ---------- */
const Nav = ({ scrolled }) => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const dash = user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '#get-started'
  const close = () => setOpen(false)

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 bg-[#F7F6F2]/85 backdrop-blur-md border-b border-stone-200/80 transition-shadow duration-300"
      style={scrolled ? { boxShadow: '0 1px 0 rgba(28,25,23,0.04), 0 8px 24px -16px rgba(28,25,23,0.15)' } : undefined}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" onClick={close} className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-[#1D4ED8] flex items-center justify-center">
            <CodeBracketIcon className="w-5 h-5 text-white" />
          </span>
          <span className="ed-serif font-semibold text-lg tracking-tight text-stone-900">Flutter</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#method" className="ed-nav-link">Method</a>
          <a href="#curriculum" className="ed-nav-link">Curriculum</a>
          <a href="#projects" className="ed-nav-link">Projects</a>
          <a href="#faq" className="ed-nav-link">FAQ</a>
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <button onClick={() => navigate(dash)} className="ed-btn ed-btn-sm">
              Dashboard
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </button>
          ) : (
            <>
              <a href="#get-started" className="ed-nav-link hidden md:inline">Log in</a>
              <a href="#get-started" className="ed-btn ed-btn-sm hidden md:inline-flex">
                Start free
              </a>
            </>
          )}

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-9 h-9 rounded-lg border border-stone-200 bg-stone-100 flex items-center justify-center text-stone-700"
            aria-label="Toggle menu"
          >
            {open ? <XMarkIcon className="w-5 h-5" /> : <Bars3Icon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div className={`ed-mobile-menu md:hidden ${open ? 'open' : ''}`}>
        <div className="bg-[#F7F6F2]/95 backdrop-blur-md border-b border-stone-200">
          <a href="#method" onClick={close} className="ed-mobile-link">Method</a>
          <a href="#curriculum" onClick={close} className="ed-mobile-link">Curriculum</a>
          <a href="#projects" onClick={close} className="ed-mobile-link">Projects</a>
          <a href="#faq" onClick={close} className="ed-mobile-link">FAQ</a>
          <div className="p-4 flex flex-col gap-2.5">
            {user ? (
              <button onClick={() => { close(); navigate(dash) }} className="ed-btn justify-center !py-2.5 text-sm">
                Go to Dashboard
              </button>
            ) : (
              <>
                <a href="#get-started" onClick={close} className="ed-btn-ghost justify-center !py-2.5 text-sm">
                  Log in
                </a>
                <a href="#get-started" onClick={close} className="ed-btn justify-center !py-2.5 text-sm">
                  Start free
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

/* ---------- Hero collage ---------- */
const HeroCollage = () => (
  <div className="relative">
    {/* offset frame accent */}
    <div className="absolute -top-3 -left-3 w-full h-full rounded-2xl border border-[#1D4ED8]/25" />

    <div className="ed-frame relative -rotate-2 ed-kenburns">
      <img src="/flutter-2.png" alt="Flutter app built during the challenge" className="w-full h-auto" />
    </div>

    <div className="ed-frame absolute -bottom-8 -right-2 sm:-right-6 w-[46%] rotate-3 shadow-xl ed-float-delayed">
      <img src="/flutter-4.png" alt="Task manager project screenshot" className="w-full h-auto" loading="lazy" />
    </div>

    <div className="absolute -bottom-4 left-2 sm:left-6 bg-[#0A0F24]/90 backdrop-blur border border-white/10 rounded-xl px-4 py-2.5 flex items-center gap-2.5 shadow-xl ed-float">
      <CheckCircleIcon className="w-4 h-4 text-blue-400" />
      <div>
        <p className="text-xs font-semibold text-white leading-tight">Day 12 · Phase 2</p>
        <p className="text-[10px] text-slate-300 leading-tight">38% complete</p>
      </div>
    </div>
  </div>
)

/* ---------- Embedded auth ---------- */
const AuthPanel = () => {
  const { user, login, register, loginWithGoogle, error, clearError } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [localError, setLocalError] = useState('')

  const switchMode = (m) => {
    setMode(m)
    setLocalError('')
    clearError()
  }

  const set = (k) => (e) => {
    setForm(f => ({ ...f, [k]: e.target.value }))
    if (localError) setLocalError('')
    if (error) clearError()
  }

  const go = (u) => navigate(u.role === 'admin' ? '/admin' : '/dashboard')

  const handleGoogle = async () => {
    setGoogleLoading(true)
    const result = await loginWithGoogle()
    if (result.success) go(result.user)
    setGoogleLoading(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLocalError('')

    if (mode === 'register') {
      if (form.password !== form.confirm) {
        setLocalError('Passwords do not match')
        return
      }
      setLoading(true)
      const result = await register(form.name, form.email, form.password)
      setLoading(false)
      if (result.success) go(result.user)
      return
    }

    setLoading(true)
    const result = await login(form.email, form.password)
    setLoading(false)
    if (result.success) go(result.user)
  }

  const shownError = localError || error

  if (user) {
    return (
      <div className="ed-card p-8 text-center max-w-md mx-auto">
        <div className="w-12 h-12 mx-auto rounded-full bg-blue-50 flex items-center justify-center">
          <CheckCircleIcon className="w-6 h-6 text-[#1D4ED8]" />
        </div>
        <h3 className="mt-4 ed-serif text-xl font-semibold text-stone-900">You're signed in</h3>
        <p className="mt-1 text-sm text-stone-500">Welcome back{user.name ? `, ${user.name}` : ''}.</p>
        <button onClick={() => go(user)} className="ed-btn w-full mt-5 !py-2.5 text-sm">
          Go to Dashboard
          <ArrowRightIcon className="w-4 h-4" />
        </button>
      </div>
    )
  }

  return (
    <div className="ed-card p-5 sm:p-7 max-w-md mx-auto shadow-[0_24px_60px_-24px_rgba(28,25,23,0.25)]">
      <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-stone-100">
        {['login', 'register'].map(m => (
          <button
            key={m}
            type="button"
            onClick={() => switchMode(m)}
            className={`py-2 rounded-full text-sm font-semibold transition-all ${
              mode === m ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            {m === 'login' ? 'Sign in' : 'Create account'}
          </button>
        ))}
      </div>

      <form className="mt-5 space-y-3.5" onSubmit={handleSubmit}>
        {shownError && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-3.5 py-2.5 rounded-xl text-sm">
            {shownError}
          </div>
        )}

        {mode === 'register' && (
          <div>
            <label className="ed-label">Full name</label>
            <input type="text" required value={form.name} onChange={set('name')} className="ed-input" placeholder="Your name" autoComplete="name" />
          </div>
        )}

        <div>
          <label className="ed-label">Email</label>
          <input type="email" required value={form.email} onChange={set('email')} className="ed-input" placeholder="you@example.com" autoComplete="email" />
        </div>

        <div>
          <label className="ed-label">Password</label>
          <input
            type="password"
            required
            minLength={mode === 'register' ? 6 : undefined}
            value={form.password}
            onChange={set('password')}
            className="ed-input"
            placeholder={mode === 'register' ? 'Min. 6 characters' : 'Your password'}
            autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
          />
        </div>

        {mode === 'register' && (
          <div>
            <label className="ed-label">Confirm password</label>
            <input type="password" required value={form.confirm} onChange={set('confirm')} className="ed-input" placeholder="Repeat password" autoComplete="new-password" />
          </div>
        )}

        <button type="submit" disabled={loading || googleLoading} className="ed-btn w-full !py-2.5 text-sm disabled:opacity-50">
          {loading ? <LoadingSpinner size="sm" text="" /> : null}
          {loading ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create free account'}
        </button>
      </form>

      <GoogleSignInButtonLight
        loading={googleLoading}
        disabled={loading}
        onClick={handleGoogle}
        label={mode === 'login' ? 'Continue with Google' : 'Sign up with Google'}
      />

      <p className="mt-4 text-center text-xs text-stone-500">
        {mode === 'login'
          ? 'New here? Switch to “Create account” — it takes 30 seconds.'
          : 'Already have an account? Switch to “Sign in”.'}
      </p>
    </div>
  )
}

/* Google button styled for the light theme (same logic as GoogleSignInButton) */
const GoogleSignInButtonLight = ({ loading, disabled, onClick, label }) => {
  if (!isFirebaseConfigured) return null
  return (
    <>
      <div className="mt-5 flex items-center gap-3">
        <div className="flex-1 h-px bg-stone-200" />
        <span className="text-[11px] text-stone-500 uppercase tracking-wider">or</span>
        <div className="flex-1 h-px bg-stone-200" />
      </div>
      <button
        type="button"
        onClick={onClick}
        disabled={disabled || loading}
        className="mt-4 w-full flex items-center justify-center gap-3 border border-stone-300 bg-white hover:bg-stone-50 text-stone-800 font-semibold rounded-full !py-2.5 px-4 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? <LoadingSpinner size="sm" text="" /> : (
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
        )}
        <span>{loading ? 'Signing in…' : label}</span>
      </button>
    </>
  )
}

/* ---------- Page ---------- */
const Landing = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [openFaq, setOpenFaq] = useState(null)

  const dash = user ? (user.role === 'admin' ? '/admin' : '/dashboard') : null

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const h = document.documentElement.scrollHeight - window.innerHeight
      setProgress(h > 0 ? Math.min(window.scrollY / h, 1) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="ed-body min-h-screen">
      <div className="ed-progress" style={{ transform: `scaleX(${progress})` }} />
      <Nav scrolled={scrolled} />

      {/* ============ HERO ============ */}
      <section className="relative bg-[#0A0F24] pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden">
        {/* backdrop: soft blue glow + dot grid */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                'radial-gradient(rgba(148,163,184,0.14) 1px, transparent 1px)',
              backgroundSize: '26px 26px',
              maskImage: 'radial-gradient(ellipse 75% 65% at 50% 0%, #000 25%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 0%, #000 25%, transparent 100%)'
            }}
          />
          <div className="absolute -top-40 left-1/4 w-[560px] h-[560px] rounded-full bg-blue-600/20 blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-indigo-600/15 blur-[110px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.02fr_0.98fr] gap-12 lg:gap-10 items-center">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-300 bg-blue-400/10 border border-blue-300/20">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                A 30-day Flutter engineering challenge
              </span>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="ed-serif mt-6 text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[4.2rem] font-medium text-white tracking-tight">
                Learn Flutter by
                <br />
                <em className="text-blue-400">shipping</em> real apps.
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-md">
                A structured, project-based path from Dart basics to a published
                portfolio — daily lessons, instant quiz feedback, instructor
                reviews and built-in rest days.
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <a href="#get-started" className="ed-btn !bg-blue-500 hover:!bg-blue-400 !shadow-lg !shadow-blue-500/30">
                  Start the challenge
                  <ArrowRightIcon className="w-4 h-4" />
                </a>
                {user ? (
                  <button onClick={() => navigate(dash)} className="ed-btn-ghost !border-white/25 !text-white hover:!bg-white/10 hover:!border-white/40">
                    Open dashboard
                  </button>
                ) : (
                  <a href="#curriculum" className="ed-btn-ghost !border-white/25 !text-white hover:!bg-white/10 hover:!border-white/40">
                    Explore curriculum
                    <ArrowDownIcon className="w-4 h-4" />
                  </a>
                )}
              </div>
            </Reveal>

            <Reveal delay={400}>
              <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap gap-x-8 gap-y-3">
                {[
                  { end: 30, suf: '', l: 'learning days' },
                  { end: 5, suf: '', l: 'portfolio projects' },
                  { end: 100, suf: '%', l: 'self-paced · free to start' }
                ].map(s => (
                  <div key={s.l} className="flex items-baseline gap-2">
                    <span className="ed-serif text-xl font-semibold text-white">
                      <CountUp end={s.end} suffix={s.suf} />
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.12em] text-slate-400">{s.l}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={250} className="relative w-full max-w-md mx-auto lg:max-w-none lg:pl-6">
            <HeroCollage />
          </Reveal>
        </div>
      </section>

      {/* ============ TECH STRIP ============ */}
      <Reveal>
      <div className="border-y border-stone-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {TECH.map(t => (
            <span key={t} className="text-xs font-medium uppercase tracking-[0.14em] text-stone-500">
              {t}
            </span>
          ))}
        </div>
      </div>
      </Reveal>

      {/* ============ METHOD ============ */}
      <section id="method" className="py-16 sm:py-24 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-xl">
            <span className="ed-eyebrow">The method</span>
            <h2 className="ed-serif mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-stone-900 tracking-tight leading-[1.1]">
              Every day, the same deliberate rhythm.
            </h2>
          </Reveal>

          <div className="mt-10 grid md:grid-cols-3 gap-px bg-stone-200/80 border border-stone-200/80 rounded-2xl overflow-hidden">
            {METHOD.map((s, i) => (
              <Reveal key={s.n} delay={i * 100} className="bg-[#F7F6F2] ed-cell-hover">
                <div className="p-6 sm:p-7 h-full">
                  <span className="ed-serif text-3xl font-medium text-[#1D4ED8]/60">{s.n}</span>
                  <h3 className="mt-3 ed-serif text-xl font-semibold text-stone-900">{s.title}</h3>
                  <p className="mt-2 text-sm text-stone-500 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-stone-500">
              {DAY_FLOW.map((s, i) => (
                <span key={s.label} className="flex items-center gap-2">
                  <s.icon className="w-4 h-4 text-[#1D4ED8]" />
                  {s.label}
                  {i < DAY_FLOW.length - 1 && <span className="text-stone-500 ml-4 hidden sm:inline">→</span>}
                </span>
              ))}
              <span className="hidden sm:inline text-stone-500">·</span>
              <span className="flex items-center gap-2">
                <CalendarDaysIcon className="w-4 h-4 text-[#1D4ED8]" />
                Sunday rest days built in
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ CURRICULUM ============ */}
      <section id="curriculum" className="py-16 sm:py-24 scroll-mt-16 bg-white border-y border-stone-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="max-w-xl">
              <span className="ed-eyebrow">Curriculum</span>
              <h2 className="ed-serif mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-stone-900 tracking-tight leading-[1.1]">
                Five phases. Thirty days. One clear path.
              </h2>
            </div>
            <p className="text-sm text-stone-500 max-w-xs">
              Each phase ends with a shipped project — nothing is theoretical.
            </p>
          </Reveal>

          <div className="mt-10 divide-y divide-stone-200/80 border-y border-stone-200/80">
            {PHASES.map((p, i) => (
              <Reveal key={p.num} delay={i * 70}>
                <div className="group ed-row-hover grid grid-cols-[auto_1fr] md:grid-cols-[80px_1fr_auto] gap-4 md:gap-8 py-6 sm:py-7 px-3 -mx-3 rounded-xl items-start md:items-center">
                  <span className="ed-serif text-2xl sm:text-3xl font-medium text-[#1D4ED8]/60 group-hover:text-[#1D4ED8] transition-colors">
                    {p.num}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <h3 className="ed-serif text-lg sm:text-xl font-semibold text-stone-900">{p.name}</h3>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-500">{p.days}</span>
                    </div>
                    <p className="mt-1.5 text-sm text-stone-500 leading-relaxed max-w-xl">{p.desc}</p>
                  </div>
                  <div className="col-span-2 md:col-span-1 flex items-center gap-3 md:flex-col md:items-end md:gap-1">
                    <span className="text-xs text-stone-500">Ships</span>
                    <span className="text-sm font-semibold text-stone-800">{p.project}</span>
                    <ArrowRightIcon className="w-4 h-4 text-stone-500 group-hover:text-[#1D4ED8] group-hover:translate-x-1 transition-all hidden md:block" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section id="features" className="py-16 sm:py-24 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-xl">
            <span className="ed-eyebrow">Platform</span>
            <h2 className="ed-serif mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-stone-900 tracking-tight leading-[1.1]">
              Everything handled. Nothing padded.
            </h2>
          </Reveal>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 70}>
                <div className="ed-card ed-card-hover p-5 sm:p-6 h-full">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center">
                    <f.icon className="w-5 h-5 text-[#1D4ED8]" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-stone-900">{f.title}</h3>
                  <p className="mt-1.5 text-sm text-stone-500 leading-relaxed">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PROJECTS ============ */}
      <section id="projects" className="py-16 sm:py-24 scroll-mt-16 bg-white border-y border-stone-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-xl">
            <span className="ed-eyebrow">Portfolio</span>
            <h2 className="ed-serif mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-stone-900 tracking-tight leading-[1.1]">
              Work you'll actually ship.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-stone-500 leading-relaxed">
              Real apps, real screenshots — by day 30 your GitHub tells the story.
            </p>
          </Reveal>

          <div className="mt-10 grid lg:grid-cols-5 gap-5">
            <Reveal className="lg:col-span-3">
              <figure className="ed-frame ed-card-hover ed-zoom">
                <img src={PROJECTS[0].src} alt={PROJECTS[0].title} className="w-full h-auto" loading="lazy" />
                <figcaption className="flex items-center justify-between px-4 py-3 border-t border-stone-100">
                  <span className="text-sm font-semibold text-stone-900">{PROJECTS[0].title}</span>
                  <span className="text-xs font-medium text-[#1D4ED8]">{PROJECTS[0].day}</span>
                </figcaption>
              </figure>
            </Reveal>
            <div className="lg:col-span-2 flex flex-col gap-5">
              {PROJECTS.slice(1).map((p, i) => (
                <Reveal key={p.title} delay={120 + i * 100} className="flex-1">
                  <figure className="ed-frame ed-card-hover ed-zoom h-full flex flex-col">
                    <img src={p.src} alt={p.title} className="w-full h-auto flex-1 object-cover object-top" loading="lazy" />
                    <figcaption className="flex items-center justify-between px-4 py-3 border-t border-stone-100">
                      <span className="text-sm font-semibold text-stone-900">{p.title}</span>
                      <span className="text-xs font-medium text-[#1D4ED8]">{p.day}</span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq" className="py-16 sm:py-24 scroll-mt-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <Reveal className="text-center">
            <span className="ed-eyebrow">FAQ</span>
            <h2 className="ed-serif mt-4 text-3xl sm:text-4xl font-medium text-stone-900 tracking-tight">
              Questions, answered.
            </h2>
          </Reveal>

          <div className="mt-10 divide-y divide-stone-200/80 border-y border-stone-200/80">
            {FAQS.map((f, i) => (
              <Reveal key={i} delay={i * 50}>
                <div>
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left group"
                  >
                    <span className="font-semibold text-stone-900 text-sm sm:text-base group-hover:text-[#1D4ED8] transition-colors">{f.q}</span>
                    <span className={`shrink-0 w-7 h-7 rounded-full border border-stone-300 flex items-center justify-center text-stone-500 text-sm transition-transform duration-300 ${openFaq === i ? 'rotate-45 border-[#1D4ED8] text-[#1D4ED8]' : ''}`}>
                      +
                    </span>
                  </button>
                  <div className={`ed-faq-answer ${openFaq === i ? 'open' : ''}`}>
                    <div>
                      <p className="pb-5 text-sm text-stone-500 leading-relaxed pr-10">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ AUTH ============ */}
      <section id="get-started" className="relative py-16 sm:py-24 scroll-mt-16 bg-[#0A0F24] overflow-hidden sm:rounded-b-[2.5rem]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full bg-blue-600/15 blur-[120px]" />
          <div
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage: 'radial-gradient(rgba(148,163,184,0.10) 1px, transparent 1px)',
              backgroundSize: '26px 26px',
              maskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, #000 20%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, #000 20%, transparent 100%)'
            }}
          />
        </div>
        <div className="relative max-w-md mx-auto px-4 sm:px-6">
          <Reveal className="text-center mb-8">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-300 bg-blue-400/10 border border-blue-300/20">
              Get started
            </span>
            <h2 className="ed-serif mt-5 text-3xl sm:text-4xl font-medium text-white tracking-tight">
              Your first lesson is <em className="text-blue-400">today</em>.
            </h2>
            <p className="mt-3 text-sm text-slate-300">
              Sign in or create a free account — no experience needed.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <AuthPanel />
          </Reveal>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="border-t border-stone-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-[#1D4ED8] flex items-center justify-center">
              <CodeBracketIcon className="w-4 h-4 text-white" />
            </span>
            <span className="ed-serif font-semibold text-stone-900">Flutter</span>
          </div>
          <p className="text-xs text-stone-500">A 30-day challenge to become a Flutter developer.</p>
          <div className="flex items-center gap-5 text-xs text-stone-500">
            <a href="#curriculum" className="hover:text-stone-900 transition-colors">Curriculum</a>
            <a href="#features" className="hover:text-stone-900 transition-colors">Features</a>
            <a href="#faq" className="hover:text-stone-900 transition-colors">FAQ</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing
