import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Target, Eye, HeartHandshake, ShieldCheck, Scale, Users, Sparkles, Briefcase, GraduationCap, Globe2, Trophy, ArrowRight, MapPin,
} from 'lucide-react'
import PageHero from '../../components/PageHero'
import { CountUp } from '../../components/ui'
import api from '../../lib/api'
import { ORG } from '../../lib/format'
import { ABOUT, AREAS_OF_OPERATION, PROGRAMMES } from '../../lib/content'

const values = [
  { icon: ShieldCheck, title: 'Integrity', text: 'We are honest about costs, timelines and conditions. No hidden fees, no false promises.' },
  { icon: Scale, title: 'Fairness', text: 'Every applicant is assessed on merit. We work only with employers who respect workers’ rights.' },
  { icon: HeartHandshake, title: 'Care', text: 'We treat every client like family, before departure, on arrival and throughout their stay.' },
  { icon: Users, title: 'Community', text: 'We aim for skills, savings and experience to flow back and develop our communities.' },
  { icon: Sparkles, title: 'Excellence', text: 'We prepare our clients well so they succeed and represent our country with pride.' },
]

export default function About() {
  const [stats, setStats] = useState(null)
  useEffect(() => { api.get('/stats').then((r) => setStats(r.data)).catch(() => {}) }, [])

  const impact = [
    { icon: Users, value: stats?.clients, label: 'Registered applicants' },
    { icon: Trophy, value: stats?.placements, label: 'Successful placements' },
    { icon: Briefcase, value: stats?.open_jobs, label: 'Open jobs abroad' },
    { icon: GraduationCap, value: stats?.open_programs, label: 'Study programmes' },
    { icon: Globe2, value: stats?.countries, label: 'Destination countries' },
    { icon: HeartHandshake, value: PROGRAMMES.length, label: 'Community programme areas' },
  ]

  return (
    <>
      <PageHero title="About Us" image="/community/community-gathering.webp"
        subtitle={`Get to know ${ORG.name}: who we are, what we stand for and how we work.`} />

      {/* Story */}
      <section id="organization" className="section scroll-mt-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow">The organization</p>
            <h2 className="section-title">{ORG.name}</h2>
            <div className="mt-6 space-y-4 leading-relaxed text-slate-600">
              <p>{ABOUT.registration}</p>
              <p>{ABOUT.work}</p>
              <p>
                We also connect clients with licensed employers in the Middle East, Europe, North America and Australia, and
                with universities and colleges offering certificate, diploma, degree and postgraduate programmes. Our online
                platform lets clients create a profile, upload their documents once and apply to many opportunities, then
                follow each application’s progress in real time.
              </p>
              <p>
                Alongside this, our grassroots programmes support girls and women, education, talent, climate action, youth and
                volunteerism, so that development reaches the whole community.
              </p>
            </div>
            <div className="mt-8 rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200">
              <p className="flex items-center gap-2 text-sm font-bold text-slate-900"><MapPin className="size-4 text-brand-700" />Our areas of operation</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {AREAS_OF_OPERATION.map((a) => (
                  <li key={a} className="rounded-full bg-white px-3 py-1 text-sm font-medium text-brand-700 ring-1 ring-brand-100">{a}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img src="/community/community-meal.webp" alt="A volunteer sharing a meal with children" loading="lazy" className="aspect-[3/4] w-full rounded-2xl object-cover shadow-lg" />
              <div className="space-y-4 pt-10">
                <img src="/community/school-visit.webp" alt="A volunteer with children during a school visit" loading="lazy" className="aspect-square w-full rounded-2xl object-cover shadow-lg" />
                <div className="rounded-2xl bg-brand-700 p-5 text-white shadow-lg">
                  <p className="text-3xl font-extrabold"><CountUp value={stats?.clients} /></p>
                  <p className="mt-1 text-sm text-brand-100">people registered with us</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 -z-10 size-40 rounded-3xl bg-gold-400/30" />
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="bg-slate-50 py-16">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[
            [Target, 'Our mission', 'To provide fair, transparent and well-supported access to employment and further education opportunities abroad, and to strengthen communities at home.'],
            [Eye, 'Our vision', 'A generation empowered by global work and learning experience, driving new development at home.'],
          ].map(([Icon, title, text]) => (
            <div key={title} className="card group relative overflow-hidden p-8">
              <div className="absolute -right-12 -top-12 size-40 rounded-full bg-brand-50 transition duration-500 group-hover:scale-125" />
              <span className="relative grid size-14 place-items-center rounded-2xl bg-brand-700 text-white shadow-lg shadow-brand-700/25"><Icon className="size-7" /></span>
              <h3 className="relative mt-5 text-xl font-bold">{title}</h3>
              <p className="relative mt-2 leading-relaxed text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Impact */}
      <section id="impact" className="relative isolate scroll-mt-28 overflow-hidden bg-brand-900 py-20">
        <div className="bg-dots absolute inset-0 -z-10" />
        <div className="motion-float absolute -left-32 top-0 -z-10 size-96 rounded-full bg-brand-500/30 blur-3xl" />
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-gold-400">Our impact</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">The difference we are making</h2>
            <p className="mt-4 leading-relaxed text-brand-200">{ABOUT.impact}</p>
            <p className="mt-3 text-sm text-brand-300">Live figures from our platform, updated as new people join and new opportunities open.</p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {impact.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-5 rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur transition hover:bg-white/10">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gold-400 text-brand-950"><Icon className="size-7" /></span>
                <div>
                  <p className="text-3xl font-extrabold text-white"><CountUp value={value} /></p>
                  <p className="text-sm text-brand-200">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">What guides us</p>
            <h2 className="section-title">Our core values</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card group p-6 text-center">
                <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition duration-300 group-hover:rotate-6 group-hover:bg-brand-700 group-hover:text-white"><Icon className="size-7" /></span>
                <h3 className="mt-4 font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="scroll-mt-28 pb-20">
        <div className="container-x">
          <div className="relative isolate grid items-center gap-10 overflow-hidden rounded-3xl bg-slate-50 p-8 ring-1 ring-slate-200 sm:p-12 lg:grid-cols-5">
            <img src="/community/youth-sports.webp" alt="Young footballers supported by the initiative" loading="lazy" className="aspect-square w-full rounded-2xl object-cover shadow-lg lg:col-span-2" />
            <div className="lg:col-span-3">
              <p className="eyebrow">The people behind the work</p>
              <h2 className="section-title">Maendeleo Mapya Team</h2>
              <p className="mt-4 leading-relaxed text-slate-600">{ABOUT.team}</p>
              <p className="mt-3 leading-relaxed text-slate-600">
                We are always glad to hear from volunteers, partners and anyone who shares our vision.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact?subject=Team%20enquiry" className="btn-primary group">Contact the team <ArrowRight className="size-4 transition group-hover:translate-x-1" /></Link>
                <Link to="/register" className="btn-outline">Start your journey with us</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
