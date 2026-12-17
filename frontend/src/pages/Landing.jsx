import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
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
  BugAntIcon,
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
  {
    num: 1,
    name: 'Dart & Flutter Foundations',
    days: 'Days 1–6',
    desc: 'Variables, functions, classes, null safety, widgets, layouts and your first responsive UI.',
    icon: CodeBracketIcon,
    color: 'from-emerald-400 to-teal-500',
    project: 'Multi-screen Mobile Dashboard'
  },
  {
    num: 2,
    name: 'Real Mobile App Development',
    days: 'Days 7–12',
    desc: 'Navigation, forms, state management with Riverpod, local storage and debugging.',
    icon: DevicePhoneMobileIcon,
    color: 'from-sky-400 to-blue-500',
    project: 'Task Management App (CRUD + search + persistence)'
  },
  {
    num: 3,
    name: 'Backend Integration',
    days: 'Days 13–18',
    desc: 'HTTP, REST APIs, JWT auth, Node.js + Express, databases and API error handling.',
    icon: ServerStackIcon,
    color: 'from-indigo-400 to-violet-500',
    project: 'Full-Stack E-Commerce Mobile App'
  },
  {
    num: 4,
    name: 'Advanced & Professional Dev',
    days: 'Days 19–24',
    desc: 'Clean Architecture, DI, testing, performance optimization and Android release builds.',
    icon: CpuChipIcon,
    color: 'from-fuchsia-400 to-purple-500',
    project: 'Production-grade architecture refactor'
  },
  {
    num: 5,
    name: 'Final Project & Portfolio',
    days: 'Days 25–30',
    desc: 'Plan, build, test and ship a complete app — then package it for GitHub and your portfolio.',
    icon: RocketLaunchIcon,
    color: 'from-amber-400 to-orange-500',
    project: 'Your own published Flutter app'
  }
]

const DAY_SECTIONS = [
  { icon: BookOpenIcon, title: 'Instruction', desc: 'Step-by-step guidance, objectives and examples for every topic.' },
  { icon: DocumentTextIcon, title: 'Notes', desc: 'Concepts, syntax, code snippets, common mistakes and best practices.' },
  { icon: PlayCircleIcon, title: 'Video', desc: 'Curated video resources to reinforce what you learn.' },
  { icon: QuestionMarkCircleIcon, title: 'Quiz', desc: 'Auto-graded multiple-choice questions with instant explanations.' },
  { icon: WrenchScrewdriverIcon, title: 'Assignment', desc: 'Hands-on projects reviewed and approved by your instructor.' }
]

const FEATURES = [
  {
    icon: CalendarDaysIcon,
    title: 'Smart 30-Day Schedule',
    desc: 'Your personal challenge clock starts the moment you begin. Monday–Saturday are learning days; Sunday is a built-in rest day.'
  },
  {
    icon: ShieldCheckIcon,
    title: 'Sequential Unlocking',
    desc: 'Phases unlock automatically — only after you complete all six days of the previous phase.'
  },
  {
    icon: ClipboardDocumentCheckIcon,
    title: 'Auto-Graded Quizzes',
    desc: 'Instant scoring, detailed answer review and explanations — evaluated securely on the server.'
  },
  {
    icon: ChartBarIcon,
    title: 'Live Progress Tracking',
    desc: 'Section-level completion, points, streaks and phase progress — all calculated automatically.'
  },
  {
    icon: AcademicCapIcon,
    title: 'Instructor-Reviewed Projects',
    desc: 'Every assignment is reviewed with scores and feedback before it counts toward completion.'
  },
  {
    icon: FolderArrowDownIcon,
    title: 'Portfolio-Ready Output',
    desc: 'Finish with real apps, GitHub documentation and a project you can show to employers.'
  }
]

const FAQS = [
  {
    q: 'Do I need any Flutter experience before starting?',
    a: 'No. Phase 1 starts from the very beginning with Dart fundamentals and your first Flutter widgets. If you already know some Dart, you will move through the early days faster.'
  },
  {
    q: 'How does the 30-day schedule work?',
    a: 'Your challenge starts on your first learning activity. Each week has 6 learning days (Monday–Saturday). Sunday is always a rest day. Each phase unlocks only after all six of its days are completed, so you can never fall behind the structure.'
  },
  {
    q: 'How are quizzes and assignments evaluated?',
    a: 'Quizzes are graded automatically by the system the moment you submit — you get your score, correct answers and explanations instantly. Assignments are practical projects: you submit your work (GitHub link, description or files) and an instructor reviews, scores and approves it.'
  },
  {
    q: 'What do I get when I finish all 30 days?',
    a: 'You finish with multiple deployed-style projects — a dashboard, a task manager, a full-stack e-commerce app and your own final portfolio project — plus documented progress you can put on your resume and GitHub.'
  },
  {
    q: 'Can I learn at my own pace?',
    a: 'Yes. Days stay open once their phase is unlocked, so you can complete them in any order and catch up whenever you want. The only rule is sequential phases: you cannot skip ahead.'
  }
]

const MARQUEE_ITEMS = [
  'Dart', 'Flutter', 'Widgets', 'Riverpod', 'REST APIs', 'JWT Auth',
  'Node.js', 'Express', 'SQLite', 'Clean Architecture', 'Testing',
  'GitHub', 'APK Builds', 'Portfolio Projects'
]

/* ---------- Nav ---------- */
const Nav = ({ scrolled }) => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const dash = user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '/register'

  const close = () => setOpen(false)

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'lp-glass shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between">
        <Link to="/" onClick={close} className="flex items-center gap-2 group">
          <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform">
            <CodeBracketIcon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </span>
          <span className="font-bold text-white tracking-tight text-sm sm:text-base">
            Flutter
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          <a href="#curriculum" className="lp-nav-link">Curriculum</a>
          <a href="#how-it-works" className="lp-nav-link">How It Works</a>
          <a href="#features" className="lp-nav-link">Features</a>
          <a href="#faq" className="lp-nav-link">FAQ</a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {user ? (
            <button onClick={() => navigate(dash)} className="lp-btn-primary !py-1.5 !px-4 text-xs sm:text-sm">
              Dashboard
              <ArrowRightIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          ) : (
            <>
              <Link to="/login" className="lp-nav-link hidden md:inline">Log in</Link>
              <Link to="/register" className="lp-btn-primary !py-1.5 !px-4 text-xs sm:text-sm hidden md:inline-flex">
                Start Learning
              </Link>
            </>
          )}

          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-9 h-9 rounded-lg lp-glass flex items-center justify-center text-slate-200"
            aria-label="Toggle menu"
          >
            {open ? <XMarkIcon className="w-5 h-5" /> : <Bars3Icon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`lp-mobile-menu md:hidden ${open ? 'open' : ''}`}>
        <div className="bg-[#0A1128]/95 backdrop-blur-xl border-b border-white/10">
          <a href="#curriculum" onClick={close} className="lp-mobile-link">Curriculum</a>
          <a href="#how-it-works" onClick={close} className="lp-mobile-link">How It Works</a>
          <a href="#features" onClick={close} className="lp-mobile-link">Features</a>
          <a href="#faq" onClick={close} className="lp-mobile-link">FAQ</a>
          <div className="p-3 sm:p-4 flex flex-col gap-2.5">
            {user ? (
              <button onClick={() => { close(); navigate(dash) }} className="lp-btn-primary justify-center w-full !py-2.5 text-sm">
                Go to Dashboard
              </button>
            ) : (
              <>
                <Link to="/login" onClick={close} className="lp-btn-ghost justify-center w-full !py-2.5 text-sm">
                  Log in
                </Link>
                <Link to="/register" onClick={close} className="lp-btn-primary justify-center w-full !py-2.5 text-sm">
                  Start Learning
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

/* ---------- Hero phone mockup ---------- */
const PhoneMockup = () => (
  <div className="relative mx-auto w-[min(80vw,270px)] sm:w-[300px]">
    {/* glow */}
    <div className="absolute -inset-8 bg-gradient-to-tr from-indigo-600/30 via-cyan-500/20 to-fuchsia-500/20 blur-3xl rounded-full" />

    {/* rotated code card (desktop) */}
    <div
      className="absolute -top-10 -right-10 xl:-right-24 w-56 hidden md:block lp-tilt"
      style={{ transform: 'rotate(6deg)' }}
    >
    <div className="lp-glass lp-float-slow rounded-2xl p-4">
      <div className="flex gap-1.5 mb-3">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
      </div>
      <pre className="text-[10px] leading-relaxed font-mono text-left">
        <code>
          <span className="text-fuchsia-400">class</span>{' '}
          <span className="text-cyan-300">Task</span>{' '}
          <span className="text-slate-300">{'{'}</span>{'\n'}
          {'  '}<span className="text-fuchsia-400">final</span>{' '}
          <span className="text-sky-300">String</span>{' '}
          <span className="text-slate-200">title</span><span className="text-slate-400">;</span>{'\n'}
          {'  '}<span className="text-fuchsia-400">bool</span>{' '}
          <span className="text-slate-200">done</span>{' '}
          <span className="text-slate-400">=</span>{' '}
          <span className="text-amber-300">false</span><span className="text-slate-400">;</span>{'\n'}
          <span className="text-slate-300">{'}'}</span>
        </code>
      </pre>
      <div className="mt-3 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        <span className="text-[10px] text-emerald-300 font-medium">Day 12 · Flutter runs clean</span>
      </div>
    </div>
    </div>

    <div className="lp-phone relative p-3 lp-float">
      <div className="rounded-[1.7rem] bg-[#0D1428] overflow-hidden border border-white/5">
        {/* notch */}
        <div className="flex justify-center pt-2.5 pb-1">
          <div className="lp-notch" />
        </div>

        {/* app header */}
        <div className="px-4 pt-2 pb-3">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest">30-Day Challenge</p>
          <p className="text-white font-bold text-sm">Day 12 · Phase 2</p>
          <div className="mt-2 h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-[38%] rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
          </div>
          <p className="text-[10px] text-cyan-300 mt-1">38% complete · 11 days done</p>
        </div>

        {/* sections checklist */}
        <div className="px-4 space-y-2 pb-4">
          {[
            { label: 'Instruction', done: true },
            { label: 'Notes', done: true },
            { label: 'Video', done: true },
            { label: 'Quiz', done: false, active: true },
            { label: 'Assignment', done: false }
          ].map(s => (
            <div
              key={s.label}
              className={`flex items-center justify-between rounded-xl px-3 py-2 text-[11px] font-medium ${
                s.done
                  ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                  : s.active
                    ? 'bg-indigo-500/15 text-indigo-200 border border-indigo-400/30'
                    : 'bg-white/[0.03] text-slate-500 border border-white/5'
              }`}
            >
              <span>{s.label}</span>
              {s.done ? (
                <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <span className={`w-3.5 h-3.5 rounded-full border ${s.active ? 'border-cyan-400 border-t-transparent animate-spin' : 'border-slate-600'}`} />
              )}
            </div>
          ))}
        </div>

        {/* bottom nav */}
        <div className="flex justify-around items-center px-6 py-3 border-t border-white/5 bg-white/[0.02]">
          {[BookOpenIcon, ChartBarIcon, AcademicCapIcon].map((Icon, i) => (
            <Icon key={i} className={`w-5 h-5 ${i === 0 ? 'text-cyan-400' : 'text-slate-600'}`} />
          ))}
        </div>
      </div>
    </div>

    {/* mini score card (desktop) */}
    <div className="lp-tilt absolute -left-20 bottom-6 w-44 hidden lg:block" style={{ transform: 'rotate(-7deg)' }}>
      <div className="lp-glass rounded-2xl p-3.5 shadow-2xl shadow-black/50">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Day 9 Quiz</span>
          <span className="text-[10px] font-bold text-emerald-400">100%</span>
        </div>
        <div className="space-y-1.5">
          {[100, 100, 80, 100].map((w, i) => (
            <div key={i} className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className={`h-full rounded-full ${i === 2 ? 'bg-amber-400' : 'bg-gradient-to-r from-indigo-400 to-cyan-400'}`} style={{ width: `${w}%` }} />
            </div>
          ))}
        </div>
        <div className="mt-2.5 flex items-center gap-1.5">
          <CheckCircleIcon className="w-3 h-3 text-emerald-400" />
          <span className="text-[10px] text-emerald-300 font-medium">+40 pts earned</span>
        </div>
      </div>
      <p className="mt-2 text-center text-[10px] text-slate-400 font-medium">Instant feedback</p>
    </div>

    {/* floating badges */}
    <div className="lp-glass lp-float-slow absolute -left-16 top-16 rounded-2xl px-4 py-3 hidden sm:block">
      <div className="flex items-center gap-2">
        <StarIcon className="w-4 h-4 text-amber-400" />
        <div>
          <p className="text-xs font-bold text-white">Quiz: 4/4</p>
          <p className="text-[10px] text-slate-400">Auto-graded instantly</p>
        </div>
      </div>
    </div>
    <div className="lp-glass lp-float absolute -right-14 bottom-24 rounded-2xl px-4 py-3 hidden sm:block" style={{ animationDelay: '1.2s' }}>
      <div className="flex items-center gap-2">
        <CheckCircleIcon className="w-4 h-4 text-emerald-400" />
        <div>
          <p className="text-xs font-bold text-white">Assignment approved</p>
          <p className="text-[10px] text-slate-400">+60 pts · Day complete</p>
        </div>
      </div>
    </div>
    <div className="lp-glass lp-float-slow absolute -left-10 bottom-8 rounded-2xl px-4 py-3 hidden sm:block" style={{ animationDelay: '2s' }}>
      <div className="flex items-center gap-2">
        <CalendarDaysIcon className="w-4 h-4 text-indigo-400" />
        <div>
          <p className="text-xs font-bold text-white">Sunday</p>
          <p className="text-[10px] text-slate-400">Rest day · recharge</p>
        </div>
      </div>
    </div>
  </div>
)

/* ---------- Sections ---------- */
const Landing = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [openFaq, setOpenFaq] = useState(null)

  const startHref = user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '/register'
  const exploreHref = user ? (user.role === 'admin' ? '/admin/course-map' : '/course-map') : '#curriculum'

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

  const goStart = (e) => {
    if (user) { e.preventDefault(); navigate(startHref) }
  }
  const goExplore = (e) => {
    if (user) { e.preventDefault(); navigate(exploreHref) }
  }

  return (
    <div className="lp-body min-h-screen">
      <div className="lp-progress" style={{ transform: `scaleX(${progress})` }} />
      <Nav scrolled={scrolled} />

      {/* ============ HERO ============ */}
      <section className="relative pt-24 pb-14 sm:pt-36 sm:pb-24 overflow-hidden">
        {/* background */}
        <div className="absolute inset-0">
          <div className="lp-orb lp-orb-1 w-[500px] h-[500px] bg-indigo-700/25 -top-40 -left-40" />
          <div className="lp-orb lp-orb-2 w-[420px] h-[420px] bg-cyan-500/15 top-20 right-[-120px]" />
          <div className="lp-orb lp-orb-3 w-[380px] h-[380px] bg-fuchsia-600/15 bottom-0 left-1/3" />
          {/* grid */}
          <div
            className="absolute inset-0 opacity-[0.13]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(148,163,184,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.25) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
              maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)'
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-10 lg:gap-14 items-center">
          <div>
            <Reveal>
              <span className="lp-chip">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                The 30-Day Flutter Development Challenge
              </span>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="mt-6 text-[2.1rem] leading-[1.12] sm:text-5xl lg:text-[3.4rem] font-extrabold text-white tracking-tight">
                Become a Flutter developer in
                <span className="lp-grad-text"> 30 focused days.</span>
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-5 sm:mt-6 text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl">
                A structured, project-based challenge that takes you from Dart basics to
                shipping real mobile apps. Learn daily, rest on Sundays, and finish with
                a portfolio employers will actually notice.
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link to={startHref} onClick={goStart} className="lp-btn-primary justify-center w-full sm:w-auto">
                  Start Learning
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <a href={exploreHref} onClick={goExplore} className="lp-btn-ghost justify-center w-full sm:w-auto">
                  Explore Courses
                </a>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <div className="mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-xl">
                {[
                  { v: '30', l: 'Learning days' },
                  { v: '5', l: 'Real projects' },
                  { v: '100', l: 'Pts per day' },
                  { v: '5', l: 'Structured phases' }
                ].map(s => (
                  <div key={s.l}>
                    <p className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white">{s.v}</p>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">{s.l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={250} className="relative">
            <PhoneMockup />
          </Reveal>
        </div>

        {/* marquee */}
        <div className="relative mt-12 sm:mt-20 lp-marquee">
          <div className="lp-marquee-track gap-4 py-3">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span
                key={i}
                className="lp-glass rounded-full px-5 py-2 text-sm text-slate-300 whitespace-nowrap flex items-center gap-2"
              >
                <span className="w-1 h-1 rounded-full bg-cyan-400" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section id="how-it-works" className="relative py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="lp-chip">How it works</span>
            <h2 className="mt-4 text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              One day at a time. <span className="lp-grad-text">Zero guesswork.</span>
            </h2>
            <p className="mt-4 text-slate-400">
              Every day follows the same proven five-part structure, so you always know
              exactly what to do next.
            </p>
          </Reveal>

          <div className="mt-10 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { n: '01', t: 'Start your challenge', d: 'Register and begin Day 1. Your 30-day schedule starts automatically.' },
              { n: '02', t: 'Learn & practice daily', d: 'Each day: instruction, notes, video, quiz and a hands-on assignment.' },
              { n: '03', t: 'Get graded instantly', d: 'Quizzes auto-score; assignments get instructor review with feedback.' },
              { n: '04', t: 'Unlock the next phase', d: 'Complete all 6 days of a phase to unlock the next. Sundays are rest days.' }
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 100}>
                <div className="lp-glass lp-glass-hover rounded-2xl p-5 sm:p-6 h-full">
                  <span className="text-2xl sm:text-3xl font-extrabold lp-grad-text">{s.n}</span>
                  <h3 className="mt-3 font-bold text-white">{s.t}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CURRICULUM / LEARNING PATH ============ */}
      <section id="curriculum" className="relative py-16 sm:py-24 overflow-hidden">
        <div className="lp-orb lp-orb-2 w-[460px] h-[460px] bg-indigo-700/20 top-40 -right-52" />
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="lp-chip">The curriculum</span>
            <h2 className="mt-4 text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              5 phases. <span className="lp-grad-text">30 days.</span> One clear path.
            </h2>
            <p className="mt-4 text-slate-400">
              A carefully sequenced journey from zero to job-ready Flutter developer.
            </p>
          </Reveal>

          {/* Flutter widget tree visual */}
          <Reveal className="mt-8 sm:mt-10">
            <div className="mx-auto max-w-3xl lp-glass rounded-2xl p-5 sm:p-7">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] sm:text-xs font-bold text-cyan-400 uppercase tracking-widest">Widget Tree</span>
                <span className="text-[10px] text-slate-500 font-mono">main.dart</span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 font-mono text-[10px] sm:text-xs">
                <span className="lp-glass rounded-lg px-3 py-1.5 text-fuchsia-300 border-fuchsia-400/30">MaterialApp</span>
                <span className="text-slate-600">→</span>
                <span className="lp-glass rounded-lg px-3 py-1.5 text-cyan-300 border-cyan-400/30">Scaffold</span>
                <span className="text-slate-600">→</span>
                <span className="lp-glass rounded-lg px-3 py-1.5 text-indigo-300 border-indigo-400/30">Column</span>
                <span className="text-slate-600">→</span>
                <span className="lp-glass rounded-lg px-3 py-1.5 text-emerald-300 border-emerald-400/30">Text('Hello Flutter')</span>
                <span className="lp-glass rounded-lg px-3 py-1.5 text-amber-300 border-amber-400/30">ElevatedButton</span>
              </div>
              <p className="mt-4 text-center text-xs sm:text-sm text-slate-400">
                Master the widget tree on Day 4 — then build real apps on top of it.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 sm:mt-14 relative">
            {/* connector */}
            <div className="hidden md:block absolute left-8 top-4 bottom-4 w-px lp-path-line" />

            <div className="space-y-6 sm:space-y-8">
              {PHASES.map((p, i) => (
                <Reveal key={p.num} delay={i * 120}>
                  <div className="relative md:pl-24">
                    {/* node */}
                    <div className={`hidden md:flex absolute left-0 top-6 w-16 h-16 rounded-2xl bg-gradient-to-br ${p.color} items-center justify-center shadow-lg rotate-3 group-hover:rotate-0 transition-transform`}>
                      <p.icon className="w-7 h-7 text-white" />
                    </div>

                    <div className="lp-glass lp-glass-hover rounded-2xl p-5 sm:p-7">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className={`md:hidden w-10 h-10 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center`}>
                          <p.icon className="w-5 h-5 text-white" />
                        </span>
                        <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">{p.days}</span>
                        <h3 className="text-lg sm:text-xl font-bold text-white">Phase {p.num} — {p.name}</h3>
                      </div>
                      <p className="mt-3 text-slate-400 text-sm leading-relaxed max-w-2xl">{p.desc}</p>
                      <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white/[0.04] border border-white/10 px-3 py-1.5 text-xs text-slate-300">
                        <RocketLaunchIcon className="w-3.5 h-3.5 text-cyan-400" />
                        Project: {p.project}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ DAILY STRUCTURE ============ */}
      <section className="relative py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <Reveal>
              <span className="lp-chip">Inside every day</span>
              <h2 className="mt-4 text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Five sections. <span className="lp-grad-text">One complete lesson.</span>
              </h2>
              <p className="mt-4 text-slate-400 leading-relaxed">
                Every learning day is designed to take you from concept to code in a
                single sitting. No filler, no busywork — just a repeatable rhythm that
                builds real skill.
              </p>
              <div className="mt-6 lp-glass rounded-2xl p-4 sm:p-5 flex items-start gap-3 sm:gap-4">
                <CalendarDaysIcon className="w-7 h-7 sm:w-8 sm:h-8 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white text-sm sm:text-base">Sunday is a rest day</p>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    The platform enforces recovery days automatically — review, recharge,
                    and come back stronger on Monday.
                  </p>
                </div>
              </div>

              {/* mini code editor card */}
              <div className="mt-5 lp-glass rounded-2xl overflow-hidden">
                <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/5 bg-white/[0.03]">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                  <span className="ml-2 text-[10px] text-slate-500 font-mono">day_09_notes.dart</span>
                </div>
                <pre className="p-4 text-[11px] sm:text-xs leading-relaxed font-mono overflow-x-auto">
                  <code>
                    <span className="text-fuchsia-400">Widget</span>{' '}
                    <span className="text-cyan-300">build</span>
                    <span className="text-slate-300">(</span>
                    <span className="text-slate-400">BuildContext context</span>
                    <span className="text-slate-300">) {'{'}</span>{'\n'}
                    {'  '}<span className="text-fuchsia-400">return</span>{' '}
                    <span className="text-cyan-300">Scaffold</span>
                    <span className="text-slate-300">(</span>{'\n'}
                    {'    '}<span className="text-sky-300">appBar</span>
                    <span className="text-slate-300">: </span>
                    <span className="text-cyan-300">AppBar</span>
                    <span className="text-slate-300">(</span>
                    <span className="text-emerald-300">title</span>
                    <span className="text-slate-300">: </span>
                    <span className="text-amber-300">Text</span>
                    <span className="text-slate-300">(</span>
                    <span className="text-emerald-200">'Day 9'</span>
                    <span className="text-slate-300">)),</span>{'\n'}
                    {'    '}<span className="text-emerald-300">body</span>
                    <span className="text-slate-300">: </span>
                    <span className="text-cyan-300">TaskList</span>
                    <span className="text-slate-300">(),  </span>
                    <span className="text-slate-500">// your widget</span>{'\n'}
                    {'  '}
                    <span className="text-slate-300">);</span>{'\n'}
                    <span className="text-slate-300">{'}'}</span>
                  </code>
                </pre>
                <div className="px-4 py-2.5 border-t border-white/5 bg-emerald-500/[0.06] flex items-center gap-2">
                  <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-[10px] text-emerald-300 font-medium">Analyzed — 0 issues · ready to ship</span>
                </div>
              </div>
            </Reveal>

            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
              {DAY_SECTIONS.map((s, i) => (
                <Reveal key={s.title} delay={i * 90}>
                  <div className="lp-glass lp-glass-hover rounded-2xl p-5 h-full">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-indigo-500/25 to-cyan-500/25 border border-white/10 flex items-center justify-center">
                      <s.icon className="w-5 h-5 text-cyan-300" />
                    </div>
                    <h3 className="mt-4 font-bold text-white">{s.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">{s.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section id="features" className="relative py-16 sm:py-24 overflow-hidden">
        <div className="lp-orb lp-orb-1 w-[420px] h-[420px] bg-cyan-500/12 -bottom-40 -left-40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="lp-chip">Platform features</span>
            <h2 className="mt-4 text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Built like a <span className="lp-grad-text">professional academy.</span>
            </h2>
            <p className="mt-4 text-slate-400">
              Everything is automated where it should be — and human where it matters.
            </p>
          </Reveal>

          <div className="mt-10 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 100}>
                <div className="lp-glass lp-glass-hover rounded-2xl p-5 sm:p-6 h-full group">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 border border-white/10 flex items-center justify-center group-hover:border-cyan-400/40 transition-colors">
                    <f.icon className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-300" />
                  </div>
                  <h3 className="mt-4 font-bold text-white">{f.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PROJECTS SHOWCASE ============ */}
      <section className="relative py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="lp-chip">What you'll build</span>
            <h2 className="mt-4 text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Real apps. <span className="lp-grad-text">Real portfolio.</span>
            </h2>
            <p className="mt-4 text-slate-400">
              By day 30 you'll have shipped multiple projects — not just watched tutorials.
            </p>
          </Reveal>

          {/* mini app mockups */}
          <Reveal className="mt-8 sm:mt-12">
            <div className="grid grid-cols-3 gap-3 sm:gap-5 max-w-2xl mx-auto">
              {/* dashboard mock */}
              <div className="lp-glass rounded-2xl p-3 sm:p-4 text-center lp-float">
                <div className="h-16 sm:h-20 rounded-lg bg-gradient-to-br from-indigo-500/30 to-cyan-500/20 border border-white/10 flex items-end justify-center gap-1 px-2 pb-2">
                  {[40, 70, 55, 90, 65].map((h, i) => (
                    <span key={i} className="w-2 sm:w-3 rounded-t bg-gradient-to-t from-indigo-500 to-cyan-400" style={{ height: `${h}%` }} />
                  ))}
                </div>
                <p className="mt-2 text-[10px] sm:text-xs font-semibold text-white">Dashboard</p>
                <p className="text-[9px] sm:text-[10px] text-slate-500">Day 6 project</p>
              </div>
              {/* list mock */}
              <div className="lp-glass rounded-2xl p-3 sm:p-4 text-center lp-float-slow" style={{ animationDelay: '0.8s' }}>
                <div className="space-y-1.5">
                  {[0, 1, 2].map(i => (
                    <div key={i} className="h-4 sm:h-5 rounded bg-white/[0.06] border border-white/10 flex items-center px-1.5 gap-1">
                      <span className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-emerald-400' : 'bg-slate-600'}`} />
                      <span className="h-1 w-3/4 rounded bg-white/15" />
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-[10px] sm:text-xs font-semibold text-white">Task Manager</p>
                <p className="text-[9px] sm:text-[10px] text-slate-500">Day 12 project</p>
              </div>
              {/* store mock */}
              <div className="lp-glass rounded-2xl p-3 sm:p-4 text-center lp-float" style={{ animationDelay: '1.6s' }}>
                <div className="rounded-lg bg-gradient-to-br from-fuchsia-500/25 to-indigo-500/20 border border-white/10 p-2">
                  <div className="h-8 sm:h-10 rounded bg-white/10 mb-1.5" />
                  <div className="h-1 w-2/3 mx-auto rounded bg-white/20 mb-1" />
                  <div className="h-1 w-1/2 mx-auto rounded bg-cyan-400/60" />
                </div>
                <p className="mt-2 text-[10px] sm:text-xs font-semibold text-white">E-Commerce</p>
                <p className="text-[9px] sm:text-[10px] text-slate-500">Day 18 project</p>
              </div>
            </div>
            <p className="mt-4 text-center text-xs sm:text-sm text-slate-400">
              These aren't mockups — they're the actual apps you'll ship.
            </p>
          </Reveal>

          <div className="mt-8 sm:mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { day: 'Day 6', title: 'Mobile Dashboard', tech: 'Flutter · Widgets · Responsive UI', grad: 'from-emerald-500/20 to-teal-500/10' },
              { day: 'Day 12', title: 'Task Manager', tech: 'CRUD · Riverpod · SQLite', grad: 'from-sky-500/20 to-blue-500/10' },
              { day: 'Day 18', title: 'E-Commerce App', tech: 'REST API · JWT · Node.js', grad: 'from-indigo-500/20 to-violet-500/10' },
              { day: 'Day 30', title: 'Final Project', tech: 'Full-stack · Tested · Published', grad: 'from-amber-500/20 to-orange-500/10' }
            ].map((p, i) => (
              <Reveal key={p.title} delay={i * 100}>
                <div className={`lp-glass lp-glass-hover rounded-2xl p-5 sm:p-6 h-full bg-gradient-to-br ${p.grad}`}>
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">{p.day}</span>
                  <h3 className="mt-2 text-lg font-bold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{p.tech}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq" className="relative py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-8">
          <Reveal className="text-center">
            <span className="lp-chip">FAQ</span>
            <h2 className="mt-4 text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Questions? <span className="lp-grad-text">Answered.</span>
            </h2>
          </Reveal>

          <div className="mt-8 sm:mt-12 space-y-3 sm:space-y-4">
            {FAQS.map((f, i) => (
              <Reveal key={i} delay={i * 60}>
                <div className="lp-glass rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-4 sm:px-6 py-4 sm:py-5 text-left"
                  >
                    <span className="font-semibold text-white text-sm sm:text-base">{f.q}</span>
                    <span className={`shrink-0 w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-cyan-300 transition-transform duration-300 ${openFaq === i ? 'rotate-45' : ''}`}>
                      +
                    </span>
                  </button>
                  <div className={`lp-faq-answer ${openFaq === i ? 'open' : ''}`}>
                    <div>
                      <p className="px-4 sm:px-6 pb-4 sm:pb-5 text-sm text-slate-400 leading-relaxed">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        {/* background */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 30%, rgba(79,70,229,0.18), transparent 45%), radial-gradient(circle at 80% 70%, rgba(34,211,238,0.12), transparent 45%)'
            }}
          />
          <div className="lp-orb lp-orb-1 w-[560px] h-[560px] bg-indigo-700/30 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-8 text-center">
          <Reveal>
            <h2 className="text-2xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Your Flutter journey starts
              <span className="lp-grad-text"> today.</span>
            </h2>
            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-400 max-w-xl mx-auto">
              Join the 30-day challenge. One lesson a day, one project at a time —
              and thirty days from now, you'll be a different developer.
            </p>
            <div className="mt-7 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link to={startHref} onClick={goStart} className="lp-btn-primary justify-center w-full sm:w-auto !px-6 sm:!px-10 !py-3 sm:!py-4 text-sm sm:text-base">
                Start Learning Free
                <ArrowRightIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              </Link>
              <Link to="/login" className="lp-btn-ghost justify-center w-full sm:w-auto !px-6 sm:!px-10 !py-3 sm:!py-4 text-sm sm:text-base">
                I already have an account
              </Link>
            </div>
            <p className="mt-6 text-xs text-slate-500 flex items-center justify-center gap-1.5">
              <BugAntIcon className="w-4 h-4" />
              No experience needed · Learn at your own pace · Sunday rest days built in
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="border-t border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center">
              <CodeBracketIcon className="w-4 h-4 text-white" />
            </span>
            <span className="font-bold text-white text-sm">
              Flutter
            </span>
          </div>
          <p className="text-xs text-slate-500">
            30-day Flutter development challenge · Built for ambitious learners
          </p>
          <div className="flex items-center gap-5 text-xs text-slate-500">
            <a href="#curriculum" className="hover:text-cyan-300 transition-colors">Curriculum</a>
            <a href="#features" className="hover:text-cyan-300 transition-colors">Features</a>
            <a href="#faq" className="hover:text-cyan-300 transition-colors">FAQ</a>
            <Link to="/login" className="hover:text-cyan-300 transition-colors">Log in</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing
