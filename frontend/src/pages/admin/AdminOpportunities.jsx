import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Plus, Search, Pencil, Trash2, ExternalLink, Star } from 'lucide-react'
import api, { errorMessage, fieldErrors } from '../../lib/api'
import { formatDate } from '../../lib/format'
import { useToast } from '../../context/ToastContext'
import { Alert, ConfirmDialog, EmptyState, Field, Modal, PageHeader, PageLoader, Pagination, Spinner, StatusBadge } from '../../components/ui'

const CONFIG = {
  job: {
    api: '/admin/jobs', title: 'Jobs Abroad', noun: 'job', publicPath: '/jobs',
    subtitle: 'Post and manage overseas job vacancies.',
    blank: {
      title: '', employer: '', country: '', city: '', category: '', job_type: 'Full-time', salary: '', vacancies: 1,
      summary: '', description: '', requirements: '', benefits: '', deadline: '', status: 'open', is_featured: false,
    },
  },
  program: {
    api: '/admin/programs', title: 'Education Vacancies', noun: 'programme', publicPath: '/study-abroad',
    subtitle: 'Post and manage further education / study abroad opportunities.',
    blank: {
      title: '', institution: '', country: '', city: '', level: '', field_of_study: '', intake: '', duration: '', tuition: '',
      scholarship_available: false, summary: '', description: '', requirements: '', deadline: '', status: 'open', is_featured: false,
    },
  },
}

function OpportunityForm({ kind, initial, options, onSaved, onCancel }) {
  const cfg = CONFIG[kind]
  const toast = useToast()
  const [form, setForm] = useState(() => {
    const base = { ...cfg.blank }
    if (initial) for (const k of Object.keys(base)) base[k] = initial[k] ?? base[k]
    return base
  })
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true); setErrors({})
    const payload = { ...form, deadline: form.deadline || null }
    try {
      const res = initial ? await api.put(`${cfg.api}/${initial.id}`, payload) : await api.post(cfg.api, payload)
      toast(initial ? 'Changes saved.' : `${kind === 'job' ? 'Job' : 'Programme'} posted.`)
      onSaved(res.data)
    } catch (err) {
      setErrors(fieldErrors(err)); toast(errorMessage(err), 'error')
    } finally { setBusy(false) }
  }

  const input = (k, label, props = {}) => (
    <Field label={label} error={errors[k]} className={props.wide ? 'sm:col-span-2' : ''}>
      <input className={`input ${errors[k] ? 'input-error' : ''}`} value={form[k]} onChange={set(k)} {...props} wide={undefined} />
    </Field>
  )
  const area = (k, label, hint, rows = 'min-h-28') => (
    <Field label={label} error={errors[k]} hint={hint} className="sm:col-span-2">
      <textarea className={`input ${rows} ${errors[k] ? 'input-error' : ''}`} value={form[k]} onChange={set(k)} />
    </Field>
  )

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {input('title', kind === 'job' ? 'Job title *' : 'Programme title *', { required: true, wide: true })}
        {kind === 'job' ? input('employer', 'Employer / company') : input('institution', 'Institution *', { required: true })}
        {kind === 'job' ? (
          <Field label="Category *" error={errors.category}>
            <input className="input" list="job-categories" value={form.category} onChange={set('category')} required />
            <datalist id="job-categories">{(options?.job_categories || []).map((c) => <option key={c} value={c} />)}</datalist>
          </Field>
        ) : (
          <Field label="Level *" error={errors.level}>
            <select className="input" value={form.level} onChange={set('level')} required>
              <option value="">Select…</option>{(options?.education_levels || []).map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
        )}
        {input('country', 'Country *', { required: true })}
        {input('city', 'City')}
        {kind === 'job' ? <>
          <Field label="Job type *" error={errors.job_type}>
            <select className="input" value={form.job_type} onChange={set('job_type')}>{(options?.job_types || ['Full-time']).map((t) => <option key={t}>{t}</option>)}</select>
          </Field>
          {input('salary', 'Salary', { placeholder: 'e.g. AED 2,000 / month' })}
          {input('vacancies', 'Vacancies *', { type: 'number', min: 1, required: true })}
        </> : <>
          {input('field_of_study', 'Field of study')}
          {input('intake', 'Intake', { placeholder: 'e.g. September 2027' })}
          {input('duration', 'Duration', { placeholder: 'e.g. 2 years' })}
          {input('tuition', 'Tuition / fees')}
        </>}
        {input('deadline', 'Application deadline', { type: 'date' })}
        <Field label="Status *" error={errors.status} hint="Drafts are hidden from the public site.">
          <select className="input" value={form.status} onChange={set('status')}>
            <option value="open">Open: accepting applications</option><option value="closed">Closed</option><option value="draft">Draft (hidden)</option>
          </select>
        </Field>
        {area('summary', 'Short summary', 'One or two sentences shown on listing cards.', 'min-h-20')}
        {area('description', 'Full description *', null, 'min-h-36')}
        {area('requirements', 'Requirements', 'One requirement per line.')}
        {kind === 'job' && area('benefits', 'Benefits', 'One benefit per line.')}
      </div>
      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
          <input type="checkbox" className="size-4 accent-brand-700" checked={form.is_featured} onChange={set('is_featured')} />Feature on home page
        </label>
        {kind === 'program' && (
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <input type="checkbox" className="size-4 accent-brand-700" checked={form.scholarship_available} onChange={set('scholarship_available')} />Scholarship available
          </label>
        )}
      </div>
      <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
        <button type="button" className="btn-outline" onClick={onCancel}>Cancel</button>
        <button className="btn-primary" disabled={busy}>{busy && <Spinner className="size-4" />}{initial ? 'Save changes' : 'Publish'}</button>
      </div>
    </form>
  )
}

export default function AdminOpportunities({ kind }) {
  const cfg = CONFIG[kind]
  const toast = useToast()
  const [params, setParams] = useSearchParams()
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [options, setOptions] = useState(null)
  const [q, setQ] = useState('')
  const [editing, setEditing] = useState(null) // null | 'new' | item
  const [deleting, setDeleting] = useState(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => { api.get('/options').then((r) => setOptions(r.data)).catch(() => {}) }, [])

  useEffect(() => {
    if (params.get('new')) {
      setEditing('new')
      const n = new URLSearchParams(params); n.delete('new'); setParams(n, { replace: true })
    }
  }, [params, setParams])

  const load = () => {
    setError('')
    const p = Object.fromEntries(params); delete p.new
    api.get(cfg.api, { params: p }).then((r) => setData(r.data)).catch((e) => setError(errorMessage(e)))
  }
  useEffect(load, [params, cfg.api])

  const setFilter = (k, v) => { const n = new URLSearchParams(params); v ? n.set(k, v) : n.delete(k); n.delete('page'); setParams(n) }

  const remove = async () => {
    setBusy(true)
    try { await api.delete(`${cfg.api}/${deleting.id}`); toast('Deleted.'); setDeleting(null); load() }
    catch (e) { toast(errorMessage(e), 'error'); setDeleting(null) }
    finally { setBusy(false) }
  }

  const quickStatus = async (item, status) => {
    try { await api.put(`${cfg.api}/${item.id}`, { ...item, status }); toast(`Marked as ${status}.`); load() }
    catch (e) { toast(errorMessage(e), 'error') }
  }

  return (
    <>
      <PageHeader title={cfg.title} subtitle={cfg.subtitle}
        actions={<button className="btn-primary" onClick={() => setEditing('new')}><Plus className="size-4" />New {cfg.noun}</button>} />
      <div className="mb-5 flex flex-wrap gap-3">
        <form onSubmit={(e) => { e.preventDefault(); setFilter('q', q.trim()) }} className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input className="input w-64 pl-9" placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
        </form>
        <select className="input w-auto" value={params.get('status') || ''} onChange={(e) => setFilter('status', e.target.value)} aria-label="Status">
          <option value="">All statuses</option><option value="open">Open</option><option value="closed">Closed</option><option value="draft">Draft</option>
        </select>
      </div>

      {error && <Alert>{error}</Alert>}
      {!data && !error && <PageLoader />}
      {data && data.data.length === 0 && (
        <EmptyState title={`No ${cfg.noun}s yet`} text={`Post your first ${cfg.noun} to start receiving applications.`}
          action={<button className="btn-primary" onClick={() => setEditing('new')}><Plus className="size-4" />New {cfg.noun}</button>} />
      )}
      {data && data.data.length > 0 && (
        <>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <tr><th className="px-5 py-3">Title</th><th className="px-5 py-3">Location</th><th className="px-5 py-3">Deadline</th><th className="px-5 py-3">Applications</th><th className="px-5 py-3">Status</th><th className="px-5 py-3 text-right">Actions</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.data.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="px-5 py-4">
                        <p className="flex items-center gap-1.5 font-semibold text-slate-900">{item.title}{item.is_featured && <Star className="size-3.5 fill-gold-500 text-gold-500" aria-label="Featured" />}</p>
                        <p className="text-xs text-slate-500">{kind === 'job' ? `${item.category} · ${item.employer || '—'}` : `${item.level} · ${item.institution}`}</p>
                      </td>
                      <td className="px-5 py-4">{[item.city, item.country].filter(Boolean).join(', ')}</td>
                      <td className="px-5 py-4 whitespace-nowrap">{item.deadline ? formatDate(item.deadline) : '—'}</td>
                      <td className="px-5 py-4">
                        <Link to={`/admin/applications?type=${kind}&applicable_id=${item.id}`} className="font-semibold text-brand-700 hover:underline">{item.applications_count}</Link>
                      </td>
                      <td className="px-5 py-4">
                        <select className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs" value={item.status} onChange={(e) => quickStatus(item, e.target.value)} aria-label="Change status">
                          <option value="open">Open</option><option value="closed">Closed</option><option value="draft">Draft</option>
                        </select>
                        {item.status === 'open' && !item.is_accepting_applications && <p className="mt-1 text-[11px] text-red-600">Deadline passed</p>}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-1">
                          {item.status !== 'draft' && <a href={`${cfg.publicPath}/${item.slug}`} target="_blank" rel="noreferrer" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="View on site"><ExternalLink className="size-4" /></a>}
                          <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" onClick={() => setEditing(item)} aria-label="Edit"><Pencil className="size-4" /></button>
                          <button className="rounded-lg p-2 text-red-500 hover:bg-red-50" onClick={() => setDeleting(item)} aria-label="Delete"><Trash2 className="size-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Pagination meta={data} onPage={(p) => setFilter('page', String(p))} />
        </>
      )}

      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing === 'new' ? `New ${cfg.noun}` : `Edit ${cfg.noun}`} size="max-w-3xl">
        {editing && (
          <OpportunityForm kind={kind} options={options} initial={editing === 'new' ? null : editing}
            onCancel={() => setEditing(null)} onSaved={() => { setEditing(null); load() }} />
        )}
      </Modal>
      <ConfirmDialog open={!!deleting} title={`Delete ${cfg.noun}?`} busy={busy} onClose={() => setDeleting(null)} onConfirm={remove}
        message={`“${deleting?.title}” will be permanently deleted. Listings that already have applications cannot be deleted; close them instead.`} />
    </>
  )
}
