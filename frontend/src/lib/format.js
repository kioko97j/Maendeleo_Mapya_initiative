export function formatDate(value, opts = { day: 'numeric', month: 'short', year: 'numeric' }) {
  if (!value) return '—'
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? value : d.toLocaleDateString('en-GB', opts)
}

export function daysLeft(deadline) {
  if (!deadline) return null
  const end = new Date(deadline + 'T23:59:59')
  return Math.ceil((end - new Date()) / 86400000)
}

export function deadlineLabel(deadline) {
  const d = daysLeft(deadline)
  if (d === null) return 'Open until filled'
  if (d < 0) return 'Deadline passed'
  if (d === 0) return 'Closes today'
  if (d === 1) return 'Closes tomorrow'
  return `${d} days left`
}

export function lines(text) {
  return (text || '').split('\n').map((l) => l.replace(/^[-*•]\s*/, '').trim()).filter(Boolean)
}

export function initials(name = '') {
  return name.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('')
}

export const STATUS_STYLES = {
  pending: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  reviewing: 'bg-sky-50 text-sky-700 ring-sky-600/20',
  shortlisted: 'bg-violet-50 text-violet-700 ring-violet-600/20',
  accepted: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  rejected: 'bg-red-50 text-red-700 ring-red-600/20',
  withdrawn: 'bg-slate-100 text-slate-600 ring-slate-500/20',
  open: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  closed: 'bg-slate-100 text-slate-600 ring-slate-500/20',
  draft: 'bg-amber-50 text-amber-700 ring-amber-600/20',
}

/** Placeholder organisation details. Replace with the real ones. */
export const ORG = {
  name: 'Maendeleo Mapya Grassroots Initiative',
  short: 'MMI',
  tagline: 'Opening doors to work and study opportunities abroad.',
  phone: '+254 700 000 000',
  whatsapp: '254700000000',
  email: 'info@maendeleomapyainitiative.org',
  address: 'Nairobi, Kenya',
  hours: 'Mon – Fri: 8:00am – 5:00pm · Sat: 9:00am – 1:00pm',
  socials: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    linkedin: 'https://linkedin.com/',
    x: 'https://x.com/',
  },
}
