import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search, UserPlus, Download, ShieldCheck, Ban, CheckCircle2, Trash2 } from 'lucide-react'
import api, { downloadFile, errorMessage, fieldErrors } from '../../lib/api'
import { formatDate, initials } from '../../lib/format'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { Alert, ConfirmDialog, EmptyState, Field, Modal, PageHeader, PageLoader, Pagination, Spinner, StatusBadge } from '../../components/ui'

function UserDetail({ id, onChanged, onClose }) {
  const { user: me } = useAuth()
  const toast = useToast()
  const [u, setU] = useState(null)
  const [busy, setBusy] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const load = () => api.get(`/admin/users/${id}`).then((r) => setU(r.data)).catch((e) => { toast(errorMessage(e), 'error'); onClose() })
  useEffect(() => { load() }, [id]) // eslint-disable-line react-hooks/exhaustive-deps

  const update = async (payload, msg) => {
    setBusy(true)
    try { await api.put(`/admin/users/${id}`, payload); toast(msg); load(); onChanged() }
    catch (e) { toast(errorMessage(e), 'error') } finally { setBusy(false) }
  }

  const remove = async () => {
    setBusy(true)
    try { await api.delete(`/admin/users/${id}`); toast('User deleted.'); onChanged(); onClose() }
    catch (e) { toast(errorMessage(e), 'error') } finally { setBusy(false) }
  }

  if (!u) return <PageLoader />
  const self = u.id === me.id

  return (
    <div className="space-y-6 text-sm">
      <div className="flex items-center gap-4">
        <span className="grid size-14 place-items-center rounded-full bg-brand-100 text-lg font-bold text-brand-800">{initials(u.name)}</span>
        <div className="flex-1">
          <p className="text-lg font-bold text-slate-900">{u.name}</p>
          <p className="text-slate-500">{u.email} · {u.phone || 'no phone'}</p>
          <div className="mt-1 flex gap-2">
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold capitalize text-slate-700">{u.role}</span>
            {!u.is_active && <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700">Deactivated</span>}
          </div>
        </div>
      </div>
      {u.role === 'client' && (
        <>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 rounded-xl border border-slate-200 p-4 sm:grid-cols-3">
            {[['Date of birth', u.date_of_birth && formatDate(u.date_of_birth)], ['Gender', u.gender], ['Nationality', u.nationality], ['County', u.county],
              ['Passport no.', u.passport_number], ['Education', u.education_level], ['Profession', u.profession],
              ['Experience', u.years_of_experience != null ? `${u.years_of_experience} years` : null], ['Joined', formatDate(u.created_at)]]
              .map(([k, v]) => <div key={k}><dt className="text-xs text-slate-400">{k}</dt><dd className="font-medium text-slate-800">{v || '—'}</dd></div>)}
          </dl>
          {u.bio && <p className="prose-text rounded-xl bg-slate-50 p-4">{u.bio}</p>}
          {u.has_cv && (
            <button className="btn-outline btn-sm" onClick={() => downloadFile(`/admin/users/${u.id}/cv`, u.cv_original_name).catch((e) => toast(errorMessage(e), 'error'))}>
              <Download className="size-4" />Profile CV: {u.cv_original_name}
            </button>
          )}
          <div>
            <p className="mb-2 font-semibold text-slate-900">Applications ({u.applications.length})</p>
            {u.applications.length === 0 ? <p className="text-slate-500">No applications yet.</p> : (
              <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200">
                {u.applications.map((a) => (
                  <li key={a.id} className="flex items-center gap-3 px-4 py-3">
                    <div className="flex-1"><p className="font-medium text-slate-900">{a.applicable?.title}</p><p className="text-xs text-slate-500">{a.type === 'job' ? 'Job' : 'Education'} · {formatDate(a.created_at)}</p></div>
                    <StatusBadge status={a.status} />
                    <Link to={`/admin/applications?open=${a.id}`} className="text-xs font-semibold text-brand-700 hover:underline">Review</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
      {!self && (
        <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-5">
          {u.is_active
            ? <button className="btn-outline btn-sm" disabled={busy} onClick={() => update({ is_active: false }, 'Account deactivated.')}><Ban className="size-4" />Deactivate</button>
            : <button className="btn-outline btn-sm" disabled={busy} onClick={() => update({ is_active: true }, 'Account activated.')}><CheckCircle2 className="size-4" />Activate</button>}
          {u.role === 'client'
            ? <button className="btn-outline btn-sm" disabled={busy} onClick={() => update({ role: 'admin' }, 'User is now an admin.')}><ShieldCheck className="size-4" />Make admin</button>
            : <button className="btn-outline btn-sm" disabled={busy} onClick={() => update({ role: 'client' }, 'Admin rights removed.')}><ShieldCheck className="size-4" />Remove admin rights</button>}
          <button className="btn-sm btn ml-auto text-red-600 hover:bg-red-50" onClick={() => setDeleting(true)}><Trash2 className="size-4" />Delete</button>
        </div>
      )}
      <ConfirmDialog open={deleting} title="Delete user?" busy={busy} onClose={() => setDeleting(false)} onConfirm={remove}
        message="This permanently deletes the account, all of its applications and uploaded CVs." />
    </div>
  )
}

function NewAdmin({ onDone }) {
  const toast = useToast()
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' })
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setErrors({})
    try { await api.post('/admin/users', form); toast('Admin account created.'); onDone() }
    catch (err) { setErrors(fieldErrors(err)); toast(errorMessage(err), 'error') } finally { setBusy(false) }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <Alert type="info">Admins can post jobs and education vacancies and review all applications.</Alert>
      <Field label="Full name" error={errors.name}><input className="input" value={form.name} onChange={set('name')} required /></Field>
      <Field label="Email" error={errors.email}><input type="email" className="input" value={form.email} onChange={set('email')} required /></Field>
      <Field label="Phone" error={errors.phone}><input className="input" value={form.phone} onChange={set('phone')} /></Field>
      <Field label="Temporary password" error={errors.password} hint="Share it securely; they can change it from their profile."><input type="text" className="input" value={form.password} onChange={set('password')} required minLength={8} /></Field>
      <div className="flex justify-end"><button className="btn-primary" disabled={busy}>{busy && <Spinner className="size-4" />}Create admin</button></div>
    </form>
  )
}

export default function AdminUsers() {
  const [params, setParams] = useSearchParams()
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [q, setQ] = useState('')
  const [adding, setAdding] = useState(false)
  const openId = params.get('open')

  const load = () => {
    const p = Object.fromEntries(params); delete p.open
    api.get('/admin/users', { params: p }).then((r) => setData(r.data)).catch((e) => setError(errorMessage(e)))
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(load, [params.toString().replace(/&?open=\d+/, '')])

  const setFilter = (k, v) => { const n = new URLSearchParams(params); v ? n.set(k, v) : n.delete(k); if (k !== 'page' && k !== 'open') n.delete('page'); setParams(n) }

  return (
    <>
      <PageHeader title="Users" subtitle="Registered clients and administrators."
        actions={<button className="btn-primary" onClick={() => setAdding(true)}><UserPlus className="size-4" />Add admin</button>} />
      <div className="mb-5 flex flex-wrap gap-3">
        <form onSubmit={(e) => { e.preventDefault(); setFilter('q', q.trim()) }} className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input className="input w-72 pl-9" placeholder="Name, email or phone…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
        </form>
        <select className="input w-auto" value={params.get('role') || ''} onChange={(e) => setFilter('role', e.target.value)} aria-label="Role">
          <option value="">All users</option><option value="client">Clients</option><option value="admin">Admins</option>
        </select>
      </div>
      {error && <Alert>{error}</Alert>}
      {!data && !error && <PageLoader />}
      {data && data.data.length === 0 && <EmptyState title="No users found" />}
      {data && data.data.length > 0 && (
        <>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <tr><th className="px-5 py-3">Name</th><th className="px-5 py-3">Phone</th><th className="px-5 py-3">Role</th><th className="px-5 py-3">Applications</th><th className="px-5 py-3">Joined</th><th className="px-5 py-3" /></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.data.map((u) => (
                    <tr key={u.id} className="cursor-pointer hover:bg-slate-50" onClick={() => setFilter('open', String(u.id))}>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <span className="grid size-9 place-items-center rounded-full bg-brand-100 text-xs font-bold text-brand-800">{initials(u.name)}</span>
                          <div><p className="font-semibold text-slate-900">{u.name}{!u.is_active && <span className="ml-2 text-xs font-semibold text-red-600">(deactivated)</span>}</p><p className="text-xs text-slate-500">{u.email}</p></div>
                        </div>
                      </td>
                      <td className="px-5 py-4">{u.phone || '—'}</td>
                      <td className="px-5 py-4 capitalize">{u.role}</td>
                      <td className="px-5 py-4">{u.applications_count}</td>
                      <td className="px-5 py-4 whitespace-nowrap">{formatDate(u.created_at)}</td>
                      <td className="px-5 py-4 text-right font-semibold text-brand-700">View</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Pagination meta={data} onPage={(p) => setFilter('page', String(p))} />
        </>
      )}
      <Modal open={!!openId} onClose={() => setFilter('open', '')} title="User details" size="max-w-2xl">
        {openId && <UserDetail id={openId} onClose={() => setFilter('open', '')} onChanged={load} />}
      </Modal>
      <Modal open={adding} onClose={() => setAdding(false)} title="Add administrator">
        {adding && <NewAdmin onDone={() => { setAdding(false); load() }} />}
      </Modal>
    </>
  )
}
