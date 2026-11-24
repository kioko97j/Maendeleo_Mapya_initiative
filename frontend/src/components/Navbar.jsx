import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Phone, Mail, LayoutDashboard, ChevronDown } from 'lucide-react'
import { Logo } from './ui'
import { useAuth, homeFor } from '../context/AuthContext'
import { ORG } from '../lib/format'

const aboutLinks = [
  { to: '/about', label: 'About Us' },
  { to: '/about#organization', label: 'The Organization' },
  { to: '/about#team', label: 'Maendeleo Mapya Team' },
  { to: '/about#impact', label: 'The Organization Impact' },
]

const programmeLinks = [
  { to: '/programmes#girl-child-and-women', label: 'Girl Child and Women Empowerment' },
  { to: '/programmes#education-for-all', label: 'Promoting Education for All' },
  { to: '/programmes#talent-development', label: 'Talent Development' },
  { to: '/programmes#climate-change', label: 'Climate Change' },
  { to: '/programmes#youth-empowerment', label: 'Youths Empowerment' },
  { to: '/programmes#volunteerism', label: 'Volunteerism' },
  { to: '/services', label: 'Services' },
  { to: '/jobs', label: 'Jobs Abroad' },
  { to: '/study-abroad', label: 'Study Abroad' },
]

const socialIcons = {
  facebook: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.57-.14-2.88-.14C11.9 2 10 3.66 10 6.7v2.8H7v4h3V22h4z',
  instagram: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10m0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4M17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4M21.9 7.6c-.1-1.6-.4-3-1.6-4.1C19.2 2.4 17.8 2 16.2 2 14.6 1.9 9.4 1.9 7.8 2c-1.6.1-3 .4-4.1 1.6C2.5 4.7 2.2 6.1 2.1 7.7 2 9.3 2 14.5 2.1 16.1c.1 1.6.4 3 1.6 4.1 1.2 1.2 2.5 1.5 4.1 1.6 1.6.1 6.8.1 8.4 0 1.6-.1 3-.4 4.1-1.6 1.2-1.1 1.5-2.5 1.6-4.1.1-1.6.1-6.8 0-8.5',
}

function Dropdown({ label, links, open, onToggle, onOpen, onClose }) {
  return (
    <div className="relative" onMouseEnter={onOpen} onMouseLeave={onClose}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={onToggle}
        onFocus={onOpen}
        onKeyDown={(event) => {
          if (event.key === 'Escape') onClose()
        }}
        className="flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-2 text-[11px] font-bold uppercase tracking-wide text-white transition hover:bg-white/10 hover:text-gold-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-400"
      >
        {label}<ChevronDown className={`size-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="nav-dropdown-panel absolute left-0 top-full z-50 min-w-64 overflow-hidden rounded-b-xl border-t-2 border-gold-400 bg-white py-1 text-slate-700 shadow-xl">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={onClose}
              className="block border-b border-slate-100 px-4 py-2.5 text-sm font-medium last:border-0 hover:bg-brand-50 hover:text-brand-700"
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const { user } = useAuth()
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
    setActiveDropdown(null)
  }, [pathname])

  const closeMenu = () => {
    setOpen(false)
    setActiveDropdown(null)
  }
  const dropdownProps = (label, links) => ({
    label,
    links,
    open: activeDropdown === label,
    onToggle: () => setActiveDropdown(label),
    onOpen: () => setActiveDropdown(label),
    onClose: () => setActiveDropdown((current) => current === label ? null : current),
  })
  const linkClass = ({ isActive }) =>
    `rounded-lg px-2.5 py-2 text-[11px] font-bold uppercase tracking-wide transition ${
      isActive ? 'bg-white/10 text-gold-300' : 'text-white hover:bg-white/10 hover:text-gold-300'
    }`

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-gold-400 text-brand-950">
        <div className="container-x flex min-h-8 items-center justify-between gap-2 py-1 text-[10px] font-semibold sm:text-[11px]">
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
              <a key={name} href={ORG.socials[name]} target="_blank" rel="noreferrer" aria-label={name} className="hover:text-brand-700">
                <svg viewBox="0 0 24 24" className="size-3.5 fill-current" aria-hidden="true"><path d={path} /></svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-b border-brand-900 bg-brand-700 shadow-md">
        <nav className="container-x flex min-h-[4.5rem] items-center justify-between gap-1 py-2" aria-label="Main">
          <Logo light compact className="shrink-0" />

          <div className="hidden items-center gap-0.5 lg:flex">
            <NavLink to="/" end className={linkClass}>Home</NavLink>
            <Dropdown {...dropdownProps('About', aboutLinks)} />
            <Dropdown {...dropdownProps('Programmes', programmeLinks)} />
            <NavLink to="/contact?subject=Partnership%20enquiry" className={linkClass}>Partners</NavLink>
            <NavLink to="/contact?subject=Ways%20to%20help" className={linkClass}>Ways to Help</NavLink>
            <NavLink to="/#community-gallery" className={linkClass}>Gallery</NavLink>
            <NavLink to="/contact" className={linkClass}>Contact</NavLink>
          </div>

          <div className="hidden shrink-0 items-center gap-0.5 lg:flex">
            {user ? (
              <Link to={homeFor(user)} className="rounded-lg bg-gold-400 px-2 py-2 text-[10px] font-bold text-brand-950 transition hover:bg-gold-300">
                <LayoutDashboard className="mr-1 inline size-3" />Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="rounded-lg px-2 py-2 text-[10px] font-bold text-white hover:bg-white/10">Log in</Link>
                <Link to="/register" className="rounded-lg bg-gold-400 px-2 py-2 text-[10px] font-bold text-brand-950 transition hover:bg-gold-300">Create Account</Link>
              </>
            )}
          </div>

          <button
            className="rounded-lg p-2 text-white hover:bg-white/10 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </nav>

        {open && (
          <div className="mobile-menu max-h-[calc(100vh-7rem)] overflow-y-auto border-t border-white/15 bg-brand-800 lg:hidden">
            <div className="container-x flex flex-col gap-1 py-3">
              <NavLink to="/" end onClick={closeMenu} className={linkClass}>Home</NavLink>
              <details className="nav-dropdown rounded-lg px-2.5 py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between py-2 text-xs font-bold uppercase tracking-wide text-white">
                  About<ChevronDown className="size-4" />
                </summary>
                <div className="flex flex-col border-l border-white/20 pl-3">
                  {aboutLinks.map((link) => <NavLink key={link.to} to={link.to} onClick={closeMenu} className="rounded px-3 py-2 text-sm text-brand-100 hover:bg-white/10 hover:text-white">{link.label}</NavLink>)}
                </div>
              </details>
              <details className="nav-dropdown rounded-lg px-2.5 py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between py-2 text-xs font-bold uppercase tracking-wide text-white">
                  Programmes<ChevronDown className="size-4" />
                </summary>
                <div className="flex flex-col border-l border-white/20 pl-3">
                  {programmeLinks.map((link) => <NavLink key={link.to} to={link.to} onClick={closeMenu} className="rounded px-3 py-2 text-sm text-brand-100 hover:bg-white/10 hover:text-white">{link.label}</NavLink>)}
                </div>
              </details>
              <NavLink to="/contact?subject=Partnership%20enquiry" onClick={closeMenu} className={linkClass}>Partners</NavLink>
              <NavLink to="/contact?subject=Ways%20to%20help" onClick={closeMenu} className={linkClass}>Ways to Help</NavLink>
              <NavLink to="/#community-gallery" onClick={closeMenu} className={linkClass}>Gallery</NavLink>
              <NavLink to="/contact" onClick={closeMenu} className={linkClass}>Contact</NavLink>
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
