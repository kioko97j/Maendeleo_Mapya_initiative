import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Briefcase, GraduationCap, ShieldCheck, Plane, FileCheck2, UserPlus, Send, Globe2,
  Handshake, Quote, BadgeCheck, Languages,
} from 'lucide-react'
import api from '../../lib/api'
import { JobCard, ProgramCard } from '../../components/opportunities'
import { ORG } from '../../lib/format'

const communityPhotos = [
  { src: '/community/community-meal.png', alt: 'Children sharing a meal with a community volunteer', caption: 'Sharing a meal together' },
  { src: '/community/student-outreach.png', alt: 'Students celebrating together at an outdoor community event', caption: 'Celebrating young learners' },
  { src: '/community/classroom-session.png', alt: 'Young people gathered for a classroom learning session', caption: 'Learning together' },
  { src: '/community/community-gathering.png', alt: 'Community members gathered outdoors', caption: 'Community in conversation' },
  { src: '/community/youth-sports.png', alt: 'Young footballers standing together in their team uniforms', caption: 'Growing through sport' },
  { src: '/community/school-visit.png', alt: 'Children and a volunteer during a school visit', caption: 'Supporting students' },
]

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

const testimonials = [
  { name: 'Grace W.', role: 'Caregiver, United Kingdom', text: 'The team explained every step and never asked me for hidden fees. I now work in a care home in Manchester and send money home every month.' },
  { name: 'Brian O.', role: 'Driver, Qatar', text: 'From the medical to the visa, they followed up on everything. The orientation prepared me well for life in Doha.' },
  { name: 'Faith N.', role: "Master's student, Germany", text: 'I didn’t know where to start with studying abroad. They helped me choose a programme, apply, and get my student visa.' },
]

function Stat({ value, label }) {
  return (
    <div className="text-center">
      <p className="text-4xl font-extrabold text-white">{value ?? '—'}</p>
      <p className="mt-1 text-sm font-medium text-brand-200">{label}</p>
    </div>
  )
}

export default function Home() {
  const [stats, setStats] = useState(null)
  const [jobs, setJobs] = useState([])
  const [programs, setPrograms] = useState([])

  useEffect(() => {
    api.get('/stats').then((r) => setStats(r.data)).catch(() => {})
    api.get('/jobs', { params: { per_page: 3, featured: 1 } }).then((r) => setJobs(r.data.data)).catch(() => {})
    api.get('/programs', { params: { per_page: 3, featured: 1 } }).then((r) => setPrograms(r.data.data)).catch(() => {})
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="home-hero-motion relative overflow-hidden bg-brand-900">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '28px 28px' }} />
        <div className="motion-float absolute -right-40 -top-40 size-[34rem] rounded-full bg-brand-600/40 blur-3xl" />
        <div className="motion-float motion-float-delayed absolute -bottom-40 -left-40 size-[28rem] rounded-full bg-gold-500/20 blur-3xl" />
        <div className="container-x relative grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-brand-100 ring-1 ring-white/15">
              <ShieldCheck className="size-4 text-gold-400" /> Honest, transparent recruitment
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Your new beginning <span className="text-gold-400">starts here.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-100">
              {ORG.name} connects job seekers and students with genuine jobs abroad and further education opportunities, and supports you from application to arrival.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/jobs" className="btn-gold px-6 py-3 text-base"><Briefcase className="size-5" />Find Jobs Abroad</Link>
              <Link to="/study-abroad" className="btn px-6 py-3 text-base bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/20"><GraduationCap className="size-5" />Study Abroad</Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-brand-200">
              <span className="flex items-center gap-2"><BadgeCheck className="size-5 text-gold-400" />Verified employers</span>
              <span className="flex items-center gap-2"><BadgeCheck className="size-5 text-gold-400" />Free account</span>
              <span className="flex items-center gap-2"><BadgeCheck className="size-5 text-gold-400" />Track applications online</span>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -left-6 top-10 rotate-[-4deg] rounded-2xl bg-white/95 p-5 shadow-2xl">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-brand-100 text-brand-700"><Briefcase className="size-5" /></span>
                  <div><p className="text-sm font-bold text-slate-900">{jobs[0]?.title || 'Registered Nurse'}</p><p className="text-xs text-slate-500">{jobs[0]?.country || 'Saudi Arabia'}</p></div>
                </div>
              </div>
              <div className="rounded-3xl bg-white p-8 shadow-2xl ring-1 ring-black/5">
                <img src="/maendeleo-mapya-logo.png" alt={ORG.name} className="mx-auto w-36" />
                <p className="mt-5 text-2xl font-extrabold text-slate-900">Work. Study. Grow.</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">Apply for opportunities across {stats?.countries || 'many'} countries and follow every step from your personal dashboard.</p>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-brand-50 p-4"><p className="text-2xl font-extrabold text-brand-700">{stats?.open_jobs ?? '—'}</p><p className="text-xs font-medium text-slate-600">Open jobs</p></div>
                  <div className="rounded-xl bg-amber-50 p-4"><p className="text-2xl font-extrabold text-gold-600">{stats?.open_programs ?? '—'}</p><p className="text-xs font-medium text-slate-600">Study programmes</p></div>
                </div>
                <Link to="/register" className="btn-primary mt-6 w-full">Create free account <ArrowRight className="size-4" /></Link>
              </div>
              <div className="absolute -bottom-6 -right-6 rotate-[4deg] rounded-2xl bg-white/95 p-5 shadow-2xl">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-sky-100 text-sky-700"><GraduationCap className="size-5" /></span>
                  <div><p className="text-sm font-bold text-slate-900">{programs[0]?.title || 'MSc Public Health'}</p><p className="text-xs text-slate-500">{programs[0]?.country || 'United Kingdom'}</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About snippet */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Who we are</p>
            <h2 className="section-title">Building new futures through safe migration and education</h2>
            <p className="mt-5 leading-relaxed text-slate-600">
              “Maendeleo Mapya” means <em>new development</em>. We believe that working or studying abroad, done safely and fairly,
              can change the lives of individuals, families and communities. We vet partner employers and institutions, explain every
              cost upfront, and walk with our clients from the first application to life in their new country.
            </p>
            <Link to="/about" className="btn-outline mt-8">Learn more about us <ArrowRight className="size-4" /></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              [ShieldCheck, 'Our mission', 'To give job seekers and students fair, transparent access to opportunities abroad.'],
              [Globe2, 'Our vision', 'A generation empowered by global work and learning experience, contributing back home.'],
              [Handshake, 'Integrity', 'No hidden fees, no false promises. Every opportunity is verified.'],
              [BadgeCheck, 'Client care', 'Real people who follow up before, during and after your journey.'],
            ].map(([Icon, title, text]) => (
              <div key={title} className="card p-6">
                <Icon className="size-8 text-brand-600" />
                <h3 className="mt-4 font-bold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="bg-brand-800">
        <div className="container-x grid grid-cols-2 gap-8 py-14 md:grid-cols-4">
          <Stat value={stats?.open_jobs} label="Open jobs abroad" />
          <Stat value={stats?.open_programs} label="Study programmes" />
          <Stat value={stats?.countries} label="Destination countries" />
          <Stat value={stats?.clients} label="Registered applicants" />
        </div>
      </section>

      {/* Community gallery */}
      <section id="community-gallery" className="section scroll-mt-32">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Rooted in community</p>
            <h2 className="section-title">Our community in pictures</h2>
            <p className="mt-4 leading-relaxed text-slate-600">People, learning and outreach are at the heart of grassroots change.</p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {communityPhotos.map((photo) => (
              <figure key={photo.src} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-900/5">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="px-4 py-3 text-sm font-semibold text-slate-700">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section bg-slate-50">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">What we do</p>
            <h2 className="section-title">Support at every step of your journey</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card p-7 transition hover:shadow-md">
                <span className="grid size-12 place-items-center rounded-xl bg-brand-700 text-white"><Icon className="size-6" /></span>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured jobs */}
      {jobs.length > 0 && (
        <section className="section">
          <div className="container-x">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div><p className="eyebrow">Latest vacancies</p><h2 className="section-title">Featured jobs abroad</h2></div>
              <Link to="/jobs" className="btn-outline">View all jobs <ArrowRight className="size-4" /></Link>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{jobs.map((j) => <JobCard key={j.id} job={j} />)}</div>
          </div>
        </section>
      )}

      {/* Featured programmes */}
      {programs.length > 0 && (
        <section className="section bg-slate-50">
          <div className="container-x">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div><p className="eyebrow">Further education</p><h2 className="section-title">Study abroad opportunities</h2></div>
              <Link to="/study-abroad" className="btn-outline">View all programmes <ArrowRight className="size-4" /></Link>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{programs.map((p) => <ProgramCard key={p.id} program={p} />)}</div>
          </div>
        </section>
      )}

      {/* How it works */}
      <section className="section">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">How it works</p>
            <h2 className="section-title">Apply online in four simple steps</h2>
          </div>
          <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="relative text-center">
                <span className="relative mx-auto grid size-16 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-8 ring-white">
                  <Icon className="size-7" />
                  <span className="absolute -right-2 -top-2 grid size-7 place-items-center rounded-full bg-gold-500 text-xs font-extrabold text-brand-950">{i + 1}</span>
                </span>
                <h3 className="mt-5 font-bold">{title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-slate-50">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Success stories</p>
            <h2 className="section-title">What our clients say</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="card flex flex-col p-7">
                <Quote className="size-8 text-gold-500" />
                <blockquote className="mt-4 flex-1 leading-relaxed text-slate-600">“{t.text}”</blockquote>
                <figcaption className="mt-6 border-t border-slate-100 pt-4">
                  <p className="font-bold text-slate-900">{t.name}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl bg-brand-800 px-6 py-14 text-center sm:px-16">
            <div className="absolute -right-20 -top-20 size-72 rounded-full bg-gold-500/20 blur-3xl" />
            <h2 className="relative text-3xl font-extrabold text-white sm:text-4xl">Ready to take the next step?</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-brand-100">Create your free account today to apply for jobs abroad and further education opportunities, and track every application in one place.</p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/register" className="btn-gold px-6 py-3 text-base">Create free account</Link>
              <Link to="/contact" className="btn px-6 py-3 text-base bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/20">Talk to us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
