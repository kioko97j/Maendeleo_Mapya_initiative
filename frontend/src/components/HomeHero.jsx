import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Briefcase, ChevronDown, Globe2, GraduationCap, ShieldCheck } from 'lucide-react'
import { CountUp } from './ui'
import { ORG } from '../lib/format'
import { useRotatingIndex } from '../lib/hooks'

const WORDS = ['jobs abroad', 'further study', 'new skills', 'a brighter future']
const WORD_MS = 2800

const SLIDES = [
  { src: '/community/student-outreach.webp', alt: 'Students celebrating together at a community event', caption: 'Celebrating young learners' },
  { src: '/community/school-visit.webp', alt: 'A volunteer with children during a school visit', caption: 'Supporting students' },
  { src: '/community/youth-sports.webp', alt: 'Young footballers in team uniforms', caption: 'Growing through sport' },
  { src: '/community/community-meal.webp', alt: 'A volunteer sharing a meal with children', caption: 'Sharing a meal together' },
]

/** Moves with the pointer by `depth` pixels; children keep their own animations. */
function Layer({ depth, className = '', children }) {
  return <div className={`parallax ${className}`} style={{ '--depth': depth }}>{children}</div>
}

function Chip({ icon: Icon, tone, label, value, fallback, delay = '0s' }) {
  return (
    <div className="motion-float flex items-center gap-3 rounded-2xl bg-white/90 p-3 pr-5 shadow-2xl ring-1 ring-white/40 backdrop-blur-md dark:bg-brand-950/75 dark:ring-white/15" style={{ animationDelay: delay }}>
      <span className={`grid size-11 place-items-center rounded-xl ${tone}`}><Icon className="size-5" /></span>
      <div>
        <p className="text-xl font-extrabold leading-none text-slate-900">{value == null ? fallback : <CountUp value={value} />}</p>
        <p className="mt-1 text-xs font-medium text-slate-500">{label}</p>
      </div>
    </div>
  )
}

/**
 * Home page hero: rotating headline, live "just listed" ticker, photo slideshow
 * and live counters, with a gentle pointer parallax on large screens.
 */
export default function HomeHero({ stats, latest }) {
  const ref = useRef(null)
  const word = useRotatingIndex(WORDS.length, WORD_MS)
  const tick = useRotatingIndex(latest.length, 3500)
  const [active, setActive] = useState(0)

  // Advance the slideshow every 5s; picking a slide restarts the timer.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const id = setTimeout(() => setActive((i) => (i + 1) % SLIDES.length), 5000)
    return () => clearTimeout(id)
  }, [active])

  const onPointerMove = (e) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
    el.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
  }
  const onPointerLeave = () => {
    ref.current?.style.setProperty('--px', 0)
    ref.current?.style.setProperty('--py', 0)
  }

  const item = latest[tick]

  return (
    <section ref={ref} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}
      className="home-hero-motion hero-spotlight relative isolate overflow-hidden bg-brand-900">
      <div className="bg-dots absolute inset-0 -z-10" />
      <Layer depth={-30} className="absolute -right-40 -top-40 -z-10"><div className="motion-float size-[34rem] rounded-full bg-brand-500/40 blur-3xl" /></Layer>
      <Layer depth={40} className="absolute -bottom-40 -left-40 -z-10"><div className="motion-float motion-float-delayed size-[28rem] rounded-full bg-gold-500/20 blur-3xl" /></Layer>

      <div className="container-x relative grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-2 lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-brand-100 ring-1 ring-white/15 backdrop-blur">
            <ShieldCheck className="size-4 text-gold-400" /> Empowered communities · Sustainable change
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Opening doors to{' '}
            <span className="relative block min-h-[2.3em] sm:min-h-[1.25em] sm:whitespace-nowrap">
              <span key={word} className="rotating-word text-gradient-gold pb-1">{WORDS[word]}.</span>
              <span className="absolute bottom-0 left-0 hidden h-1 w-40 overflow-hidden rounded-full bg-white/10 sm:block" aria-hidden="true">
                <span key={word} className="word-progress block h-full rounded-full bg-gold-400" style={{ animationDuration: `${WORD_MS}ms` }} />
              </span>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-100">
            {ORG.name} connects Kenyans with genuine jobs abroad and further education, and invests in grassroots programmes that help communities grow.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/jobs" className="btn-gold shine group px-6 py-3 text-base shadow-lg shadow-gold-500/25">
              <Briefcase className="size-5" />Find Jobs Abroad<ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </Link>
            <Link to="/study-abroad" className="btn bg-white/10 px-6 py-3 text-base text-white ring-1 ring-white/25 backdrop-blur hover:bg-white/20">
              <GraduationCap className="size-5" />Study Abroad
            </Link>
          </div>

          {item && (
            <Link to={item.to} className="group mt-8 flex max-w-xl items-center gap-3 overflow-hidden rounded-2xl bg-white/5 p-2 pr-4 ring-1 ring-white/10 backdrop-blur transition hover:bg-white/10">
              <span className="flex shrink-0 items-center gap-2 rounded-xl bg-gold-400 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-950">
                <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-700 opacity-60" /><span className="relative inline-flex size-2 rounded-full bg-brand-700" /></span>
                Just listed
              </span>
              <span key={tick} className="fade-swap min-w-0 truncate text-sm text-brand-100">
                <span className="font-semibold text-white">{item.title}</span> · {item.where}
              </span>
              <ArrowRight className="ml-auto size-4 shrink-0 text-gold-300 transition group-hover:translate-x-1" />
            </Link>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-brand-200">
            {['Verified employers', 'Free account', 'Track applications online'].map((t) => (
              <span key={t} className="flex items-center gap-2"><BadgeCheck className="size-5 text-gold-400" />{t}</span>
            ))}
          </div>
        </div>

        {/* Visual */}
        <div className="relative mx-auto w-full max-w-md">
          <Layer depth={-12} className="absolute inset-0"><div className="size-full rotate-3 rounded-[2rem] bg-gold-400/30" /></Layer>
          <Layer depth={8} className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl ring-4 ring-white/10 lg:aspect-[4/5]">
              {SLIDES.map((s, i) => (
                <img key={s.src} src={s.src} alt={i === active ? s.alt : ''} aria-hidden={i !== active}
                  className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${i === active ? 'ken-burns opacity-100' : 'opacity-0'}`} />
              ))}
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-start bg-gradient-to-t from-brand-950/80 to-transparent p-5 pt-16 lg:items-end lg:text-right">
                <p key={active} className="fade-swap text-sm font-semibold text-white">{SLIDES[active].caption}</p>
                <div className="mt-3 flex gap-1.5">
                  {SLIDES.map((s, i) => (
                    <button key={s.src} type="button" onClick={() => setActive(i)} aria-label={`Show photo ${i + 1}: ${s.caption}`} aria-current={i === active}
                      className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? 'w-6 bg-gold-400' : 'w-1.5 bg-white/50 hover:bg-white'}`} />
                  ))}
                </div>
              </div>
            </div>
          </Layer>

          <Layer depth={22} className="absolute -bottom-10 -left-14 hidden lg:block">
            <img src="/community/classroom-session.webp" alt="" className="motion-float w-44 rounded-2xl border-4 border-white object-cover shadow-2xl" style={{ animationDelay: '-2s' }} />
          </Layer>
          <Layer depth={28} className="absolute -left-10 top-8 hidden lg:block">
            <Chip icon={Briefcase} tone="bg-brand-100 text-brand-700" label={stats ? 'Open jobs abroad' : 'Jobs abroad'} value={stats?.open_jobs} fallback="Verified" />
          </Layer>
          <Layer depth={-24} className="absolute -right-10 top-1/2 hidden lg:block">
            <Chip icon={GraduationCap} tone="bg-sky-100 text-sky-700" label={stats ? 'Study programmes' : 'Study abroad'} value={stats?.open_programs} fallback="Guided" delay="-3s" />
          </Layer>
          <Layer depth={18} className="absolute -bottom-6 right-4 hidden lg:block">
            <Chip icon={Globe2} tone="bg-amber-100 text-amber-700" label={stats ? 'Destination countries' : 'Account & tracking'} value={stats?.countries} fallback="Free" delay="-5s" />
          </Layer>
        </div>
      </div>

      <a href="#home-stats" className="scroll-cue absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-[11px] font-semibold uppercase tracking-widest text-brand-200 transition hover:text-gold-300 lg:flex" aria-label="Scroll down">
        Scroll<ChevronDown className="size-4" />
      </a>
    </section>
  )
}
