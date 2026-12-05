import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function PageHero({ title, subtitle, image, children }) {
  return (
    <section className="page-hero-motion relative isolate overflow-hidden bg-brand-900">
      {image && (
        <>
          <img src={image} alt="" className="absolute inset-0 -z-10 size-full object-cover opacity-30" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950 via-brand-900/90 to-brand-800/60" />
        </>
      )}
      <div className="bg-dots absolute inset-0 -z-10" />
      <div className="motion-float absolute -right-32 -top-32 -z-10 size-96 rounded-full bg-brand-500/40 blur-3xl" />
      <div className="motion-float motion-float-delayed absolute -bottom-40 left-1/3 -z-10 size-80 rounded-full bg-gold-500/15 blur-3xl" />
      <div className="container-x relative py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-brand-200">
          <Link to="/" className="transition hover:text-gold-300">Home</Link>
          <ChevronRight className="size-3.5 text-brand-400" />
          <span className="text-gold-300" aria-current="page">{title}</span>
        </nav>
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">{title}</h1>
        <span className="mt-5 block h-1 w-16 rounded-full bg-gold-400" />
        {subtitle && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-brand-100">{subtitle}</p>}
        {children}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" />
    </section>
  )
}
