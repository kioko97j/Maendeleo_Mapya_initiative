import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, HeartHandshake, Leaf, Lightbulb, Users } from 'lucide-react'
import PageHero from '../../components/PageHero'

const programmes = [
  {
    id: 'girl-child-and-women',
    icon: HeartHandshake,
    title: 'Girl Child and Women Empowerment',
    text: 'Supporting girls and women with opportunities to learn, build confidence and take part in community life.',
  },
  {
    id: 'education-for-all',
    icon: BookOpen,
    title: 'Promoting Education for All',
    text: 'Encouraging access to learning and helping young people stay engaged in education.',
  },
  {
    id: 'talent-development',
    icon: Lightbulb,
    title: 'Talent Development',
    text: 'Creating space for people to discover their strengths and grow their skills and talents.',
  },
  {
    id: 'climate-change',
    icon: Leaf,
    title: 'Climate Change',
    text: 'Building awareness and encouraging practical care for the environment in local communities.',
  },
  {
    id: 'youth-empowerment',
    icon: Users,
    title: 'Youth Empowerment',
    text: 'Helping young people develop skills, confidence and a voice in shaping their futures.',
  },
  {
    id: 'volunteerism',
    icon: Users,
    title: 'Volunteerism',
    text: 'Bringing people together to share their time, experience and skills in support of community initiatives.',
  },
]

export default function Programmes() {
  return (
    <>
      <PageHero title="Our Programmes" subtitle="Explore the community programme areas that guide our grassroots work." />
      <section className="section">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Stronger communities</p>
            <h2 className="section-title">Areas we care about</h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Our programmes focus on learning, opportunity and community-led change. Contact us to learn more or get involved.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programmes.map(({ id, icon: Icon, title, text }) => (
              <article id={id} key={id} className="scroll-mt-32 card p-7">
                <span className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 min-h-14 text-sm leading-relaxed text-slate-600">{text}</p>
                <Link
                  to={`/contact?subject=${encodeURIComponent(`Enquiry: ${title}`)}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900"
                >
                  Get involved <ArrowRight className="size-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
