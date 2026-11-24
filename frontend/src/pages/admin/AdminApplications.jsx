import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search, Download, Mail, Phone, X } from 'lucide-react'
import api, { downloadFile, errorMessage } from '../../lib/api'
import { formatDate } from '../../lib/format'
import { useToast } from '../../context/ToastContext'
import { Alert, ConfirmDialog, EmptyState, Field, Modal, PageHeader, PageLoader, Pagination, Spinner, StatusBadge } from '../../components/ui'

const STATUSES = ['pending', 'reviewing', 'shortlisted', 'accepted', 'rejected', 'withdrawn']

function Detail({ id, onClose, onChanged }) {
  const toast = useToast()
  const [app, setApp] = useState(null)
  const [status, setStatus] = useState('')
  const [notes, setNotes] = useState('')
  const [busy, setBusy] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    api.get(`/admin/applications/${id}`).then((r) => { setApp(r.data); setStatus(r.data.status); setNotes(r.data.admin_notes || '') })
      .catch((e) => { toast(errorMessage(e), 'error'); onClose() })
  }, [id]) // eslint-disable-line react-hooks/exhaustive-deps

  const save = async () => {
    setBusy(true)
    try {
      const r = await api.put(`/admin/applications/${id}`, { status, admin_notes: notes })
      setApp(r.data); toast('Application updated.'); onChanged()
    } catch (e) { toast(errorMessage(e), 'error') } finally { setBusy(false) }
  }

  const remove = async () => {
    setBusy(true)
    try { await api.delete(`/admin/applications/${id}`); toast('Application deleted.'); onChanged(); onClose() }
    catch (e) { toast(errorMessage(e), 'error') } finally { setBusy(false) }
  }

  if (!app) return <PageLoader />
  const u = app.user || {}
  const o = app.applicable || {}

  return (
    <div className="space-y-6 text-sm">
      <div className="flex flex-wrap items-center gap-2"><StatusBadge status={app.status} /><span className="font-mono text-xs text-slate-500">{app.reference}</span><span className="text-xs text-slate-500">· Submitted {formatDate(app.created_at)}</span></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Applicant</p>
          <p className="mt-1 text-base font-bold text-slate-900">{u.name}</p>
          <p className="mt-1 flex items-center gap-1.5 text-slate-600"><Mail className="size-3.5" /><a href={`mailto:${u.email}`} className="hover:underline">{u.email}</a></p>
          {u.phone && <p className="flex items-center gap-1.5 text-slate-600"><Phone className="size-3.5" /><a href={`tel:${u.phone}`} className="hover:underline">{u.phone}</a></p>}
          <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
            {[['Nationality', u.nationality], ['County', u.county], ['DOB', u.date_of_birth && formatDate(u.date_of_birth)], ['Gender', u.gender],
              ['Passport', u.passport_number], ['Education', u.education_level], ['Profession', u.profession], ['Experience', u.years_of_experience != null ? `${u.years_of_experience} yrs` : null]]
              .map(([k, v]) => <div key={k}><dt className="text-slate-400">{k}</dt><dd className="font-medium text-slate-700">{v || '—'}</dd></div>)}
          </dl>
          <Link to={`/admin/users?open=${u.id}`} className="mt-3 inline-block text-xs font-semibold text-brand-700 hover:underline">Full profile →</Link>
        </div>
        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{app.type === 'job' ? 'Job' : 'Education programme'}</p>
          <p className="mt-1 text-base font-bold text-slate-900">{o.title}</p>
          <p className="text-slate-600">{o.employer || o.institution}</p>
          <p className="text-slate-600">{[o.city, o.country].filter(Boolean).join(', ')}</p>
          {app.has_cv && (
            <button className="btn-outline btn-sm mt-4" onClick={() => downloadFile(`/admin/applications/${app.id}/cv`, app.cv_original_name).catch((e) => toast(errorMessage(e), 'error'))}>
              <Download className="size-4" />{app.cv_original_name || 'Download CV'}
            </button>
          )}
        </div>
      </div>
      <div>
        <p className="font-semibold text-slate-900">{app.type === 'job' ? 'Cover letter' : 'Statement of purpose'}</p>
        <p className="prose-text mt-2 rounded-xl bg-slate-50 p-4">{app.cover_letter}</p>
      </div>
      <div className="rounded-xl border border-brand-200 bg-brand-50/50 p-4">
        <p className="font-semibold text-slate-900">Review decision</p>
        <div className="mt-3 grid gap-4 sm:grid-cols-3">
          <Field label="Status">
            <select className="input capitalize" value={status} onChange={(e) => setStatus(e.target.value)}>{STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}</select>
          </Field>
          <Field label="Internal notes" hint="Only visible to admins." className="sm:col-span-2">
            <textarea className="input min-h-20" value={notes} onChange={(e) => setNotes(e.target.value)} />
          </Field>
        </div>
        {app.reviewed_at && <p className="mt-2 text-xs text-slate-500">Last updated {formatDate(app.reviewed_at, { dateStyle: 'medium', timeStyle: 'short' })}</p>}
      </div>
      <div className="flex justify-between gap-3 border-t border-slate-100 pt-5">
        <button className="btn-ghost text-red-600" onClick={() => setDeleting(true)}>Delete</button>
        <div className="flex gap-3">
          <button className="btn-outline" onClick={onClose}>Close</button>
          <button className="btn-primary" onClick={save} disabled={busy}>{busy && <Spinner className="size-4" />}Save decision</button>
        </div>
      </div>
      <ConfirmDialog open={deleting} title="Delete application?" busy={busy} onClose={() => setDeleting(false)} onConfirm={remove}
        message="This permanently removes the application and its attached CV." />
    </div>
  )
}

export default function AdminApplications() {
  const [params, setParams] = useSearchParams()
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [q, setQ] = useState(params.get('q') || '')
  const openId = params.get('open')

  const load = () => {
    const p = Object.fromEntries(params); delete p.open
    api.get('/admin/applications', { params: p }).then((r) => setData(r.data)).catch((e) => setError(errorMessage(e)))
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(load, [params.toString().replace(/&?open=\d+/, '')])

  const setFilter = (k, v) => { const n = new URLSearchParams(params); v ? n.set(k, v) : n.delete(k); if (k !== 'page' && k !== 'open') n.delete('page'); setParams(n) }

  return (
    <>
      <PageHeader title="Applications" subtitle="Review job and education applications and update their status." />
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <form onSubmit={(e) => { e.preventDefault(); setFilter('q', q.trim()) }} className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input className="input w-72 pl-9" placeholder="Name, email or reference…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
        </form>
        <select className="input w-auto" value={params.get('type') || ''} onChange={(e) => { const n = new URLSearchParams(params); e.target.value ? n.set('type', e.target.value) : n.delete('type'); n.delete('applicable_id'); n.delete('page'); setParams(n) }} aria-label="Type">
          <option value="">Jobs & education</option><option value="job">Jobs only</option><option value="program">Education only</option>
        </select>
        <select className="input w-auto capitalize" value={params.get('status') || ''} onChange={(e) => setFilter('status', e.target.value)} aria-label="Status">
          <option value="">All statuses</option>{STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        {params.get('applicable_id') && (
          <button className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700" onClick={() => setFilter('applicable_id', '')}>
            Filtered to one listing <X className="size-3.5" />
          </button>
        )}
      </div>

      {error && <Alert>{error}</Alert>}
      {!data && !error && <PageLoader />}
      {data && data.data.length === 0 && <EmptyState title="No applications found" text="Applications from clients will appear here." />}
      {data && data.data.length > 0 && (
        <>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <tr><th className="px-5 py-3">Applicant</th><th className="px-5 py-3">Applied for</th><th className="px-5 py-3">Reference</th><th className="px-5 py-3">Date</th><th className="px-5 py-3">Status</th><th className="px-5 py-3" /></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.data.map((a) => (
                    <tr key={a.id} className="cursor-pointer hover:bg-slate-50" onClick={() => setFilter('open', String(a.id))}>
                      <td className="px-5 py-4"><p className="font-semibold text-slate-900">{a.user?.name}</p><p className="text-xs text-slate-500">{a.user?.email}</p></td>
                      <td className="px-5 py-4"><p className="text-slate-800">{a.applicable?.title}</p><p className="text-xs text-slate-500">{a.type === 'job' ? 'Job' : 'Education'} · {a.applicable?.country}</p></td>
                      <td className="px-5 py-4 font-mono text-xs">{a.reference}</td>
                      <td className="px-5 py-4 whitespace-nowrap">{formatDate(a.created_at)}</td>
                      <td className="px-5 py-4"><StatusBadge status={a.status} /></td>
                      <td className="px-5 py-4 text-right"><span className="font-semibold text-brand-700">Review</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Pagination meta={data} onPage={(p) => setFilter('page', String(p))} />
        </>
      )}

      <Modal open={!!openId} onClose={() => setFilter('open', '')} title="Application review" size="max-w-3xl">
        {openId && <Detail id={openId} onClose={() => setFilter('open', '')} onChanged={load} />}
      </Modal>
    </>
  )
}
