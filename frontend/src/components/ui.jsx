import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Loader2, X, Inbox, Sun, Moon } from 'lucide-react'
import { STATUS_STYLES } from '../lib/format'
import { useCountUp } from '../lib/hooks'
import { useTheme } from '../lib/theme'

export function Logo({ light = false, compact = false, className = '' }) {
  return (
    <Link to="/" className={`flex items-center gap-2.5 ${className}`} aria-label="Maendeleo Mapya Grassroots Initiative home">
      <span className={`${compact ? 'size-10' : 'size-11'} grid shrink-0 place-items-center rounded-xl bg-[#fff] p-1 shadow-sm ring-1 ring-black/5`}>
        <img src="/logo-mark.png" alt="" className="size-full object-contain" width="44" height="44" />
      </span>
      <span className="leading-tight">
        <span className={`block font-extrabold tracking-tight ${compact ? 'text-sm' : 'text-base'} ${light ? 'text-white' : 'text-slate-900'}`}>Maendeleo Mapya</span>
        <span className={`block whitespace-nowrap font-semibold uppercase ${compact ? 'text-[9px] tracking-[0.08em]' : 'text-[10px] tracking-[0.12em]'} ${light ? 'text-brand-200' : 'text-brand-600'}`}>Grassroots Initiative</span>
      </span>
    </Link>
  )
}

/** Light / dark mode switch. `tone="light"` is for use on purple or glass backgrounds. */
export function ThemeToggle({ tone = 'light', className = '' }) {
  const [theme, toggle] = useTheme()
  const dark = theme === 'dark'
  const styles = tone === 'light'
    ? 'bg-white/10 text-white ring-white/20 hover:bg-white/20'
    : 'bg-slate-100 text-slate-700 ring-slate-200 hover:bg-slate-200'
  return (
    <button type="button" onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Light mode' : 'Dark mode'}
      className={`relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full ring-1 transition ${styles} ${className}`}>
      <Sun className={`absolute size-[18px] text-gold-300 transition duration-500 ${dark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'}`} />
      <Moon className={`absolute size-[18px] transition duration-500 ${dark ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'}`} />
    </button>
  )
}

export function Spinner({ className = 'size-5' }) {
  return <Loader2 className={`animate-spin ${className}`} aria-hidden="true" />
}

export function PageLoader() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center text-brand-700" role="status">
      <Spinner className="size-8" />
      <span className="sr-only">Loading…</span>
    </div>
  )
}

export function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ring-1 ring-inset ${STATUS_STYLES[status] || STATUS_STYLES.closed}`}>
      {status}
    </span>
  )
}

export function EmptyState({ icon: Icon = Inbox, title, text, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 px-6 py-14 text-center">
      <Icon className="size-10 text-slate-400" />
      <h3 className="mt-3 text-base font-semibold text-slate-900">{title}</h3>
      {text && <p className="mt-1 max-w-sm text-sm text-slate-500">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export function Pagination({ meta, onPage }) {
  if (!meta || meta.last_page <= 1) return null
  return (
    <nav className="mt-8 flex items-center justify-between gap-4 text-sm" aria-label="Pagination">
      <p className="text-slate-500">
        Showing <span className="font-semibold text-slate-700">{meta.from}</span>–<span className="font-semibold text-slate-700">{meta.to}</span> of{' '}
        <span className="font-semibold text-slate-700">{meta.total}</span>
      </p>
      <div className="flex gap-2">
        <button className="btn-outline btn-sm" disabled={meta.current_page <= 1} onClick={() => onPage(meta.current_page - 1)}>
          <ChevronLeft className="size-4" /> Prev
        </button>
        <button className="btn-outline btn-sm" disabled={meta.current_page >= meta.last_page} onClick={() => onPage(meta.current_page + 1)}>
          Next <ChevronRight className="size-4" />
        </button>
      </div>
    </nav>
  )
}

export function Field({ label, error, hint, children, className = '' }) {
  return (
    <div className={className}>
      {label && <label className="label">{label}</label>}
      {children}
      {error ? <p className="mt-1 text-xs font-medium text-red-600">{error}</p> : hint ? <p className="mt-1 text-xs text-slate-500">{hint}</p> : null}
    </div>
  )
}

export function Alert({ type = 'error', children }) {
  if (!children) return null
  const styles = type === 'error'
    ? 'border-red-200 bg-red-50 text-red-700'
    : type === 'info' ? 'border-sky-200 bg-sky-50 text-sky-800' : 'border-emerald-200 bg-emerald-50 text-emerald-800'
  return <div className={`rounded-lg border px-4 py-3 text-sm ${styles}`} role="alert">{children}</div>
}

export function Modal({ open, onClose, title, children, size = 'max-w-lg' }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-xl sm:rounded-2xl ${size}`}>
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <h2 className="text-lg font-bold">{title}</h2>
          <button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600" aria-label="Close">
            <X className="size-5" />
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  )
}

export function ConfirmDialog({ open, title, message, confirmLabel = 'Delete', onConfirm, onClose, busy }) {
  return (
    <Modal open={open} onClose={onClose} title={title} size="max-w-md">
      <p className="text-sm text-slate-600">{message}</p>
      <div className="mt-6 flex justify-end gap-3">
        <button className="btn-outline" onClick={onClose}>Cancel</button>
        <button className="btn-danger" onClick={onConfirm} disabled={busy}>{busy && <Spinner className="size-4" />}{confirmLabel}</button>
      </div>
    </Modal>
  )
}

export function StatCard({ icon: Icon, label, value, hint, tone = 'brand' }) {
  const tones = {
    brand: 'bg-brand-50 text-brand-700',
    gold: 'bg-amber-50 text-amber-700',
    sky: 'bg-sky-50 text-sky-700',
    violet: 'bg-violet-50 text-violet-700',
  }
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">{value ?? '—'}</p>
        </div>
        {Icon && <span className={`rounded-xl p-2.5 ${tones[tone]}`}><Icon className="size-5" /></span>}
      </div>
      {hint && <p className="mt-2 text-xs text-slate-500">{hint}</p>}
    </div>
  )
}

/** A number that counts up when it scrolls into view. */
export function CountUp({ value, suffix = '', className = '' }) {
  const [ref, shown] = useCountUp(value)
  return <span ref={ref} className={`tabular-nums ${className}`}>{shown == null ? '—' : `${shown.toLocaleString()}${suffix}`}</span>
}

/** Full-screen photo viewer with keyboard (arrows, Esc) and button navigation. */
export function Lightbox({ photos, index, onClose, onIndex }) {
  const open = index !== null
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onIndex((index + 1) % photos.length)
      if (e.key === 'ArrowLeft') onIndex((index - 1 + photos.length) % photos.length)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, index, photos.length, onClose, onIndex])

  if (!open) return null
  const photo = photos[index]
  const nav = 'absolute top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/25'
  return (
    <div className="lightbox fixed inset-0 z-[60] flex items-center justify-center bg-brand-950/90 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={photo.caption} onClick={onClose}>
      <figure className="relative max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <img key={photo.src} src={photo.src} alt={photo.alt} className="lightbox-img max-h-[80vh] w-auto rounded-2xl object-contain shadow-2xl" />
        <figcaption className="mt-4 flex items-center justify-between gap-4 text-sm text-brand-100">
          <span className="font-semibold text-white">{photo.caption}</span>
          <span className="tabular-nums">{index + 1} / {photos.length}</span>
        </figcaption>
      </figure>
      <button className={`${nav} left-3 sm:left-6`} aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); onIndex((index - 1 + photos.length) % photos.length) }}><ChevronLeft className="size-6" /></button>
      <button className={`${nav} right-3 sm:right-6`} aria-label="Next photo" onClick={(e) => { e.stopPropagation(); onIndex((index + 1) % photos.length) }}><ChevronRight className="size-6" /></button>
      <button className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/25" aria-label="Close" onClick={onClose}><X className="size-6" /></button>
    </div>
  )
}

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  )
}
