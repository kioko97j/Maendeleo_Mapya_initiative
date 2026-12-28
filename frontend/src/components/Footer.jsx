import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, Clock } from 'lucide-react'
import { Logo } from './ui'
import { ORG } from '../lib/format'
import { ABOUT, AREAS_OF_OPERATION } from '../lib/content'

function Social({ href, label, path }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label}
      className="grid size-9 place-items-center rounded-full bg-white/10 text-brand-100 transition hover:bg-gold-500 hover:text-brand-950">
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true"><path d={path} /></svg>
    </a>
  )
}

const socialNames = { facebook: 'Facebook', youtube: 'YouTube', instagram: 'Instagram', linkedin: 'LinkedIn', x: 'X (Twitter)' }

const icons = {
  facebook: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.57-.14-2.88-.14C11.9 2 10 3.66 10 6.7v2.8H7v4h3V22h4z',
  instagram: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10m0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4M17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4M21.9 7.6c-.1-1.6-.4-3-1.6-4.1C19.2 2.4 17.8 2 16.2 2 14.6 1.9 9.4 1.9 7.8 2c-1.6.1-3 .4-4.1 1.6C2.5 4.7 2.2 6.1 2.1 7.7 2 9.3 2 14.5 2.1 16.1c.1 1.6.4 3 1.6 4.1 1.2 1.2 2.5 1.5 4.1 1.6 1.6.1 6.8.1 8.4 0 1.6-.1 3-.4 4.1-1.6 1.2-1.2 1.5-2.5 1.6-4.1.1-1.6.1-6.8 0-8.5',
  linkedin: 'M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002M7 8.48H3V21h4zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91z',
  x: 'M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77zm-1.08 16.17h1.7L7.4 4.73H5.58z',
  youtube: 'M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8M9.6 15.6V8.4l6.3 3.6z',
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-950 text-brand-100">
      <div className="h-1 bg-gradient-to-r from-brand-600 via-gold-400 to-brand-600" />
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-brand-200">
            {ABOUT.work} Our areas of operation are: {AREAS_OF_OPERATION.join(', ')}.
          </p>
          <div className="mt-5 flex gap-2">
            {Object.entries(ORG.socials).map(([k, href]) => <Social key={k} href={href} label={`${ORG.short} on ${socialNames[k]}`} path={icons[k]} />)}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Quick links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[['About Us', '/about'], ['Our Team', '/about#team'], ['Our Impact', '/about#impact'], ['Our Programmes', '/programmes'], ['Ways To Help', '/ways-to-help'], ['Our Services', '/services'], ['Jobs Abroad', '/jobs'], ['Study Abroad', '/study-abroad'], ['Contact Us', '/contact']].map(([l, to]) => (
              <li key={to}><Link to={to} className="inline-block transition hover:translate-x-1 hover:text-gold-400">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">For applicants</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[['Create an account', '/register'], ['Log in', '/login'], ['My applications', '/dashboard/applications'], ['My profile & CV', '/dashboard/profile']].map(([l, to]) => (
              <li key={to}><Link to={to} className="inline-block transition hover:translate-x-1 hover:text-gold-400">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Get in touch</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3"><MapPin className="size-4 shrink-0 text-gold-400" />{ORG.address}</li>
            <li className="flex gap-3"><Phone className="size-4 shrink-0 text-gold-400" /><a href={`tel:${ORG.phone.replace(/\s/g, '')}`} className="hover:text-white">{ORG.phone}</a></li>
            <li className="flex gap-3"><Phone className="size-4 shrink-0 text-gold-400" /><a href={`tel:${ORG.phone2.replace(/\s/g, '')}`} className="hover:text-white">{ORG.phone2}</a></li>
            <li className="flex gap-3"><Mail className="size-4 shrink-0 text-gold-400" /><a href={`mailto:${ORG.email}`} className="break-all hover:text-white">{ORG.email}</a></li>
            <li className="flex gap-3"><Clock className="size-4 shrink-0 text-gold-400" />{ORG.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-brand-300 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {ORG.name}. All rights reserved.</p>
          <p>We never ask for payment in exchange for a job offer. Report any such request to us.</p>
        </div>
      </div>
    </footer>
  )
}
