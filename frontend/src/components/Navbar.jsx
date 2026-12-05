import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, Mail, LayoutDashboard, ChevronDown } from 'lucide-react'
import { Logo } from './ui'
import { useAuth, homeFor } from '../context/AuthContext'
import { ORG } from '../lib/format'
import { PROGRAMMES } from '../lib/content'
import { useScrolled } from '../lib/hooks'

const aboutLinks = [
  { to: '/about', label: 'About Us' },
  { to: '/about#organization', label: 'The Organization' },
  { to: '/about#team', label: 'Maendeleo Mapya Team' },
  { to: '/about#impact', label: 'Our Impact' },
]

const programmeLinks = [
  { to: '/programmes', label: 'All Programmes' },
  ...PROGRAMMES.map((p) => ({ to: `/programmes#${p.id}`, label: p.title })),
  { to: '/services', label: 'Services', divider: true },
  { to: '/jobs', label: 'Jobs Abroad' },
  { to: '/study-abroad', label: 'Study Abroad' },
]

const mainLinks = [
  { to: '/contact?subject=Partnership%20enquiry', label: 'Partners' },
  { to: '/contact?subject=Ways%20to%20help', label: 'Ways to Help' },
  { to: '/#community-gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

const socialIcons = {
  facebook: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.57-.14-2.88-.14C11.9 2 10 3.66 10 6.7v2.8H7v4h3V22h4z',
  instagram: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10m0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4M17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4M21.9 7.6c-.1-1.6-.4-3-1.6-4.1C19.2 2.4 17.8 2 16.2 2 14.6 1.9 9.4 1.9 7.8 2c-1.6.1-3 .4-4.1 1.6C2.5 4.7 2.2 6.1 2.1 7.7 2 9.3 2 14.5 2.1 16.1c.1 1.6.4 3 1.6 4.1 1.2 1.2 2.5 1.5 4.1 1.6 1.6.1 6.8.1 8.4 0 1.6-.1 3-.4 4.1-1.6 1.2-1.1 1.5-2.5 1.6-4.1.1-1.6.1-6.8 0-8.5',
}

/**
 * A link is active when its path, query and hash match the current location.
 * NavLink only compares paths, which made Partners / Ways to Help / Contact all light up together.
 */
function useIsActive() {
  const { pathname, search, hash } = useLocation()
  return (to) => {
    const url = new URL(to, 'http://x')
    if (url.pathname !== pathname) return false
    if (url.hash) return url.hash === hash
    if (url.search) return url.search === search
    return !hash && (!search || pathname !== '/contact')
  }
}

function Dropdown({ label, links, open, onToggle, onOpen, onClose, active }) {
  return (
    <div
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) onClose() }}
      onKeyDown={(e) => { if (e.key === 'Escape') onClose() }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={onToggle}
        className={`nav-link flex cursor-pointer items-center gap-1 ${active ? 'is-active' : ''}`}
      >
        {label}<ChevronDown className={`size-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="nav-dropdown-panel absolute left-0 top-full z-50 min-w-72 pt-2">
          <div className="overflow-hidden rounded-xl border-t-2 border-gold-400 bg-white py-1.5 text-slate-700 shadow-2xl ring-1 ring-black/5">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={onClose}
                className={`group flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition hover:bg-brand-50 hover:text-brand-700 ${link.divider ? 'mt-1.5 border-t border-slate-100 pt-3' : ''}`}
              >
                <span className="h-px w-0 bg-gold-500 transition-all duration-200 group-hover:w-3" />
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const { user } = useAuth()
  const { pathname, search, hash } = useLocation()
  const scrolled = useScrolled(40)
  const isActive = useIsActive()

  useEffect(() => {
    setOpen(false)
    setActiveDropdown(null)
  }, [pathname, search, hash])

  const closeMenu = () => {
    setOpen(false)
    setActiveDropdown(null)
  }
  const dropdownProps = (label, links) => ({
    label,
    links,
    open: activeDropdown === label,
    active: links.some((l) => new URL(l.to, 'http://x').pathname === pathname && pathname !== '/'),
    onToggle: () => setActiveDropdown((current) => (current === label ? null : label)),
    onOpen: () => setActiveDropdown(label),
    onClose: () => setActiveDropdown((current) => (current === label ? null : current)),
  })

  return (
    <header className="sticky top-0 z-40">
      <div className={`grid bg-gold-400 text-brand-950 transition-[grid-template-rows] duration-300 ${scrolled ? 'grid-rows-[0fr]' : 'grid-rows-[1fr]'}`}>
        <div className="overflow-hidden">
          <div className="container-x flex min-h-8 items-center justify-between gap-2 py-1 text-[11px] font-semibold">
            <div className="flex min-w-0 items-center gap-x-3 sm:gap-x-5">
              <a href={`tel:${ORG.phone.replace(/\s/g, '')}`} className="flex shrink-0 items-center gap-1.5 whitespace-nowrap hover:underline">
                <Phone className="size-3.5" />{ORG.phone}
              </a>
              <a href={`mailto:${ORG.email}`} aria-label={`Email ${ORG.email}`} className="flex min-w-0 items-center gap-1.5 whitespace-nowrap hover:underline">
                <Mail className="size-3.5 shrink-0" /><span className="hidden sm:inline">{ORG.email}</span>
              </a>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              {Object.entries(socialIcons).map(([name, path]) => (
                <a key={name} href={ORG.socials[name]} target="_blank" rel="noreferrer" aria-label={`${ORG.short} on ${name}`} className="transition hover:scale-110 hover:text-brand-700">
                  <svg viewBox="0 0 24 24" className="size-3.5 fill-current" aria-hidden="true"><path d={path} /></svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={`border-b border-brand-900 transition-all duration-300 ${scrolled ? 'bg-brand-800/95 shadow-lg shadow-brand-950/20 backdrop-blur-md' : 'bg-brand-700 shadow-md'}`}>
        <nav className={`container-x flex items-center justify-between gap-2 transition-all duration-300 ${scrolled ? 'min-h-16 py-1.5' : 'min-h-[4.5rem] py-2'}`} aria-label="Main">
          <Logo light compact className="shrink-0" />

          <div className="hidden items-center gap-0.5 lg:flex">
            <Link to="/" className={`nav-link ${isActive('/') ? 'is-active' : ''}`}>Home</Link>
            <Dropdown {...dropdownProps('About', aboutLinks)} />
            <Dropdown {...dropdownProps('Programmes', programmeLinks)} />
            {mainLinks.map((l) => (
              <Link key={l.to} to={l.to} className={`nav-link ${isActive(l.to) ? 'is-active' : ''}`}>{l.label}</Link>
            ))}
          </div>

          <div className="hidden shrink-0 items-center gap-1.5 lg:flex">
            {user ? (
              <Link to={homeFor(user)} className="btn-gold btn-sm">
                <LayoutDashboard className="size-3.5" />Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="rounded-lg px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/10">Log in</Link>
                <Link to="/register" className="btn-gold btn-sm">Create Account</Link>
              </>
            )}
          </div>

          <button
            className="rounded-lg p-2 text-white hover:bg-white/10 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </nav>

        {open && (
          <div className="mobile-menu max-h-[calc(100vh-6rem)] overflow-y-auto border-t border-white/15 bg-brand-800 lg:hidden">
            <div className="container-x flex flex-col gap-1 py-3">
              <Link to="/" onClick={closeMenu} className={`nav-link ${isActive('/') ? 'is-active' : ''}`}>Home</Link>
              {[['About', aboutLinks], ['Programmes', programmeLinks]].map(([label, links]) => (
                <details key={label} className="nav-dropdown group rounded-lg px-3">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-2 text-xs font-bold uppercase tracking-wide text-white">
                    {label}<ChevronDown className="size-4 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="mb-2 flex flex-col border-l border-white/20 pl-3">
                    {links.map((link) => <Link key={link.to} to={link.to} onClick={closeMenu} className="rounded px-3 py-2 text-sm text-brand-100 hover:bg-white/10 hover:text-white">{link.label}</Link>)}
                  </div>
                </details>
              ))}
              {mainLinks.map((l) => (
                <Link key={l.to} to={l.to} onClick={closeMenu} className={`nav-link ${isActive(l.to) ? 'is-active' : ''}`}>{l.label}</Link>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/15 pt-3">
                {user ? (
                  <Link to={homeFor(user)} onClick={closeMenu} className="col-span-2 rounded-lg bg-gold-400 px-3 py-2.5 text-center text-sm font-bold text-brand-950">My Dashboard</Link>
                ) : (
                  <>
                    <Link to="/login" onClick={closeMenu} className="rounded-lg border border-white/30 px-3 py-2.5 text-center text-sm font-semibold text-white">Log in</Link>
                    <Link to="/register" onClick={closeMenu} className="rounded-lg bg-gold-400 px-3 py-2.5 text-center text-sm font-bold text-brand-950">Create Account</Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
