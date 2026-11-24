import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Briefcase, GraduationCap, FileText, Clock, CheckCircle2, ArrowRight, Download, Upload, UserCircle, KeyRound, Inbox,
} from 'lucide-react'
import api, { downloadFile, errorMessage, fieldErrors } from '../../lib/api'
import { formatDate } from '../../lib/format'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { OpportunityDetail, OpportunityList } from '../../components/opportunities'
import {
  Alert, ConfirmDialog, EmptyState, Field, Modal, PageHeader, PageLoader, Pagination, Spinner, StatCard, StatusBadge,
} from '../../components/ui'

const STATUS_HELP = {
  pending: 'Received. Our team will review it soon.',
  reviewing: 'Our team is reviewing your application.',
  shortlisted: 'Good news! You have been shortlisted. We will contact you with next steps.',
  accepted: 'Congratulations! You have been accepted. We will guide you through the next steps.',
  rejected: 'Unfortunately this application was not successful. Keep applying!',
  withdrawn: 'You withdrew this application.',
}

function opportunityLink(app) {
  if (!app.applicable) return null
  return app.type === 'job' ? `/dashboard/jobs/${app.applicable.slug}` : `/dashboard/programs/${app.applicable.slug}`
}

export function ClientOverview() {
  const { user } = useAuth()
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => { api.get('/my/dashboard').then((r) => setData(r.data)).catch((e) => setError(errorMessage(e))) }, [])

  if (error) return <Alert>{error}</Alert>
  if (!data) return <PageLoader />

  const active = (data.by_status.pending || 0) + (data.by_status.reviewing || 0) + (data.by_status.shortlisted || 0)

  return (
    <>
      <PageHeader title={`Welcome, ${user.name.split(' ')[0]} 👋`} subtitle="Here is a summary of your applications." />

      {data.profile_complete < 100 && (
        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:flex-row sm:items-center">
          <div className="flex-1">
            <p className="font-semibold text-slate-900">Your profile is {data.profile_complete}% complete</p>
            <p className="text-sm text-slate-600">A complete profile and an uploaded CV make your applications stronger and faster to submit.</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-amber-100"><div className="h-full rounded-full bg-gold-500" style={{ width: `${data.profile_complete}%` }} /></div>
          </div>
          <Link to="/dashboard/profile" className="btn-gold">Complete profile</Link>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FileText} label="Total applications" value={data.total} />
        <StatCard icon={Clock} label="In progress" value={active} tone="sky" />
        <StatCard icon={CheckCircle2} label="Accepted" value={data.by_status.accepted || 0} tone="violet" />
        <StatCard icon={Briefcase} label="Jobs / Education" value={`${data.jobs} / ${data.programs}`} tone="gold" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <h2 className="font-bold">Recent applications</h2>
            <Link to="/dashboard/applications" className="text-sm font-semibold text-brand-700 hover:underline">View all</Link>
          </div>
          {data.recent.length === 0 ? (
            <div className="p-6"><EmptyState title="No applications yet" text="Browse opportunities and submit your first application." /></div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {data.recent.map((a) => (
                <li key={a.id} className="flex items-center gap-4 px-6 py-4">
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${a.type === 'job' ? 'bg-brand-50 text-brand-700' : 'bg-sky-50 text-sky-700'}`}>
                    {a.type === 'job' ? <Briefcase className="size-5" /> : <GraduationCap className="size-5" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-slate-900">{a.applicable?.title || 'Removed opportunity'}</p>
                    <p className="text-xs text-slate-500">{a.applicable?.country} · Applied {formatDate(a.created_at)}</p>
                  </div>
                  <StatusBadge status={a.status} />
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="space-y-4">
          <Link to="/dashboard/jobs" className="card group flex items-center gap-4 p-5 hover:border-brand-300">
            <span className="grid size-12 place-items-center rounded-xl bg-brand-700 text-white"><Briefcase className="size-6" /></span>
            <div className="flex-1"><p className="font-bold">Find jobs abroad</p><p className="text-sm text-slate-500">Browse open vacancies</p></div>
            <ArrowRight className="size-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-brand-700" />
          </Link>
          <Link to="/dashboard/programs" className="card group flex items-center gap-4 p-5 hover:border-brand-300">
            <span className="grid size-12 place-items-center rounded-xl bg-sky-600 text-white"><GraduationCap className="size-6" /></span>
            <div className="flex-1"><p className="font-bold">Further education</p><p className="text-sm text-slate-500">Study abroad programmes</p></div>
            <ArrowRight className="size-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-brand-700" />
          </Link>
          <Link to="/dashboard/profile" className="card group flex items-center gap-4 p-5 hover:border-brand-300">
            <span className="grid size-12 place-items-center rounded-xl bg-gold-500 text-brand-950"><Upload className="size-6" /></span>
            <div className="flex-1"><p className="font-bold">{user.has_cv ? 'Update your CV' : 'Upload your CV'}</p><p className="text-sm text-slate-500">Reuse it in every application</p></div>
            <ArrowRight className="size-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-brand-700" />
          </Link>
        </div>
      </div>
    </>
  )
}

export function MyApplications() {
  const toast = useToast()
  const [params, setParams] = useSearchParams()
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [viewing, setViewing] = useState(null)
  const [withdrawing, setWithdrawing] = useState(null)
  const [busy, setBusy] = useState(false)

  const load = () => {
    setData(null)
    api.get('/my/applications', { params: Object.fromEntries(params) }).then((r) => setData(r.data)).catch((e) => setError(errorMessage(e)))
  }
  useEffect(load, [params])

  const setFilter = (k, v) => { const n = new URLSearchParams(params); v ? n.set(k, v) : n.delete(k); n.delete('page'); setParams(n) }

  const withdraw = async () => {
    setBusy(true)
    try {
      await api.post(`/my/applications/${withdrawing.id}/withdraw`)
      toast('Application withdrawn.')
      setWithdrawing(null); setViewing(null); load()
    } catch (e) { toast(errorMessage(e), 'error') } finally { setBusy(false) }
  }

  return (
    <>
      <PageHeader title="My Applications" subtitle="Track the progress of every application you have submitted." />
      <div className="mb-5 flex flex-wrap gap-3">
        <select className="input w-auto" value={params.get('type') || ''} onChange={(e) => setFilter('type', e.target.value)} aria-label="Type">
          <option value="">All types</option><option value="job">Jobs</option><option value="program">Education</option>
        </select>
        <select className="input w-auto" value={params.get('status') || ''} onChange={(e) => setFilter('status', e.target.value)} aria-label="Status">
          <option value="">All statuses</option>
          {Object.keys(STATUS_HELP).map((s) => <option key={s} value={s} className="capitalize">{s}</option>)}
        </select>
      </div>
      {error && <Alert>{error}</Alert>}
      {!data && !error && <PageLoader />}
      {data && data.data.length === 0 && (
        <EmptyState icon={Inbox} title="No applications found" text="When you apply for a job or programme it will appear here."
          action={<div className="flex gap-2"><Link to="/dashboard/jobs" className="btn-primary">Find jobs</Link><Link to="/dashboard/programs" className="btn-outline">Study abroad</Link></div>} />
      )}
      {data && data.data.length > 0 && (
        <>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <tr><th className="px-5 py-3">Opportunity</th><th className="px-5 py-3">Type</th><th className="px-5 py-3">Reference</th><th className="px-5 py-3">Applied</th><th className="px-5 py-3">Status</th><th className="px-5 py-3" /></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.data.map((a) => (
                    <tr key={a.id} className="hover:bg-slate-50">
                      <td className="px-5 py-4"><p className="font-semibold text-slate-900">{a.applicable?.title || 'Removed opportunity'}</p><p className="text-xs text-slate-500">{a.applicable?.country}</p></td>
                      <td className="px-5 py-4">{a.type === 'job' ? 'Job' : 'Education'}</td>
                      <td className="px-5 py-4 font-mono text-xs">{a.reference}</td>
                      <td className="px-5 py-4 whitespace-nowrap">{formatDate(a.created_at)}</td>
                      <td className="px-5 py-4"><StatusBadge status={a.status} /></td>
                      <td className="px-5 py-4 text-right"><button className="btn-outline btn-sm" onClick={() => setViewing(a)}>Details</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Pagination meta={data} onPage={(p) => { const n = new URLSearchParams(params); n.set('page', p); setParams(n) }} />
        </>
      )}

      <Modal open={!!viewing} onClose={() => setViewing(null)} title="Application details">
        {viewing && (
          <div className="space-y-5 text-sm">
            <div>
              <p className="text-lg font-bold text-slate-900">{viewing.applicable?.title}</p>
              <p className="text-slate-500">{viewing.applicable?.employer || viewing.applicable?.institution} · {viewing.applicable?.country}</p>
              {opportunityLink(viewing) && <Link to={opportunityLink(viewing)} className="mt-1 inline-block font-semibold text-brand-700 hover:underline">View listing</Link>}
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <div className="flex items-center gap-2"><StatusBadge status={viewing.status} /><span className="font-mono text-xs text-slate-500">{viewing.reference}</span></div>
              <p className="mt-2 text-slate-600">{STATUS_HELP[viewing.status]}</p>
            </div>
            <div><p className="font-semibold text-slate-900">Your {viewing.type === 'job' ? 'cover letter' : 'statement'}</p><p className="prose-text mt-1">{viewing.cover_letter}</p></div>
            {viewing.has_cv && (
              <button className="btn-outline btn-sm" onClick={() => downloadFile(`/my/applications/${viewing.id}/cv`, viewing.cv_original_name).catch((e) => toast(errorMessage(e), 'error'))}>
                <Download className="size-4" />{viewing.cv_original_name || 'Download CV'}
              </button>
            )}
            {['pending', 'reviewing'].includes(viewing.status) && (
              <div className="border-t border-slate-100 pt-4"><button className="btn-danger btn-sm" onClick={() => setWithdrawing(viewing)}>Withdraw application</button></div>
            )}
          </div>
        )}
      </Modal>
      <ConfirmDialog open={!!withdrawing} title="Withdraw application?" confirmLabel="Withdraw" busy={busy}
        message="Once withdrawn you cannot re-apply for this opportunity. Are you sure?" onClose={() => setWithdrawing(null)} onConfirm={withdraw} />
    </>
  )
}

export function Profile() {
  const { user, setUser } = useAuth()
  const toast = useToast()
  const pick = (u) => ({
    name: u.name || '', email: u.email || '', phone: u.phone || '', date_of_birth: u.date_of_birth || '', gender: u.gender || '',
    nationality: u.nationality || '', county: u.county || '', passport_number: u.passport_number || '', education_level: u.education_level || '',
    profession: u.profession || '', years_of_experience: u.years_of_experience ?? '', bio: u.bio || '',
  })
  const [form, setForm] = useState(pick(user))
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [cvBusy, setCvBusy] = useState(false)
  const [pw, setPw] = useState({ current_password: '', password: '', password_confirmation: '' })
  const [pwErrors, setPwErrors] = useState({})
  const [pwBusy, setPwBusy] = useState(false)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const save = async (e) => {
    e.preventDefault()
    setBusy(true); setErrors({})
    try {
      const res = await api.put('/profile', { ...form, years_of_experience: form.years_of_experience === '' ? null : form.years_of_experience })
      setUser(res.data); toast('Profile saved.')
    } catch (err) { setErrors(fieldErrors(err)); toast(errorMessage(err), 'error') } finally { setBusy(false) }
  }

  const uploadCv = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setCvBusy(true)
    const fd = new FormData(); fd.append('cv', file)
    try {
      const res = await api.post('/profile/cv', fd)
      setUser(res.data); toast('CV uploaded.')
    } catch (err) { toast(errorMessage(err), 'error') } finally { setCvBusy(false); e.target.value = '' }
  }

  const changePassword = async (e) => {
    e.preventDefault()
    setPwBusy(true); setPwErrors({})
    try {
      await api.put('/profile/password', pw)
      setPw({ current_password: '', password: '', password_confirmation: '' }); toast('Password changed.')
    } catch (err) { setPwErrors(fieldErrors(err)); toast(errorMessage(err), 'error') } finally { setPwBusy(false) }
  }

  const isAdmin = user.role === 'admin'

  return (
    <>
      <PageHeader title="My Profile" subtitle={isAdmin ? 'Your account details.' : 'Keep your details up to date. Employers and institutions see this information when you apply.'} />
      <div className="grid gap-6 xl:grid-cols-3">
        <form onSubmit={save} className="card p-6 xl:col-span-2">
          <h2 className="mb-5 flex items-center gap-2 font-bold"><UserCircle className="size-5 text-brand-600" />Personal details</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" error={errors.name}><input className="input" value={form.name} onChange={set('name')} required /></Field>
            <Field label="Email" error={errors.email}><input type="email" className="input" value={form.email} onChange={set('email')} required /></Field>
            <Field label="Phone" error={errors.phone}><input className="input" value={form.phone} onChange={set('phone')} required={!isAdmin} /></Field>
            {!isAdmin && <>
              <Field label="Date of birth" error={errors.date_of_birth}><input type="date" className="input" value={form.date_of_birth} onChange={set('date_of_birth')} /></Field>
              <Field label="Gender" error={errors.gender}>
                <select className="input" value={form.gender} onChange={set('gender')}><option value="">Select…</option><option>Female</option><option>Male</option><option>Prefer not to say</option></select>
              </Field>
              <Field label="Nationality" error={errors.nationality}><input className="input" value={form.nationality} onChange={set('nationality')} placeholder="e.g. Kenyan" /></Field>
              <Field label="County / Region" error={errors.county}><input className="input" value={form.county} onChange={set('county')} /></Field>
              <Field label="Passport number" error={errors.passport_number} hint="Leave blank if you don't have one yet."><input className="input" value={form.passport_number} onChange={set('passport_number')} /></Field>
              <Field label="Highest education level" error={errors.education_level}>
                <select className="input" value={form.education_level} onChange={set('education_level')}>
                  <option value="">Select…</option>
                  {['Primary', 'Secondary (KCSE)', 'Certificate', 'Diploma', "Bachelor's degree", "Master's degree", 'PhD'].map((l) => <option key={l}>{l}</option>)}
                </select>
              </Field>
              <Field label="Profession / Trade" error={errors.profession}><input className="input" value={form.profession} onChange={set('profession')} placeholder="e.g. Nurse, Electrician" /></Field>
              <Field label="Years of experience" error={errors.years_of_experience}><input type="number" min="0" max="60" className="input" value={form.years_of_experience} onChange={set('years_of_experience')} /></Field>
              <Field label="About you" error={errors.bio} className="sm:col-span-2"><textarea className="input min-h-28" value={form.bio} onChange={set('bio')} placeholder="A short summary of your skills and goals" /></Field>
            </>}
          </div>
          <div className="mt-6 flex justify-end"><button className="btn-primary" disabled={busy}>{busy && <Spinner className="size-4" />}Save changes</button></div>
        </form>

        <div className="space-y-6">
          {!isAdmin && (
            <div className="card p-6">
              <h2 className="mb-4 flex items-center gap-2 font-bold"><FileText className="size-5 text-brand-600" />CV / Résumé</h2>
              {user.has_cv ? (
                <div className="flex items-center gap-3 rounded-xl bg-brand-50 p-4">
                  <FileText className="size-8 text-brand-700" />
                  <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-slate-900">{user.cv_original_name}</p><p className="text-xs text-slate-500">Used for quick applications</p></div>
                  <button className="rounded-lg p-2 text-brand-700 hover:bg-brand-100" aria-label="Download CV"
                    onClick={() => downloadFile('/profile/cv', user.cv_original_name).catch((e) => toast(errorMessage(e), 'error'))}><Download className="size-5" /></button>
                </div>
              ) : <Alert type="info">You have not uploaded a CV yet.</Alert>}
              <label className="btn-outline mt-4 w-full cursor-pointer">
                {cvBusy ? <Spinner className="size-4" /> : <Upload className="size-4" />}{user.has_cv ? 'Replace CV' : 'Upload CV'}
                <input type="file" accept=".pdf,.doc,.docx" className="sr-only" onChange={uploadCv} disabled={cvBusy} />
              </label>
              <p className="mt-2 text-center text-xs text-slate-500">PDF, DOC or DOCX, max 5 MB</p>
            </div>
          )}
          <form onSubmit={changePassword} className="card space-y-4 p-6">
            <h2 className="flex items-center gap-2 font-bold"><KeyRound className="size-5 text-brand-600" />Change password</h2>
            <Field label="Current password" error={pwErrors.current_password}><input type="password" className="input" autoComplete="current-password" value={pw.current_password} onChange={(e) => setPw({ ...pw, current_password: e.target.value })} required /></Field>
            <Field label="New password" error={pwErrors.password}><input type="password" className="input" autoComplete="new-password" value={pw.password} onChange={(e) => setPw({ ...pw, password: e.target.value })} required minLength={8} /></Field>
            <Field label="Confirm new password"><input type="password" className="input" autoComplete="new-password" value={pw.password_confirmation} onChange={(e) => setPw({ ...pw, password_confirmation: e.target.value })} required /></Field>
            <button className="btn-primary w-full" disabled={pwBusy}>{pwBusy && <Spinner className="size-4" />}Update password</button>
          </form>
        </div>
      </div>
    </>
  )
}

export const ClientJobs = () => <><PageHeader title="Jobs Abroad" subtitle="Find and apply for verified jobs overseas." /><OpportunityList kind="job" embedded /></>
export const ClientPrograms = () => <><PageHeader title="Further Education" subtitle="Find and apply for study programmes abroad." /><OpportunityList kind="program" embedded /></>
export const ClientJobDetail = () => <OpportunityDetail kind="job" embedded />
export const ClientProgramDetail = () => <OpportunityDetail kind="program" embedded />
