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
      <PageHero title="Our Services" subtitle="End-to-end support for working and studying abroad, from your first application to settling in." />
      <section className="section">
        <div className="container-x grid gap-8 md:grid-cols-2">
          {services.map(({ icon: Icon, title, text, points }) => (
            <div key={title} className="card p-8">
              <span className="grid size-14 place-items-center rounded-2xl bg-brand-700 text-white"><Icon className="size-7" /></span>
              <h2 className="mt-5 text-xl font-bold">{title}</h2>
              <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
              <ul className="mt-5 space-y-2.5">
                {points.map((p) => <li key={p} className="flex gap-2.5 text-sm text-slate-600"><CheckCircle2 className="size-5 shrink-0 text-brand-600" />{p}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="container-x mt-14 flex flex-wrap justify-center gap-3">
          <Link to="/jobs" className="btn-primary px-6 py-3">Browse jobs abroad</Link>
          <Link to="/study-abroad" className="btn-outline px-6 py-3">Browse study programmes</Link>
        </div>
      </section>
    </>
  )
}
