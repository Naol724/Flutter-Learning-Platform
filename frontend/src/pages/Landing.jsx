import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import GoogleSignInButton from '../components/GoogleSignInButton'
import LoadingSpinner from '../components/LoadingSpinner'
import {
  ArrowRightIcon,
  BookOpenIcon,
  AcademicCapIcon,
  ClipboardDocumentCheckIcon,
  CodeBracketIcon,
  RocketLaunchIcon,
  DevicePhoneMobileIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  CalendarDaysIcon,
  PlayCircleIcon,
  DocumentTextIcon,
  QuestionMarkCircleIcon,
  WrenchScrewdriverIcon,
  CheckCircleIcon,
  StarIcon,
  CpuChipIcon,
  ServerStackIcon,
  FolderArrowDownIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline'

/* ---------- Scroll reveal wrapper ---------- */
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
      className={`lp-reveal ${visible ? 'lp-visible' : ''} ${className}`}
      style={{ '--lp-delay': `${delay}ms` }}
    >
      {children}
    </div>
  )
}

/* ---------- Data ---------- */
const PHASES = [
  { num: 1, name: 'Dart & Flutter Foundations', days: 'Days 1–6', icon: CodeBracketIcon, color: 'from-emerald-400 to-teal-500', project: 'Mobile Dashboard' },
  { num: 2, name: 'Real Mobile App Development', days: 'Days 7–12', icon: DevicePhoneMobileIcon, color: 'from-sky-400 to-blue-500', project: 'Task Manager' },
  { num: 3, name: 'Backend Integration', days: 'Days 13–18', icon: ServerStackIcon, color: 'from-indigo-400 to-violet-500', project: 'Full-Stack E-Commerce' },
  { num: 4, name: 'Advanced & Professional Dev', days: 'Days 19–24', icon: CpuChipIcon, color: 'from-fuchsia-400 to-purple-500', project: 'Architecture Refactor' },
  { num: 5, name: 'Final Project & Portfolio', days: 'Days 25–30', icon: RocketLaunchIcon, color: 'from-amber-400 to-orange-500', project: 'Your Published App' }
]

const DAY_SECTIONS = [
  { icon: BookOpenIcon, title: 'Learn' },
  { icon: DocumentTextIcon, title: 'Notes' },
  { icon: PlayCircleIcon, title: 'Video' },
  { icon: QuestionMarkCircleIcon, title: 'Quiz' },
  { icon: WrenchScrewdriverIcon, title: 'Project' }
]

const FEATURES = [
  { icon: CalendarDaysIcon, title: '30-Day Schedule', desc: 'A personal challenge clock with built-in Sunday rest days.' },
  { icon: ShieldCheckIcon, title: 'Sequential Unlocking', desc: 'Phases open automatically as you complete each week.' },
  { icon: ClipboardDocumentCheckIcon, title: 'Auto-Graded Quizzes', desc: 'Instant scores and explanations, graded on the server.' },
  { icon: ChartBarIcon, title: 'Live Progress', desc: 'Points, streaks and phase progress tracked automatically.' },
  { icon: AcademicCapIcon, title: 'Instructor Review', desc: 'Every project reviewed with scores and feedback.' },
  { icon: FolderArrowDownIcon, title: 'Portfolio Ready', desc: 'Ship real apps with GitHub docs employers notice.' }
]

const FAQS = [
  { q: 'Do I need Flutter experience?', a: 'No. Phase 1 starts from Dart fundamentals and your first widgets.' },
  { q: 'How does the 30-day schedule work?', a: 'Your clock starts on Day 1. Six learning days per week, Sunday rest. Each phase unlocks after its 6 days.' },
  { q: 'How are quizzes and projects graded?', a: 'Quizzes auto-score instantly with explanations. Projects are reviewed by an instructor before they count.' },
  { q: 'What do I finish with?', a: 'Multiple real apps — dashboard, task manager, full-stack store and your own portfolio project.' }
]

const MARQUEE_ITEMS = [
  'Dart', 'Flutter', 'Widgets', 'Riverpod', 'REST APIs', 'JWT Auth',
  'Node.js', 'Express', 'SQLite', 'Clean Architecture', 'Testing',
  'GitHub', 'APK Builds', 'Portfolio Projects'
]

const PROJECT_SHOTS = [
  { src: '/flutter-1.png', day: 'Day 6', title: 'Mobile Dashboard', alt: 'Student dashboard project built in Flutter' },
  { src: '/flutter-3.png', day: 'Day 12', title: 'Task Manager', alt: 'Task manager app built during the challenge' },
  { src: '/flutter-5.png', day: 'Day 18', title: 'Storefront App', alt: 'E-commerce app connected to a backend' }
]

/* ---------- Nav ---------- */
const Nav = ({ scrolled }) => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const dash = user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '#get-started'

  const close = () => setOpen(false)

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'lp-glass shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
        <Link to="/" onClick={close} className="flex items-center gap-2 group">
          <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform">
            <CodeBracketIcon className="w-4 h-4 text-white" />
          </span>
          <span className="font-bold text-white tracking-tight text-sm">Flutter</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <a href="#curriculum" className="lp-nav-link">Curriculum</a>
          <a href="#features" className="lp-nav-link">Features</a>
          <a href="#faq" className="lp-nav-link">FAQ</a>
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <button onClick={() => navigate(dash)} className="lp-btn-primary !py-1.5 !px-4 text-xs">
              Dashboard
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </button>
          ) : (
            <>
              <a href="#get-started" className="lp-nav-link hidden md:inline">Log in</a>
              <a href="#get-started" className="lp-btn-primary !py-1.5 !px-4 text-xs hidden md:inline-flex">
                Start Free
              </a>
            </>
          )}

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-9 h-9 rounded-lg lp-glass flex items-center justify-center text-slate-200"
            aria-label="Toggle menu"
          >
            {open ? <XMarkIcon className="w-5 h-5" /> : <Bars3Icon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div className={`lp-mobile-menu md:hidden ${open ? 'open' : ''}`}>
        <div className="bg-[#0A1128]/95 backdrop-blur-xl border-b border-white/10">
          <a href="#curriculum" onClick={close} className="lp-mobile-link">Curriculum</a>
          <a href="#features" onClick={close} className="lp-mobile-link">Features</a>
          <a href="#faq" onClick={close} className="lp-mobile-link">FAQ</a>
          <div className="p-3 flex flex-col gap-2.5">
            {user ? (
              <button onClick={() => { close(); navigate(dash) }} className="lp-btn-primary justify-center w-full !py-2.5 text-sm">
                Go to Dashboard
              </button>
            ) : (
              <a href="#get-started" onClick={close} className="lp-btn-primary justify-center w-full !py-2.5 text-sm">
                Start Free
                <ArrowRightIcon className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

/* ---------- Hero visual: real app screenshot ---------- */
const HeroVisual = () => (
  <div className="relative mx-auto w-full max-w-md lg:max-w-none">
    {/* rotating ring */}
    <div className="absolute -inset-6 sm:-inset-10 lp-spin-slow rounded-full border border-dashed border-indigo-400/20" />
    <div className="absolute -inset-3 sm:-inset-6 rounded-full bg-gradient-to-tr from-indigo-600/20 via-cyan-500/10 to-fuchsia-500/15 blur-2xl" />

    {/* main screenshot */}
    <div className="relative lp-glass rounded-2xl overflow-hidden lp-float">
      <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/5 bg-white/[0.03]">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-2 text-[10px] text-slate-500 font-mono">app.dart</span>
      </div>
      <img src="/flutter-2.png" alt="Flutter app built during the challenge" className="w-full h-auto block" loading="eager" />
    </div>

    {/* floating chips */}
    <div className="lp-glass lp-float-slow absolute -top-4 -right-3 sm:-right-6 rounded-xl px-3 py-2 flex items-center gap-2 shadow-xl shadow-black/40">
      <StarIcon className="w-4 h-4 text-amber-400 shrink-0" />
      <div>
        <p className="text-[11px] font-bold text-white leading-tight">Day 12 · Phase 2</p>
        <p className="text-[9px] text-slate-400 leading-tight">38% complete</p>
      </div>
    </div>
    <div className="lp-glass lp-float absolute -bottom-4 -left-3 sm:-left-8 rounded-xl px-3 py-2 flex items-center gap-2 shadow-xl shadow-black/40" style={{ animationDelay: '1.4s' }}>
      <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0" />
      <div>
        <p className="text-[11px] font-bold text-white leading-tight">Quiz passed</p>
        <p className="text-[9px] text-slate-400 leading-tight">+40 pts earned</p>
      </div>
    </div>

    {/* secondary screenshot card */}
    <div className="lp-tilt absolute -bottom-10 -right-4 sm:-right-10 w-32 sm:w-44 hidden sm:block" style={{ transform: 'rotate(5deg)' }}>
      <div className="lp-glass rounded-xl overflow-hidden shadow-2xl shadow-black/50">
        <img src="/flutter-4.png" alt="Another Flutter project screenshot" className="w-full h-auto block" loading="lazy" />
      </div>
      <p className="mt-1.5 text-center text-[9px] text-slate-500 font-medium">Real student project</p>
    </div>
  </div>
)

/* ---------- Embedded auth (login / register) ---------- */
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
      <div className="lp-glass rounded-2xl p-6 sm:p-8 text-center max-w-md mx-auto">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center">
          <CheckCircleIcon className="w-6 h-6 text-white" />
        </div>
        <h3 className="mt-4 text-lg font-bold text-white">You're signed in</h3>
        <p className="mt-1 text-sm text-slate-400">Welcome back{user.name ? `, ${user.name}` : ''}.</p>
        <button onClick={() => go(user)} className="lp-btn-primary justify-center w-full mt-5 !py-2.5 text-sm">
          Go to Dashboard
          <ArrowRightIcon className="w-4 h-4" />
        </button>
      </div>
    )
  }

  return (
    <div className="lp-glass rounded-2xl p-5 sm:p-8 max-w-md mx-auto shadow-2xl shadow-black/40">
      {/* tabs */}
      <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10">
        {['login', 'register'].map(m => (
          <button
            key={m}
            type="button"
            onClick={() => switchMode(m)}
            className={`py-2 rounded-lg text-sm font-semibold transition-all ${
              mode === m ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'
            }`}
          >
            {m === 'login' ? 'Sign in' : 'Create account'}
          </button>
        ))}
      </div>

      <form className="mt-5 space-y-3.5" onSubmit={handleSubmit}>
        {shownError && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-300 px-3.5 py-2.5 rounded-xl text-sm">
            {shownError}
          </div>
        )}

        {mode === 'register' && (
          <div>
            <label className="lp-label-dark !mb-1">Full name</label>
            <input type="text" required value={form.name} onChange={set('name')} className="lp-input !py-2.5" placeholder="Your name" autoComplete="name" />
          </div>
        )}

        <div>
          <label className="lp-label-dark !mb-1">Email</label>
          <input type="email" required value={form.email} onChange={set('email')} className="lp-input !py-2.5" placeholder="you@example.com" autoComplete="email" />
        </div>

        <div>
          <label className="lp-label-dark !mb-1">Password</label>
          <input
            type="password"
            required
            minLength={mode === 'register' ? 6 : undefined}
            value={form.password}
            onChange={set('password')}
            className="lp-input !py-2.5"
            placeholder={mode === 'register' ? 'Min. 6 characters' : 'Your password'}
            autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
          />
        </div>

        {mode === 'register' && (
          <div>
            <label className="lp-label-dark !mb-1">Confirm password</label>
            <input type="password" required value={form.confirm} onChange={set('confirm')} className="lp-input !py-2.5" placeholder="Repeat password" autoComplete="new-password" />
          </div>
        )}

        <button type="submit" disabled={loading || googleLoading} className="lp-btn-primary w-full justify-center !py-2.5 text-sm disabled:opacity-50">
          {loading ? <LoadingSpinner size="sm" text="" /> : null}
          {loading ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create free account'}
        </button>
      </form>

      <GoogleSignInButton
        loading={googleLoading}
        disabled={loading}
        onClick={handleGoogle}
        label={mode === 'login' ? 'Sign in with Google' : 'Sign up with Google'}
      />

      <p className="mt-4 text-center text-xs text-slate-500">
        {mode === 'login'
          ? 'New here? Switch to “Create account” — it takes 30 seconds.'
          : 'Already have an account? Switch to “Sign in”.'}
      </p>
    </div>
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
    <div className="lp-body min-h-screen">
      <div className="lp-progress" style={{ transform: `scaleX(${progress})` }} />
      <Nav scrolled={scrolled} />

      {/* ============ HERO ============ */}
      <section className="relative pt-20 pb-12 sm:pt-28 sm:pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <div className="lp-orb lp-orb-1 w-[420px] h-[420px] bg-indigo-700/25 -top-40 -left-40" />
          <div className="lp-orb lp-orb-2 w-[380px] h-[380px] bg-cyan-500/15 top-16 right-[-100px]" />
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(148,163,184,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.25) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
              maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)'
            }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <Reveal>
              <span className="lp-chip">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                The 30-Day Flutter Challenge
              </span>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="mt-5 text-[1.9rem] leading-[1.15] sm:text-4xl lg:text-[2.9rem] font-extrabold text-white tracking-tight">
                Become a Flutter developer in
                <span className="lp-grad-text"> 30 focused days.</span>
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed max-w-lg">
                A project-based path from Dart basics to shipping real mobile apps —
                with daily lessons, auto-graded quizzes and a portfolio to prove it.
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-6 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                <a href="#get-started" className="lp-btn-primary justify-center w-full sm:w-auto !py-2.5 text-sm">
                  Start Learning Free
                  <ArrowRightIcon className="w-4 h-4" />
                </a>
                {user ? (
                  <button onClick={() => navigate(dash)} className="lp-btn-ghost justify-center w-full sm:w-auto !py-2.5 text-sm">
                    Open Dashboard
                  </button>
                ) : (
                  <a href="#curriculum" className="lp-btn-ghost justify-center w-full sm:w-auto !py-2.5 text-sm">
                    View Curriculum
                  </a>
                )}
              </div>
            </Reveal>

            <Reveal delay={400}>
              <div className="mt-8 grid grid-cols-4 gap-3 max-w-md">
                {[
                  { v: '30', l: 'Days' },
                  { v: '5', l: 'Phases' },
                  { v: '5', l: 'Projects' },
                  { v: '∞', l: 'Portfolio' }
                ].map(s => (
                  <div key={s.l}>
                    <p className="text-lg sm:text-2xl font-extrabold text-white">{s.v}</p>
                    <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5">{s.l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={250} className="relative">
            <HeroVisual />
          </Reveal>
        </div>
      </section>

      {/* ============ MARQUEE ============ */}
      <div className="lp-marquee border-y border-white/5 py-2.5">
        <div className="lp-marquee-track gap-3">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={i}
              className="lp-glass rounded-full px-4 py-1.5 text-xs text-slate-300 whitespace-nowrap flex items-center gap-2"
            >
              <span className="w-1 h-1 rounded-full bg-cyan-400" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ============ CURRICULUM ============ */}
      <section id="curriculum" className="relative py-14 sm:py-20 scroll-mt-16 overflow-hidden">
        <div className="lp-orb lp-orb-2 w-[420px] h-[420px] bg-indigo-700/20 top-32 -right-52" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Reveal className="text-center max-w-xl mx-auto">
            <span className="lp-chip">Curriculum</span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              5 phases. <span className="lp-grad-text">30 days.</span> One path.
            </h2>
            <p className="mt-3 text-sm text-slate-400">
              From zero to job-ready — each phase ends with a real project.
            </p>
          </Reveal>

          <div className="mt-8 sm:mt-10 space-y-3">
            {PHASES.map((p, i) => (
              <Reveal key={p.num} delay={i * 80}>
                <div className="lp-glass lp-glass-hover rounded-xl p-4 sm:p-5 flex items-center gap-4">
                  <span className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center shrink-0 shadow-lg`}>
                    <p.icon className="w-5 h-5 text-white" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400">{p.days}</span>
                      <h3 className="text-sm sm:text-base font-bold text-white">Phase {p.num} — {p.name}</h3>
                    </div>
                    <p className="mt-1 text-xs sm:text-sm text-slate-400 truncate sm:whitespace-normal">
                      Ships: <span className="text-slate-300">{p.project}</span>
                    </p>
                  </div>
                  <ArrowRightIcon className="w-4 h-4 text-slate-600 shrink-0 hidden sm:block" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ DAILY STRUCTURE ============ */}
      <section className="relative py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Reveal className="text-center max-w-xl mx-auto">
            <span className="lp-chip">Every day</span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Learn. Practice. <span className="lp-grad-text">Prove it.</span>
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-8 lp-glass rounded-2xl p-5 sm:p-7">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {DAY_SECTIONS.map((s, i) => (
                  <div key={s.title} className="text-center">
                    <div className="mx-auto w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/25 to-cyan-500/25 border border-white/10 flex items-center justify-center">
                      <s.icon className="w-5 h-5 text-cyan-300" />
                    </div>
                    <p className="mt-2 text-xs sm:text-sm font-semibold text-white">{s.title}</p>
                    <p className="text-[10px] text-slate-500">Step {i + 1}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-white/5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
                <span className="flex items-center gap-1.5"><CalendarDaysIcon className="w-3.5 h-3.5 text-cyan-400" /> Sunday rest days built in</span>
                <span className="flex items-center gap-1.5"><ShieldCheckIcon className="w-3.5 h-3.5 text-cyan-400" /> Phases unlock sequentially</span>
                <span className="flex items-center gap-1.5"><CheckCircleIcon className="w-3.5 h-3.5 text-emerald-400" /> Learn at your own pace</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section id="features" className="relative py-14 sm:py-20 scroll-mt-16 overflow-hidden">
        <div className="lp-orb lp-orb-1 w-[380px] h-[380px] bg-cyan-500/12 -bottom-32 -left-32" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Reveal className="text-center max-w-xl mx-auto">
            <span className="lp-chip">Platform</span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Built like a <span className="lp-grad-text">professional academy.</span>
            </h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 80}>
                <div className="lp-glass lp-glass-hover rounded-xl p-4 sm:p-5 h-full">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 border border-white/10 flex items-center justify-center">
                    <f.icon className="w-5 h-5 text-cyan-300" />
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-white">{f.title}</h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PROJECTS ============ */}
      <section className="relative py-14 sm:py-20 overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Reveal className="text-center max-w-xl mx-auto">
            <span className="lp-chip">Portfolio</span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Real apps. <span className="lp-grad-text">Real proof.</span>
            </h2>
            <p className="mt-3 text-sm text-slate-400">
              By day 30 you'll have shipped multiple apps — not just watched tutorials.
            </p>
          </Reveal>

          <div className="mt-8 sm:mt-10 grid sm:grid-cols-3 gap-4 sm:gap-5">
            {PROJECT_SHOTS.map((p, i) => (
              <Reveal key={p.title} delay={i * 120} className={i === 1 ? 'sm:translate-y-6' : ''}>
                <div className="lp-glass lp-glass-hover rounded-2xl overflow-hidden h-full">
                  <div className="relative">
                    <img src={p.src} alt={p.alt} loading="lazy" className="w-full h-auto block" />
                    <span className="absolute top-3 left-3 lp-glass rounded-full px-3 py-1 text-[10px] font-bold text-cyan-300 uppercase tracking-wider">
                      {p.day}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-white">{p.title}</h3>
                    <p className="mt-0.5 text-xs text-slate-400">Built during the challenge</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq" className="relative py-14 sm:py-20 scroll-mt-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <Reveal className="text-center">
            <span className="lp-chip">FAQ</span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Questions? <span className="lp-grad-text">Answered.</span>
            </h2>
          </Reveal>

          <div className="mt-8 space-y-2.5">
            {FAQS.map((f, i) => (
              <Reveal key={i} delay={i * 60}>
                <div className="lp-glass rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-4 sm:px-5 py-3.5 text-left"
                  >
                    <span className="font-semibold text-white text-sm">{f.q}</span>
                    <span className={`shrink-0 w-7 h-7 rounded-full border border-white/15 flex items-center justify-center text-cyan-300 text-sm transition-transform duration-300 ${openFaq === i ? 'rotate-45' : ''}`}>
                      +
                    </span>
                  </button>
                  <div className={`lp-faq-answer ${openFaq === i ? 'open' : ''}`}>
                    <div>
                      <p className="px-4 sm:px-5 pb-4 text-xs sm:text-sm text-slate-400 leading-relaxed">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ AUTH ============ */}
      <section id="get-started" className="relative py-14 sm:py-20 scroll-mt-16 overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 30%, rgba(79,70,229,0.18), transparent 45%), radial-gradient(circle at 80% 70%, rgba(34,211,238,0.12), transparent 45%)'
            }}
          />
        </div>
        <div className="relative max-w-md mx-auto px-4 sm:px-6">
          <Reveal className="text-center mb-7">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Start your journey <span className="lp-grad-text">today.</span>
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Sign in or create your free account — no experience needed.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <AuthPanel />
          </Reveal>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="border-t border-white/5 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center">
              <CodeBracketIcon className="w-3.5 h-3.5 text-white" />
            </span>
            <span className="font-bold text-white text-sm">Flutter</span>
          </div>
          <p className="text-xs text-slate-500">30-day Flutter development challenge</p>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <a href="#curriculum" className="hover:text-cyan-300 transition-colors">Curriculum</a>
            <a href="#features" className="hover:text-cyan-300 transition-colors">Features</a>
            <a href="#faq" className="hover:text-cyan-300 transition-colors">FAQ</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing
