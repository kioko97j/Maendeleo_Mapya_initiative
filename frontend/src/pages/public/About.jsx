import { Link } from 'react-router-dom'
import { Target, Eye, HeartHandshake, ShieldCheck, Scale, Users, Sparkles } from 'lucide-react'
import PageHero from '../../components/PageHero'
import { ORG } from '../../lib/format'

const values = [
  { icon: ShieldCheck, title: 'Integrity', text: 'We are honest about costs, timelines and conditions. No hidden fees, no false promises.' },
  { icon: Scale, title: 'Fairness', text: 'Every applicant is assessed on merit. We work only with employers who respect workers’ rights.' },
  { icon: HeartHandshake, title: 'Care', text: 'We treat every client like family, before departure, on arrival and throughout their stay.' },
  { icon: Users, title: 'Community', text: 'We aim for skills, savings and experience to flow back and develop our communities.' },
  { icon: Sparkles, title: 'Excellence', text: 'We prepare our clients well so they succeed and represent our country with pride.' },
]

export default function About() {
  return (
    <>
      <PageHero title="About Us" subtitle={`Get to know ${ORG.name}: who we are, what we stand for and how we work.`} />
      <section id="organization" className="section scroll-mt-32">
        <div className="container-x grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <p className="eyebrow">Our story</p>
            <h2 className="section-title">A new beginning for every client</h2>
            <div className="mt-6 space-y-4 leading-relaxed text-slate-600">
              <p>
                {ORG.name} was founded to give job seekers and students a trustworthy path to opportunities abroad.
                Too many people lose money and hope to unregulated agents. We set out to do things differently, with
                transparency, verified partners and genuine after-care.
              </p>
              <p>
                Today we connect clients with licensed employers in the Middle East, Europe, North America and Australia, and
                with universities and colleges offering certificate, diploma, degree and postgraduate programmes. Our online
                platform lets clients create a profile, upload their documents once and apply to many opportunities, then
                follow each application’s progress in real time.
              </p>
              <p className="rounded-xl border-l-4 border-gold-500 bg-amber-50 p-4 text-sm text-slate-700">
                <strong>Placeholder text:</strong> replace this section with the organisation’s actual history, registration details and licence numbers.
              </p>
            </div>
          </div>
          <div id="impact" className="scroll-mt-32 space-y-6 lg:col-span-2">
            <div className="card p-7">
              <Target className="size-9 text-brand-600" />
              <h3 className="mt-4 text-xl font-bold">Our mission</h3>
              <p className="mt-2 leading-relaxed text-slate-600">To provide fair, transparent and well-supported access to employment and further education opportunities abroad.</p>
            </div>
            <div className="card p-7">
              <Eye className="size-9 text-brand-600" />
              <h3 className="mt-4 text-xl font-bold">Our vision</h3>
              <p className="mt-2 leading-relaxed text-slate-600">A generation empowered by global work and learning experience, driving new development at home.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="team" className="scroll-mt-32 border-t border-slate-100 py-14">
        <div className="container-x mx-auto max-w-3xl text-center">
          <p className="eyebrow">The people behind the work</p>
          <h2 className="section-title">Maendeleo Mapya Team</h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            Our team works alongside communities to support learning, opportunity and positive change. For information about our team or ways to collaborate, please get in touch.
          </p>
          <Link to="/contact?subject=Team%20enquiry" className="btn-outline mt-6">Contact the team</Link>
        </div>
      </section>
      <section className="section bg-slate-50">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">What guides us</p>
            <h2 className="section-title">Our core values</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card p-6 text-center">
                <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-700"><Icon className="size-7" /></span>
                <h3 className="mt-4 font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link to="/register" className="btn-primary px-6 py-3">Start your journey with us</Link>
          </div>
        </div>
      </section>
    </>
  )
}
