import { Link } from 'react-router-dom'
import { Briefcase, GraduationCap, FileCheck2, Plane, Languages, Handshake, CheckCircle2 } from 'lucide-react'
import PageHero from '../../components/PageHero'

const services = [
  {
    icon: Briefcase, title: 'Overseas Job Placement',
    text: 'We source vacancies from licensed employers and recruitment partners abroad, screen candidates, arrange interviews and guide successful applicants through contracts.',
    points: ['Healthcare, hospitality, construction, driving, security, domestic and skilled trades', 'Contracts reviewed for fair terms before you sign', 'Interview preparation and coaching'],
  },
  {
    icon: GraduationCap, title: 'Further Education Abroad',
    text: 'Choose the right course and institution, prepare a strong application, and find scholarships and funding.',
    points: ['Certificate, diploma, undergraduate and postgraduate programmes', 'Personal statement and document review', 'Scholarship and funding guidance'],
  },
  {
    icon: FileCheck2, title: 'Documentation & Visa Processing',
    text: 'We help you prepare and process every document you need, correctly and on time.',
    points: ['Passport, police clearance and certificate attestation', 'Medical examination guidance', 'Work permit and student visa applications'],
  },
  {
    icon: Plane, title: 'Pre-departure Orientation',
    text: 'Compulsory orientation so that you travel informed, prepared and confident.',
    points: ['Culture, laws and workplace expectations', 'Your rights and who to contact for help', 'Financial literacy and saving plans'],
  },
  {
    icon: Languages, title: 'Language & Skills Training',
    text: 'Stand out with language certificates and up-to-date skills that employers and institutions want.',
    points: ['German, Arabic and French classes', 'IELTS / TOEFL preparation', 'Short skills-upgrading courses'],
  },
  {
    icon: Handshake, title: 'After-arrival Follow-up',
    text: 'Our relationship continues after you travel. We check in and step in if you need support.',
    points: ['Regular welfare check-ins', 'Liaison with employers and institutions', 'Support with contract renewals and returns'],
  },
]

export default function Services() {
  return (
    <>
      <PageHero title="Our Services" image="/community/classroom-session.webp" subtitle="End-to-end support for working and studying abroad, from your first application to settling in." />
      <section className="section">
        <div className="container-x grid gap-8 md:grid-cols-2">
          {services.map(({ icon: Icon, title, text, points }) => (
            <div key={title} className="card group relative overflow-hidden p-8">
              <div className="absolute -right-14 -top-14 size-44 rounded-full bg-brand-50 transition duration-500 group-hover:scale-125" />
              <span className="relative grid size-14 place-items-center rounded-2xl bg-brand-700 text-white shadow-lg shadow-brand-700/25 transition duration-300 group-hover:rotate-6"><Icon className="size-7" /></span>
              <h2 className="relative mt-5 text-xl font-bold">{title}</h2>
              <p className="relative mt-2 leading-relaxed text-slate-600">{text}</p>
              <ul className="relative mt-5 space-y-2.5">
                {points.map((p) => <li key={p} className="flex gap-2.5 text-sm text-slate-600"><CheckCircle2 className="size-5 shrink-0 text-brand-600" />{p}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="container-x mt-16">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-brand-700 to-brand-900 p-8 text-center shadow-xl sm:p-10 lg:flex-row lg:text-left">
            <div>
              <h2 className="text-2xl font-extrabold text-white">Ready to find your opportunity?</h2>
              <p className="mt-2 text-brand-100">Browse verified openings and apply online in minutes.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/jobs" className="btn-gold px-6 py-3">Browse jobs abroad</Link>
              <Link to="/study-abroad" className="btn bg-white/10 px-6 py-3 text-white ring-1 ring-white/25 hover:bg-white/20">Browse study programmes</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
