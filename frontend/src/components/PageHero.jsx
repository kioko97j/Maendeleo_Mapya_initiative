export default function PageHero({ title, subtitle, children }) {
  return (
    <section className="page-hero-motion relative overflow-hidden bg-brand-900">
      <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '28px 28px' }} />
      <div className="motion-float absolute -right-32 -top-32 size-96 rounded-full bg-brand-600/40 blur-3xl" />
      <div className="container-x relative py-14 sm:py-20">
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-brand-100">{subtitle}</p>}
        {children}
      </div>
    </section>
  )
}
