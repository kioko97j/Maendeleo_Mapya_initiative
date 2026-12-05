import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Briefcase, GraduationCap, ShieldCheck, Plane, FileCheck2, UserPlus, Send, Globe2,
  Handshake, Quote, BadgeCheck, Languages, Expand, Sparkles,
} from 'lucide-react'
import api from '../../lib/api'
import { JobCard, ProgramCard } from '../../components/opportunities'
import { CountUp, Lightbox } from '../../components/ui'
import { ORG } from '../../lib/format'
import { COMMUNITY_PHOTOS, PROGRAMMES } from '../../lib/content'
import { useRotatingIndex } from '../../lib/hooks'

const services = [
  { icon: Briefcase, title: 'Overseas Job Placement', text: 'Verified vacancies with licensed employers in the Gulf, Europe, North America and beyond.' },
  { icon: GraduationCap, title: 'Further Education Abroad', text: 'Admission support for certificate, diploma, degree and postgraduate programmes, with help finding scholarships.' },
  { icon: FileCheck2, title: 'Documentation & Visa Support', text: 'Guidance on passports, attestation, medicals, work permits and student visas.' },
  { icon: Plane, title: 'Pre-departure Orientation', text: 'Training on culture, workers’ rights, contracts and safety before you travel.' },
  { icon: Languages, title: 'Language & Skills Training', text: 'Language classes (German, Arabic, English tests) and skills upgrading for better offers.' },
  { icon: Handshake, title: 'After-arrival Follow-up', text: 'We stay in touch after you land, and escalate concerns with employers or institutions.' },
]

const steps = [
  { icon: UserPlus, title: 'Create your free account', text: 'Sign up in a minute and complete your profile.' },
  { icon: FileCheck2, title: 'Upload your CV', text: 'Add your CV and documents once, then reuse them for every application.' },
  { icon: Send, title: 'Apply for opportunities', text: 'Apply for jobs abroad or further education programmes in a few clicks.' },
  { icon: Plane, title: 'Get guided to departure', text: 'Track your application and get support with interviews, visas and travel.' },
]

// TODO: replace with real, consented client stories before launch. Invented testimonials must not go live.
const testimonials = [
  { name: 'Grace W.', role: 'Caregiver, United Kingdom', text: 'The team explained every step and never asked me for hidden fees. I now work in a care home in Manchester and send money home every month.' },
  { name: 'Brian O.', role: 'Driver, Qatar', text: 'From the medical to the visa, they followed up on everything. The orientation prepared me well for life in Doha.' },
  { name: 'Faith N.', role: "Master's student, Germany", text: 'I didn’t know where to start with studying abroad. They helped me choose a programme, apply, and get my student visa.' },
]

const heroWords = ['jobs abroad', 'further study', 'new skills', 'a brighter future']

/** Featured items first; if none are featured, fall back to the latest listings. */
async function loadHighlights(path) {
  const featured = await api.get(path, { params: { per_page: 3, featured: 1 } })
  if (featured.data.data.length) return featured.data.data
  const latest = await api.get(path, { params: { per_page: 3 } })
  return latest.data.data
}

function SectionIntro({ eyebrow, title, text, center = true }) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : ''}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {text && <p className="mt-4 leading-relaxed text-slate-600">{text}</p>}
    </div>
  )
}

function HeroChip({ icon: Icon, tone, label, value, className }) {
  return (
    <div className={`absolute flex items-center gap-3 rounded-2xl bg-white/95 p-3.5 pr-5 shadow-2xl ring-1 ring-black/5 backdrop-blur ${className}`}>
      <span className={`grid size-11 place-items-center rounded-xl ${tone}`}><Icon className="size-5" /></span>
      <div>
        <p className="text-xl font-extrabold leading-none text-slate-900">{value}</p>
        <p className="mt-1 text-xs font-medium text-slate-500">{label}</p>
      </div>
    </div>
  )
}

export default function Home() {
  const [stats, setStats] = useState(null)
  const [jobs, setJobs] = useState(null)
  const [programs, setPrograms] = useState(null)
  const [tab, setTab] = useState('job')
  const [photo, setPhoto] = useState(null)
  const wordIndex = useRotatingIndex(heroWords.length)

  useEffect(() => {
    api.get('/stats').then((r) => setStats(r.data)).catch(() => {})
    loadHighlights('/jobs').then(setJobs).catch(() => setJobs([]))
    loadHighlights('/programs').then(setPrograms).catch(() => setPrograms([]))
  }, [])

  const hasJobs = jobs?.length > 0
  const hasPrograms = programs?.length > 0
  const activeTab = tab === 'job' && !hasJobs && hasPrograms ? 'program' : tab
  const tabs = [
    hasJobs && { key: 'job', label: 'Jobs Abroad', icon: Briefcase },
    hasPrograms && { key: 'program', label: 'Study Abroad', icon: GraduationCap },
  ].filter(Boolean)

  const statItems = [
    { value: stats?.open_jobs, label: 'Open jobs abroad' },
    { value: stats?.open_programs, label: 'Study programmes' },
    { value: stats?.countries, label: 'Destination countries' },
    { value: stats?.clients, label: 'Registered applicants' },
    { value: stats?.placements, label: 'Successful placements' },
  ]

  return (
    <>
      {/* Hero */}
      <section className="home-hero-motion relative isolate overflow-hidden bg-brand-900">
        <div className="bg-dots absolute inset-0 -z-10" />
        <div className="motion-float absolute -right-40 -top-40 -z-10 size-[34rem] rounded-full bg-brand-500/40 blur-3xl" />
        <div className="motion-float motion-float-delayed absolute -bottom-40 -left-40 -z-10 size-[28rem] rounded-full bg-gold-500/20 blur-3xl" />
        <div className="container-x relative grid items-center gap-14 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-brand-100 ring-1 ring-white/15">
              <ShieldCheck className="size-4 text-gold-400" /> Empowered communities · Sustainable change
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Opening doors to{' '}
              <span className="relative block min-h-[2.3em] sm:min-h-[1.15em] sm:whitespace-nowrap">
                <span key={wordIndex} className="rotating-word text-gradient-gold pb-1">{heroWords[wordIndex]}.</span>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-100">
              {ORG.name} connects Kenyans with genuine jobs abroad and further education, and invests in grassroots programmes that help communities grow.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/jobs" className="btn-gold group px-6 py-3 text-base shadow-lg shadow-gold-500/20"><Briefcase className="size-5" />Find Jobs Abroad<ArrowRight className="size-4 transition group-hover:translate-x-1" /></Link>
              <Link to="/study-abroad" className="btn bg-white/10 px-6 py-3 text-base text-white ring-1 ring-white/25 hover:bg-white/20"><GraduationCap className="size-5" />Study Abroad</Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-brand-200">
              {['Verified employers', 'Free account', 'Track applications online'].map((t) => (
                <span key={t} className="flex items-center gap-2"><BadgeCheck className="size-5 text-gold-400" />{t}</span>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative mx-auto aspect-[4/5] max-w-md">
              <div className="absolute inset-0 rotate-3 rounded-[2rem] bg-gold-400/30" />
              <img src="/community/student-outreach.webp" alt="Students celebrating together at a community event"
                className="relative size-full rounded-[2rem] object-cover shadow-2xl ring-4 ring-white/10" />
              <img src="/community/classroom-session.webp" alt=""
                className="motion-float absolute -bottom-10 -left-14 w-48 rounded-2xl border-4 border-white object-cover shadow-2xl" />
              <HeroChip icon={Briefcase} tone="bg-brand-100 text-brand-700" label="Open jobs abroad"
                value={<CountUp value={stats?.open_jobs} />} className="-left-10 top-10" />
              <HeroChip icon={GraduationCap} tone="bg-sky-100 text-sky-700" label="Study programmes"
                value={<CountUp value={stats?.open_programs} />} className="-right-8 top-1/2" />
              <HeroChip icon={Globe2} tone="bg-amber-100 text-amber-700" label="Destination countries"
                value={<CountUp value={stats?.countries} />} className="-bottom-6 right-6" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="relative bg-brand-800">
        <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 py-14 sm:grid-cols-3 lg:grid-cols-5">
          {statItems.map(({ value, label }, i) => (
            <div key={label} className={`text-center ${i === 4 ? 'col-span-2 sm:col-span-1' : ''}`}>
              <p className="text-4xl font-extrabold text-white sm:text-5xl"><CountUp value={value} /></p>
              <p className="mt-2 text-sm font-medium text-brand-200">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About snippet */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionIntro center={false} eyebrow="Who we are" title="Building new futures through opportunity and community" />
            <p className="mt-5 leading-relaxed text-slate-600">
              “Maendeleo Mapya” means <em>new development</em>. We believe that working or studying abroad, done safely and fairly,
              can change the lives of individuals, families and communities. We vet partner employers and institutions, explain every
              cost upfront, and walk with our clients from the first application to life in their new country.
            </p>
            <Link to="/about" className="btn-outline group mt-8">Learn more about us <ArrowRight className="size-4 transition group-hover:translate-x-1" /></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              [ShieldCheck, 'Our mission', 'To give job seekers and students fair, transparent access to opportunities abroad.'],
              [Globe2, 'Our vision', 'A generation empowered by global work and learning experience, contributing back home.'],
              [Handshake, 'Integrity', 'No hidden fees, no false promises. Every opportunity is verified.'],
              [BadgeCheck, 'Client care', 'Real people who follow up before, during and after your journey.'],
            ].map(([Icon, title, text]) => (
              <div key={title} className="card group p-6">
                <span className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white"><Icon className="size-6" /></span>
                <h3 className="mt-4 font-bold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community programmes */}
      <section className="section bg-slate-50">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionIntro center={false} eyebrow="Our programmes" title="Grassroots work that changes lives"
              text="Beyond placements, we run community programmes focused on learning, opportunity and community-led change." />
            <Link to="/programmes" className="btn-outline group shrink-0">All programmes <ArrowRight className="size-4 transition group-hover:translate-x-1" /></Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMMES.map(({ id, icon: Icon, title, text, image }) => (
              <Link key={id} to={`/programmes#${id}`} className="card group relative overflow-hidden">
                <div className="relative h-44 overflow-hidden">
                  <img src={image} alt="" loading="lazy" decoding="async" className="size-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-950/70 to-transparent" />
                  <span className="absolute bottom-4 left-4 grid size-11 place-items-center rounded-xl bg-gold-400 text-brand-950 shadow-lg"><Icon className="size-5" /></span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold transition group-hover:text-brand-700">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">Learn more <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container-x">
          <SectionIntro eyebrow="What we do" title="Support at every step of your journey" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card group relative overflow-hidden p-7">
                <div className="absolute -right-10 -top-10 size-32 rounded-full bg-brand-50 transition duration-500 group-hover:scale-150" />
                <span className="relative grid size-12 place-items-center rounded-xl bg-brand-700 text-white shadow-lg shadow-brand-700/25"><Icon className="size-6" /></span>
                <h3 className="relative mt-5 text-lg font-bold">{title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/services" className="btn-outline group">Explore our services <ArrowRight className="size-4 transition group-hover:translate-x-1" /></Link>
          </div>
        </div>
      </section>

      {/* Opportunities */}
      {tabs.length > 0 && (
        <section className="section bg-slate-50">
          <div className="container-x">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionIntro center={false} eyebrow="Latest opportunities" title="Find your next step abroad" />
              <div className="inline-flex shrink-0 rounded-xl bg-white p-1 shadow-sm ring-1 ring-slate-200" role="tablist">
                {tabs.map(({ key, label, icon: Icon }) => (
                  <button key={key} role="tab" aria-selected={activeTab === key} onClick={() => setTab(key)}
                    className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${activeTab === key ? 'bg-brand-700 text-white shadow' : 'text-slate-600 hover:text-brand-700'}`}>
                    <Icon className="size-4" />{label}
                  </button>
                ))}
              </div>
            </div>
            <div key={activeTab} className="fade-swap mt-10 grid w-full gap-6 md:grid-cols-2 lg:grid-cols-3" role="tabpanel">
              {activeTab === 'job'
                ? jobs.map((j) => <JobCard key={j.id} job={j} />)
                : programs.map((p) => <ProgramCard key={p.id} program={p} />)}
            </div>
            <div className="mt-10 text-center">
              <Link to={activeTab === 'job' ? '/jobs' : '/study-abroad'} className="btn-primary group px-6 py-3">
                {activeTab === 'job' ? 'View all jobs abroad' : 'View all study programmes'}<ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* How it works */}
      <section className="section">
        <div className="container-x">
          <SectionIntro eyebrow="How it works" title="Apply online in four simple steps" />
          <div className="relative mt-14">
          <div className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-0.5 bg-gradient-to-r from-brand-200 via-gold-400 to-brand-200 lg:block" aria-hidden="true" />
          <ol className="relative grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="group relative text-center">
                <span className="relative mx-auto grid size-16 place-items-center rounded-2xl bg-brand-700 text-white shadow-lg shadow-brand-700/30 ring-8 ring-white transition duration-300 group-hover:-translate-y-1 group-hover:rotate-3">
                  <Icon className="size-7" />
                  <span className="absolute -right-2 -top-2 grid size-7 place-items-center rounded-full bg-gold-400 text-xs font-extrabold text-brand-950">{i + 1}</span>
                </span>
                <h3 className="mt-5 font-bold">{title}</h3>
                <p className="mx-auto mt-1.5 max-w-60 text-sm text-slate-600">{text}</p>
              </li>
            ))}
          </ol>
          </div>
          <div className="mt-12 text-center">
            <Link to="/register" className="btn-gold px-6 py-3 text-base"><Sparkles className="size-5" />Get started free</Link>
          </div>
        </div>
      </section>

      {/* Community gallery */}
      <section id="community-gallery" className="section scroll-mt-28 bg-brand-950">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-gold-400">Rooted in community</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Our community in pictures</h2>
            <p className="mt-4 leading-relaxed text-brand-200">People, learning and outreach are at the heart of grassroots change.</p>
          </div>
          <div className="mt-12 grid auto-rows-[200px] gap-4 sm:grid-cols-2 lg:auto-rows-[220px] lg:grid-cols-4">
            {COMMUNITY_PHOTOS.map((p, i) => (
              <button key={p.src} type="button" onClick={() => setPhoto(i)}
                className={`group relative overflow-hidden rounded-2xl text-left ring-1 ring-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 ${
                  i === 0 ? 'sm:col-span-2 sm:row-span-2' : i === 3 ? 'lg:col-span-2' : ''}`}
                aria-label={`View photo: ${p.caption}`}>
                <img src={p.src} alt={p.alt} loading="lazy" decoding="async" className="size-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/10 to-transparent opacity-80 transition group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <span className="text-sm font-semibold text-white">{p.caption}</span>
                  <span className="grid size-9 shrink-0 translate-y-2 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition group-hover:translate-y-0 group-hover:opacity-100"><Expand className="size-4" /></span>
                </div>
              </button>
            ))}
          </div>
        </div>
        <Lightbox photos={COMMUNITY_PHOTOS} index={photo} onClose={() => setPhoto(null)} onIndex={setPhoto} />
      </section>

      {/* Testimonials */}
      <section className="section bg-slate-50">
        <div className="container-x">
          <SectionIntro eyebrow="Success stories" title="What our clients say" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="card relative flex flex-col p-7">
                <Quote className="absolute right-6 top-6 size-10 text-brand-100" />
                <blockquote className="flex-1 pr-10 leading-relaxed text-slate-600">“{t.text}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <span className="grid size-11 place-items-center rounded-full bg-brand-700 font-bold text-white">{t.name[0]}</span>
                  <span>
                    <span className="block font-bold text-slate-900">{t.name}</span>
                    <span className="block text-sm text-slate-500">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-x">
          <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 px-6 py-16 text-center shadow-2xl shadow-brand-900/30 sm:px-16">
            <div className="bg-dots absolute inset-0 -z-10" />
            <div className="motion-float absolute -right-20 -top-20 -z-10 size-72 rounded-full bg-gold-500/25 blur-3xl" />
            <div className="motion-float motion-float-delayed absolute -bottom-24 -left-16 -z-10 size-72 rounded-full bg-brand-400/30 blur-3xl" />
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Ready to take the next step?</h2>
            <p className="mx-auto mt-4 max-w-xl text-brand-100">Create your free account to apply for jobs abroad and further education, or reach out to partner with us on our community programmes.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/register" className="btn-gold px-6 py-3 text-base">Create free account</Link>
              <Link to="/contact?subject=Partnership%20enquiry" className="btn bg-white/10 px-6 py-3 text-base text-white ring-1 ring-white/25 hover:bg-white/20">Partner with us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
