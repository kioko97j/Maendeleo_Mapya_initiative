import { Link } from 'react-router-dom'
import { ArrowRight, HandHeart, Handshake } from 'lucide-react'
import PageHero from '../../components/PageHero'
import { PROGRAMMES } from '../../lib/content'

export default function Programmes() {
  return (
    <>
      <PageHero title="Our Programmes" image="/community/student-outreach.webp"
        subtitle="Explore the community programme areas that guide our grassroots work." />

      <section className="section">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Stronger communities</p>
            <h2 className="section-title">Areas we care about</h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Our programmes focus on learning, opportunity and community-led change. Jump to an area below, or contact us to get involved.
            </p>
          </div>

          <nav className="mt-10 flex flex-wrap justify-center gap-2" aria-label="Programme areas">
            {PROGRAMMES.map(({ id, icon: Icon, title }) => (
              <a key={id} href={`#${id}`}
                className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700 ring-1 ring-brand-100 transition hover:bg-brand-700 hover:text-white">
                <Icon className="size-4" />{title}
              </a>
            ))}
          </nav>

          <div className="mt-16 space-y-20">
            {PROGRAMMES.map(({ id, icon: Icon, title, text, image }, i) => (
              <article id={id} key={id} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2">
                <div className={`group relative ${i % 2 ? 'lg:order-2' : ''}`}>
                  <div className={`absolute -inset-3 -z-10 rounded-3xl bg-gold-400/25 ${i % 2 ? '-rotate-2' : 'rotate-2'}`} />
                  <img src={image} alt="" loading="lazy" decoding="async"
                    className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl transition duration-500 group-hover:scale-[1.02]" />
                  <span className="absolute -bottom-5 left-6 rounded-full bg-brand-700 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
                    Programme {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div>
                  <span className="grid size-14 place-items-center rounded-2xl bg-brand-700 text-white shadow-lg shadow-brand-700/25"><Icon className="size-7" /></span>
                  <h3 className="mt-5 text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-slate-600">{text}</p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link to={`/contact?subject=${encodeURIComponent(`Get involved: ${title}`)}`} className="btn-primary group">
                      <HandHeart className="size-4" />Get involved<ArrowRight className="size-4 transition group-hover:translate-x-1" />
                    </Link>
                    <Link to={`/contact?subject=${encodeURIComponent(`Partnership: ${title}`)}`} className="btn-outline">
                      <Handshake className="size-4" />Partner with us
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
