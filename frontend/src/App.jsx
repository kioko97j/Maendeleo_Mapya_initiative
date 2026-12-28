import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Briefcase, GraduationCap, FileText, UserCircle, Users, Mail,
} from 'lucide-react'
import { useDocumentTitle } from './lib/hooks'
import { DashboardLayout, GuestOnly, PublicLayout, RequireAuth } from './components/Layouts'
import Home from './pages/public/Home'
import About from './pages/public/About'
import Programmes from './pages/public/Programmes'
import Services from './pages/public/Services'
import Contact from './pages/public/Contact'
import WaysToHelp from './pages/public/WaysToHelp'
import NotFound from './pages/public/NotFound'
import { JobDetailPage, JobsPage, ProgramDetailPage, ProgramsPage } from './pages/public/Listings'
import { Login, Register } from './pages/public/Auth'
import {
  ClientJobDetail, ClientJobs, ClientOverview, ClientProgramDetail, ClientPrograms, MyApplications, Profile,
} from './pages/client/ClientPages'
import AdminOverview from './pages/admin/AdminOverview'
import AdminOpportunities from './pages/admin/AdminOpportunities'
import AdminApplications from './pages/admin/AdminApplications'
import AdminUsers from './pages/admin/AdminUsers'
import AdminMessages from './pages/admin/AdminMessages'

function MotionEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    const root = document.getElementById('root')
    if (!root) return undefined

    // Heroes have their own entrance animation, so they are left out here.
    const selector = 'main section:not(.page-hero-motion, .home-hero-motion), main article, main figure, main .card, [data-motion-page] > *'
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const observed = new WeakSet()
    let revealObserver

    if (!reducedMotion && 'IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          revealObserver.unobserve(entry.target)
        })
      }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' })
    }

    const prepare = (node) => {
      if (!(node instanceof Element)) return
      const targets = []
      if (node.matches(selector)) targets.push(node)
      targets.push(...node.querySelectorAll(selector))

      targets.forEach((target) => {
        if (observed.has(target)) return
        observed.add(target)
        target.classList.add('motion-reveal')
        const siblings = [...target.parentElement.children].filter((sibling) => sibling.matches(selector))
        target.style.setProperty('--motion-delay', `${(Math.max(0, siblings.indexOf(target)) % 5) * 70}ms`)

        if (revealObserver) revealObserver.observe(target)
        else target.classList.add('is-visible')
      })
    }

    prepare(root)
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach(prepare))
    })
    mutations.observe(root, { childList: true, subtree: true })

    return () => {
      mutations.disconnect()
      revealObserver?.disconnect()
    }
  }, [pathname])

  return null
}

const TITLES = [
  ['/about', 'About Us'], ['/programmes', 'Our Programmes'], ['/services', 'Our Services'],
  ['/jobs', 'Jobs Abroad'], ['/study-abroad', 'Study Abroad'], ['/contact', 'Contact Us'], ['/ways-to-help', 'Ways To Help'],
  ['/login', 'Log in'], ['/register', 'Create an account'], ['/dashboard', 'My Dashboard'], ['/admin', 'Administration'],
]

/** Keeps the browser tab title in step with the page. Detail pages refine it once their data loads. */
function RouteTitle() {
  const { pathname } = useLocation()
  const match = TITLES.find(([prefix]) => pathname === prefix || pathname.startsWith(`${prefix}/`))
  useDocumentTitle(pathname === '/' ? null : match?.[1] || 'Page not found')
  return null
}

const clientNav = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/jobs', label: 'Jobs Abroad', icon: Briefcase },
  { to: '/dashboard/programs', label: 'Further Education', icon: GraduationCap },
  { to: '/dashboard/applications', label: 'My Applications', icon: FileText },
  { to: '/dashboard/profile', label: 'Profile & CV', icon: UserCircle },
]

const adminNav = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/jobs', label: 'Jobs Abroad', icon: Briefcase },
  { to: '/admin/programs', label: 'Education Vacancies', icon: GraduationCap },
  { to: '/admin/applications', label: 'Applications', icon: FileText },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/messages', label: 'Messages', icon: Mail },
  { to: '/admin/profile', label: 'My Account', icon: UserCircle },
]

export default function App() {
  return (
    <>
      <MotionEffects />
      <RouteTitle />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="programmes" element={<Programmes />} />
          <Route path="services" element={<Services />} />
          <Route path="jobs" element={<JobsPage />} />
          <Route path="jobs/:slug" element={<JobDetailPage />} />
          <Route path="study-abroad" element={<ProgramsPage />} />
          <Route path="study-abroad/:slug" element={<ProgramDetailPage />} />
          <Route path="contact" element={<Contact />} />
          <Route path="ways-to-help" element={<WaysToHelp />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="login" element={<GuestOnly><Login /></GuestOnly>} />
        <Route path="register" element={<GuestOnly><Register /></GuestOnly>} />

        <Route path="dashboard" element={<RequireAuth role="client"><DashboardLayout nav={clientNav} title="Client portal" /></RequireAuth>}>
          <Route index element={<ClientOverview />} />
          <Route path="jobs" element={<ClientJobs />} />
          <Route path="jobs/:slug" element={<ClientJobDetail />} />
          <Route path="programs" element={<ClientPrograms />} />
          <Route path="programs/:slug" element={<ClientProgramDetail />} />
          <Route path="applications" element={<MyApplications />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        <Route path="admin" element={<RequireAuth role="admin"><DashboardLayout nav={adminNav} title="Administration" /></RequireAuth>}>
          <Route index element={<AdminOverview />} />
          <Route path="jobs" element={<AdminOpportunities key="job" kind="job" />} />
          <Route path="programs" element={<AdminOpportunities key="program" kind="program" />} />
          <Route path="applications" element={<AdminApplications />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="messages" element={<AdminMessages />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </>
  )
}
