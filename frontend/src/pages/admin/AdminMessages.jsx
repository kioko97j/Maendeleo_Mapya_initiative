import { useEffect, useState } from 'react'
import { Mail, MailOpen, Trash2, Reply } from 'lucide-react'
import api, { errorMessage } from '../../lib/api'
import { formatDate } from '../../lib/format'
import { useToast } from '../../context/ToastContext'
import { Alert, ConfirmDialog, EmptyState, PageHeader, PageLoader, Pagination } from '../../components/ui'

export default function AdminMessages() {
  const toast = useToast()
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)
  const [unread, setUnread] = useState(false)
  const [expanded, setExpanded] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const [busy, setBusy] = useState(false)

  const load = () => api.get('/admin/messages', { params: { page, unread: unread ? 1 : undefined } }).then((r) => setData(r.data)).catch((e) => setError(errorMessage(e)))
  useEffect(() => { load() }, [page, unread]) // eslint-disable-line react-hooks/exhaustive-deps

  const toggleRead = async (m, is_read) => {
    try { await api.put(`/admin/messages/${m.id}`, { is_read }); load() } catch (e) { toast(errorMessage(e), 'error') }
  }

  const open = (m) => {
    setExpanded(expanded === m.id ? null : m.id)
    if (!m.is_read) toggleRead(m, true)
  }

  const remove = async () => {
    setBusy(true)
    try { await api.delete(`/admin/messages/${deleting.id}`); toast('Message deleted.'); setDeleting(null); load() }
    catch (e) { toast(errorMessage(e), 'error') } finally { setBusy(false) }
  }

  return (
    <>
      <PageHeader title="Contact Messages" subtitle="Enquiries sent through the website contact form." />
      <label className="mb-5 flex items-center gap-2 text-sm text-slate-600">
        <input type="checkbox" className="size-4 accent-brand-700" checked={unread} onChange={(e) => { setUnread(e.target.checked); setPage(1) }} />Show unread only
      </label>
      {error && <Alert>{error}</Alert>}
      {!data && !error && <PageLoader />}
      {data && data.data.length === 0 && <EmptyState icon={Mail} title="No messages" text="Messages from the contact form will appear here." />}
      {data && data.data.length > 0 && (
        <>
          <ul className="card divide-y divide-slate-100 overflow-hidden">
            {data.data.map((m) => (
              <li key={m.id} className={m.is_read ? '' : 'bg-brand-50/40'}>
                <button className="flex w-full items-start gap-4 px-5 py-4 text-left hover:bg-slate-50" onClick={() => open(m)} aria-expanded={expanded === m.id}>
                  {m.is_read ? <MailOpen className="mt-0.5 size-5 shrink-0 text-slate-400" /> : <Mail className="mt-0.5 size-5 shrink-0 text-brand-700" />}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className={`text-sm ${m.is_read ? 'text-slate-700' : 'font-bold text-slate-900'}`}>{m.name} <span className="font-normal text-slate-500">· {m.email}</span></p>
                      <p className="text-xs text-slate-500">{formatDate(m.created_at, { dateStyle: 'medium', timeStyle: 'short' })}</p>
                    </div>
                    <p className={`text-sm ${m.is_read ? 'text-slate-600' : 'font-semibold text-slate-800'}`}>{m.subject}</p>
                    {expanded !== m.id && <p className="truncate text-sm text-slate-500">{m.message}</p>}
                  </div>
                </button>
                {expanded === m.id && (
                  <div className="px-5 pb-5 pl-14">
                    <p className="prose-text text-sm">{m.message}</p>
                    {m.phone && <p className="mt-3 text-sm text-slate-600">Phone: <a href={`tel:${m.phone}`} className="font-medium text-brand-700">{m.phone}</a></p>}
                    <div className="mt-4 flex flex-wrap gap-2">
                      <a href={`mailto:${m.email}?subject=${encodeURIComponent('Re: ' + m.subject)}`} className="btn-primary btn-sm"><Reply className="size-4" />Reply by email</a>
                      <button className="btn-outline btn-sm" onClick={() => toggleRead(m, false)}>Mark unread</button>
                      <button className="btn-sm btn text-red-600 hover:bg-red-50" onClick={() => setDeleting(m)}><Trash2 className="size-4" />Delete</button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <Pagination meta={data} onPage={setPage} />
        </>
      )}
      <ConfirmDialog open={!!deleting} title="Delete message?" busy={busy} onClose={() => setDeleting(null)} onConfirm={remove} message="This message will be permanently deleted." />
    </>
  )
}
