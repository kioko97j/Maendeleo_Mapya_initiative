import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  MapPin, Briefcase, Clock, Users, Wallet, GraduationCap, Building2, CalendarDays, Award, Search,
  ArrowLeft, CheckCircle2, FileText, Upload, Timer, SearchX,
} from 'lucide-react'
import api, { errorMessage, fieldErrors } from '../lib/api'
import { ORG, deadlineLabel, daysLeft, formatDate, lines } from '../lib/format'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { Alert, EmptyState, Field, Modal, PageLoader, Pagination, Spinner, StatusBadge } from './ui'

/** Config shared by job and education screens. */
export const KINDS = {
  job: {
    api: '/jobs',
    noun: 'job',
    plural: 'Jobs Abroad',
    publicPath: '/jobs',
    dashPath: '/dashboard/jobs',
    searchPlaceholder: 'Job title, employer or city…',
    letterLabel: 'Cover letter',
    letterHint: 'Tell the employer about your experience and why you are a good fit (at least 30 characters).',
    docLabel: 'CV / Résumé',
  },
  program: {
    api: '/programs',
    noun: 'programme',
    plural: 'Study Abroad',
    publicPath: '/study-abroad',
    dashPath: '/dashboard/programs',
    searchPlaceholder: 'Course, institution or field…',
    letterLabel: 'Statement of purpose',
    letterHint: 'Briefly explain your academic background and why you want to join this programme (at least 30 characters).',
    docLabel: 'CV / Academic documents (combined PDF)',
  },
}

function DeadlinePill({ deadline, accepting }) {
  const d = daysLeft(deadline)
  const urgent = d !== null && d >= 0 && d <= 7
  if (!accepting) return <StatusBadge status="closed" />
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold ${urgent ? 'text-red-600' : 'text-slate-500'}`}>
      <Timer className="size-3.5" />{deadlineLabel(deadline)}
    </span>
  )
}

export function JobCard({ job, base = '/jobs' }) {
  return (
    <Link to={`${base}/${job.slug}`} className="card group flex flex-col p-6 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">{job.category}</span>
        {job.is_featured && <span className="rounded-full bg-gold-500/15 px-3 py-1 text-xs font-semibold text-gold-600">Featured</span>}
      </div>
      <h3 className="mt-4 text-lg font-bold leading-snug group-hover:text-brand-700">{job.title}</h3>
      {job.employer && <p className="mt-1 text-sm text-slate-500">{job.employer}</p>}
      <ul className="mt-4 mb-5 space-y-2 text-sm text-slate-600">
        <li className="flex items-center gap-2"><MapPin className="size-4 text-brand-600" />{[job.city, job.country].filter(Boolean).join(', ')}</li>
        {job.salary && <li className="flex items-center gap-2"><Wallet className="size-4 text-brand-600" />{job.salary}</li>}
        <li className="flex items-center gap-2"><Clock className="size-4 text-brand-600" />{job.job_type} · {job.vacancies} {job.vacancies === 1 ? 'vacancy' : 'vacancies'}</li>
      </ul>
      <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
        <DeadlinePill deadline={job.deadline} accepting={job.is_accepting_applications} />
        <span className="text-sm font-semibold text-brand-700">View & apply →</span>
      </div>
    </Link>
  )
}

export function ProgramCard({ program, base = '/study-abroad' }) {
  return (
    <Link to={`${base}/${program.slug}`} className="card group flex flex-col p-6 transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">{program.level}</span>
        {program.scholarship_available && <span className="rounded-full bg-gold-500/15 px-3 py-1 text-xs font-semibold text-gold-600">Scholarship</span>}
      </div>
      <h3 className="mt-4 text-lg font-bold leading-snug group-hover:text-brand-700">{program.title}</h3>
      <p className="mt-1 text-sm text-slate-500">{program.institution}</p>
      <ul className="mt-4 mb-5 space-y-2 text-sm text-slate-600">
        <li className="flex items-center gap-2"><MapPin className="size-4 text-brand-600" />{[program.city, program.country].filter(Boolean).join(', ')}</li>
        {program.intake && <li className="flex items-center gap-2"><CalendarDays className="size-4 text-brand-600" />Intake: {program.intake}</li>}
        {program.duration && <li className="flex items-center gap-2"><Clock className="size-4 text-brand-600" />{program.duration}</li>}
      </ul>
      <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
        <DeadlinePill deadline={program.deadline} accepting={program.is_accepting_applications} />
        <span className="text-sm font-semibold text-brand-700">View & apply →</span>
      </div>
    </Link>
  )
}

/** Searchable, filterable list of jobs or programmes. */
export function OpportunityList({ kind, embedded = false }) {
  const cfg = KINDS[kind]
  const [params, setParams] = useSearchParams()
  const [data, setData] = useState(null)
  const [options, setOptions] = useState(null)
  const [error, setError] = useState('')
  const [q, setQ] = useState(params.get('q') || '')

  useEffect(() => { api.get('/options').then((r) => setOptions(r.data)).catch(() => {}) }, [])

  useEffect(() => {
    setData(null)
    setError('')
    api.get(cfg.api, { params: Object.fromEntries(params) })
      .then((r) => setData(r.data))
      .catch((e) => setError(errorMessage(e)))
  }, [params, cfg.api])

  const setParam = (key, value) => {
    const next = new URLSearchParams(params)
    value ? next.set(key, value) : next.delete(key)
    next.delete('page')
    setParams(next)
  }

  const base = embedded ? cfg.dashPath : cfg.publicPath
  const countries = (kind === 'job' ? options?.job_countries : options?.program_countries) || []

  return (
    <div>
      <form
        onSubmit={(e) => { e.preventDefault(); setParam('q', q.trim()) }}
        className="card grid gap-3 p-4 md:grid-cols-12"
        role="search"
      >
        <div className="relative md:col-span-5">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input className="input pl-9" placeholder={cfg.searchPlaceholder} value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
        </div>
        <select className="input md:col-span-3" value={params.get('country') || ''} onChange={(e) => setParam('country', e.target.value)} aria-label="Country">
          <option value="">All countries</option>
          {countries.map((c) => <option key={c}>{c}</option>)}
        </select>
        {kind === 'job' ? (
          <select className="input md:col-span-2" value={params.get('category') || ''} onChange={(e) => setParam('category', e.target.value)} aria-label="Category">
            <option value="">All categories</option>
            {(options?.job_categories || []).map((c) => <option key={c}>{c}</option>)}
          </select>
        ) : (
          <select className="input md:col-span-2" value={params.get('level') || ''} onChange={(e) => setParam('level', e.target.value)} aria-label="Level">
            <option value="">All levels</option>
            {(options?.education_levels || []).map((c) => <option key={c}>{c}</option>)}
          </select>
        )}
        <button className="btn-primary md:col-span-2" type="submit"><Search className="size-4" />Search</button>
        {kind === 'program' && (
          <label className="flex items-center gap-2 text-sm text-slate-600 md:col-span-12">
            <input type="checkbox" className="size-4 rounded accent-brand-700" checked={params.get('scholarship') === '1'}
              onChange={(e) => setParam('scholarship', e.target.checked ? '1' : '')} />
            Only show programmes with scholarships
          </label>
        )}
      </form>

      <div className="mt-8">
        {error && <Alert>{error}</Alert>}
        {!data && !error && <PageLoader />}
        {data && data.data.length === 0 && (
          <EmptyState icon={SearchX} title={`No ${cfg.noun}s found`} text="Try a different search or clear the filters. New opportunities are posted regularly."
            action={<button className="btn-outline" onClick={() => { setQ(''); setParams({}) }}>Clear filters</button>} />
        )}
        {data && data.data.length > 0 && (
          <>
            <p className="mb-4 text-sm text-slate-500">{data.total} {data.total === 1 ? cfg.noun : `${cfg.noun}s`} found</p>
            <div className={`grid gap-6 sm:grid-cols-2 ${embedded ? 'xl:grid-cols-3' : 'lg:grid-cols-3'}`}>
              {data.data.map((item) => kind === 'job'
                ? <JobCard key={item.id} job={item} base={base} />
                : <ProgramCard key={item.id} program={item} base={base} />)}
            </div>
            <Pagination meta={data} onPage={(p) => { const n = new URLSearchParams(params); n.set('page', p); setParams(n) }} />
          </>
        )}
      </div>
    </div>
  )
}

function ApplyModal({ kind, item, open, onClose, onApplied }) {
  const cfg = KINDS[kind]
  const { user } = useAuth()
  const toast = useToast()
  const [letter, setLetter] = useState('')
  const [useProfileCv, setUseProfileCv] = useState(!!user?.has_cv)
  const [file, setFile] = useState(null)
  const [busy, setBusy] = useState(false)
  const [errors, setErrors] = useState({})
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true); setErrors({}); setError('')
    const form = new FormData()
    form.append('cover_letter', letter)
    if (useProfileCv && user?.has_cv) form.append('use_profile_cv', '1')
    else if (file) form.append('cv', file)
    try {
      await api.post(`${cfg.api}/${item.id}/apply`, form)
      toast('Application submitted! You can track its progress in your dashboard.')
      onApplied()
    } catch (err) {
      setErrors(fieldErrors(err))
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} title={`Apply: ${item.title}`}>
      <form onSubmit={submit} className="space-y-5">
        {error && !errors.cover_letter && !errors.cv && <Alert>{error}</Alert>}
        <Field label={cfg.letterLabel} error={errors.cover_letter} hint={cfg.letterHint}>
          <textarea className={`input min-h-40 ${errors.cover_letter ? 'input-error' : ''}`} value={letter} onChange={(e) => setLetter(e.target.value)} required minLength={30} maxLength={5000} />
        </Field>
        <Field label={cfg.docLabel} error={errors.cv}>
          {user?.has_cv && (
            <label className="mb-3 flex items-center gap-3 rounded-lg border border-slate-200 p-3 text-sm">
              <input type="radio" name="cvsrc" className="accent-brand-700" checked={useProfileCv} onChange={() => setUseProfileCv(true)} />
              <FileText className="size-4 text-brand-600" />
              <span>Use CV from my profile <span className="text-slate-500">({user.cv_original_name})</span></span>
            </label>
          )}
          {user?.has_cv && (
            <label className="mb-3 flex items-center gap-3 rounded-lg border border-slate-200 p-3 text-sm">
              <input type="radio" name="cvsrc" className="accent-brand-700" checked={!useProfileCv} onChange={() => setUseProfileCv(false)} />
              <Upload className="size-4 text-brand-600" /> Upload a different file
            </label>
          )}
          {(!user?.has_cv || !useProfileCv) && (
            <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setFile(e.target.files[0] || null)}
              className="block w-full text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand-700 hover:file:bg-brand-100" />
          )}
          <p className="mt-1 text-xs text-slate-500">PDF, DOC or DOCX, max 5 MB.</p>
        </Field>
        <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
          <button type="button" className="btn-outline" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn-primary" disabled={busy}>{busy && <Spinner className="size-4" />}Submit application</button>
        </div>
      </form>
    </Modal>
  )
}

function Section({ title, text, list }) {
  const items = list ? lines(text) : null
  if (!text) return null
  return (
    <section className="mt-8">
      <h2 className="text-lg font-bold">{title}</h2>
      {list ? (
        <ul className="mt-3 space-y-2">
          {items.map((l, i) => <li key={i} className="flex gap-2.5 text-slate-600"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-600" />{l}</li>)}
        </ul>
      ) : <p className="prose-text mt-3">{text}</p>}
    </section>
  )
}

/** Detail page for a job or programme, with apply flow. */
export function OpportunityDetail({ kind, embedded = false }) {
  const cfg = KINDS[kind]
  const { slug } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [item, setItem] = useState(null)
  const [error, setError] = useState('')
  const [applying, setApplying] = useState(false)

  useEffect(() => {
    setItem(null); setError('')
    api.get(`${cfg.api}/${slug}`).then((r) => setItem(r.data)).catch((e) => setError(e.response?.status === 404 ? 'notfound' : errorMessage(e)))
  }, [slug, cfg.api, user?.id])

  useEffect(() => {
    if (item?.title) document.title = `${item.title} | ${ORG.name}`
  }, [item?.title])

  const back = embedded ? cfg.dashPath : cfg.publicPath

  if (error === 'notfound') {
    return <div className={embedded ? '' : 'container-x py-16'}><EmptyState title={`This ${cfg.noun} could not be found`} text="It may have been removed." action={<Link to={back} className="btn-primary">Browse all</Link>} /></div>
  }
  if (error) return <div className={embedded ? '' : 'container-x py-16'}><Alert>{error}</Alert></div>
  if (!item) return <PageLoader />

  const onApply = () => {
    if (!user) return navigate('/login', { state: { from: location } })
    setApplying(true)
  }

  const facts = kind === 'job'
    ? [
        [MapPin, 'Location', [item.city, item.country].filter(Boolean).join(', ')],
        [Briefcase, 'Category', item.category],
        [Clock, 'Job type', item.job_type],
        [Wallet, 'Salary', item.salary || 'To be discussed'],
        [Users, 'Vacancies', item.vacancies],
        [CalendarDays, 'Deadline', item.deadline ? formatDate(item.deadline) : 'Open until filled'],
      ]
    : [
        [Building2, 'Institution', item.institution],
        [MapPin, 'Location', [item.city, item.country].filter(Boolean).join(', ')],
        [GraduationCap, 'Level', item.level],
        [CalendarDays, 'Intake', item.intake || '—'],
        [Clock, 'Duration', item.duration || '—'],
        [Wallet, 'Tuition', item.tuition || '—'],
        [Award, 'Scholarship', item.scholarship_available ? 'Available' : 'Not available'],
        [Timer, 'Deadline', item.deadline ? formatDate(item.deadline) : 'Rolling admission'],
      ]

  const applyBox = (
    <div className="card p-6">
      {item.has_applied ? (
        <div className="text-center">
          <CheckCircle2 className="mx-auto size-10 text-emerald-600" />
          <p className="mt-2 font-semibold text-slate-900">You have applied</p>
          <p className="mt-1 text-sm text-slate-500">Track progress in your dashboard.</p>
          <Link to="/dashboard/applications" className="btn-outline mt-4 w-full">My applications</Link>
        </div>
      ) : user?.role === 'admin' ? (
        <Alert type="info">You are signed in as an administrator. Clients apply from their own accounts.</Alert>
      ) : item.is_accepting_applications ? (
        <>
          <p className="text-sm font-semibold text-slate-900">Interested in this {cfg.noun}?</p>
          <p className="mt-1 text-sm text-slate-500">{user ? 'Submit your application in under 5 minutes.' : 'Create a free account or log in to apply.'}</p>
          <button className="btn-gold mt-4 w-full" onClick={onApply}>Apply now</button>
          <p className="mt-3 text-center text-xs font-medium text-slate-500">{deadlineLabel(item.deadline)}</p>
        </>
      ) : (
        <Alert type="info">Applications for this {cfg.noun} are closed.</Alert>
      )}
    </div>
  )

  return (
    <div className={embedded ? '' : 'bg-slate-50 py-10 sm:py-14'}>
      <div className={embedded ? '' : 'container-x'}>
        <Link to={back} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline"><ArrowLeft className="size-4" />Back to {cfg.plural.toLowerCase()}</Link>
        <div className="mt-5 grid gap-8 lg:grid-cols-3">
          <article className="card p-6 sm:p-8 lg:col-span-2">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={item.is_accepting_applications ? 'open' : 'closed'} />
              {item.is_featured && <span className="rounded-full bg-gold-500/15 px-2.5 py-0.5 text-xs font-semibold text-gold-600">Featured</span>}
            </div>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">{item.title}</h1>
            <p className="mt-1 text-slate-500">{kind === 'job' ? item.employer : item.institution}</p>
            {item.summary && <p className="mt-4 text-lg text-slate-600">{item.summary}</p>}
            <Section title={kind === 'job' ? 'Job description' : 'About the programme'} text={item.description} />
            <Section title={kind === 'job' ? 'Requirements' : 'Entry requirements'} text={item.requirements} list />
            {kind === 'job' && <Section title="Benefits" text={item.benefits} list />}
          </article>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            {applyBox}
            <div className="card divide-y divide-slate-100">
              {facts.map(([Icon, label, value]) => (
                <div key={label} className="flex items-center gap-3 px-5 py-3.5">
                  <Icon className="size-5 shrink-0 text-brand-600" />
                  <span className="text-sm text-slate-500">{label}</span>
                  <span className="ml-auto text-right text-sm font-semibold text-slate-900">{value}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
      {applying && (
        <ApplyModal kind={kind} item={item} open={applying} onClose={() => setApplying(false)}
          onApplied={() => { setApplying(false); setItem({ ...item, has_applied: true }) }} />
      )}
    </div>
  )
}
