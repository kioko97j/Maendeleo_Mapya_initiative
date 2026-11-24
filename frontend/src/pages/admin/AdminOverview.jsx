import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Users, Briefcase, GraduationCap, FileText, Mail, Plus } from 'lucide-react'
import api, { errorMessage } from '../../lib/api'
import { formatDate } from '../../lib/format'
import { Alert, PageHeader, PageLoader, StatCard, StatusBadge } from '../../components/ui'
import GroupedBarChart from '../../components/BarChart'

const STATUSES = ['pending', 'reviewing', 'shortlisted', 'accepted', 'rejected', 'withdrawn']

export default function AdminOverview() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => { api.get('/admin/dashboard').then((r) => setData(r.data)).catch((e) => setError(errorMessage(e))) }, [])

  if (error) return <Alert>{error}</Alert>
  if (!data) return <PageLoader />
  const t = data.totals

  return (
    <>
      <PageHeader title="Admin Dashboard" subtitle="Overview of opportunities, applicants and applications."
        actions={<>
          <Link to="/admin/jobs?new=1" className="btn-primary"><Plus className="size-4" />Post a job</Link>
          <Link to="/admin/programs?new=1" className="btn-outline"><Plus className="size-4" />Post education vacancy</Link>
        </>} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} label="Registered clients" value={t.clients} />
        <StatCard icon={Briefcase} label="Jobs posted" value={t.jobs} hint={`${t.open_jobs} accepting applications`} tone="gold" />
        <StatCard icon={GraduationCap} label="Education vacancies" value={t.programs} hint={`${t.open_programs} accepting applications`} tone="sky" />
        <StatCard icon={FileText} label="Applications" value={t.applications} hint={`${t.pending_applications} pending review`} tone="violet" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="card p-6 xl:col-span-2">
          <h2 className="font-bold">Applications per month</h2>
          <p className="mb-4 text-sm text-slate-500">Last 6 months</p>
          <GroupedBarChart title="Applications per month, jobs and education" data={data.applications_by_month}
            series={[{ key: 'jobs', label: 'Jobs', color: '#13834f' }, { key: 'programs', label: 'Education', color: '#0284c7' }]} />
        </div>
        <div className="card p-6">
          <h2 className="font-bold">Applications by status</h2>
          <ul className="mt-4 space-y-3">
            {STATUSES.map((s) => {
              const n = data.applications_by_status[s] || 0
              return (
                <li key={s}>
                  <Link to={`/admin/applications?status=${s}`} className="flex items-center justify-between rounded-lg px-2 py-1.5 hover:bg-slate-50">
                    <StatusBadge status={s} /><span className="text-sm font-bold text-slate-900">{n}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
          {t.unread_messages > 0 && (
            <Link to="/admin/messages" className="mt-5 flex items-center gap-3 rounded-xl bg-amber-50 p-3 text-sm font-medium text-amber-800 hover:bg-amber-100">
              <Mail className="size-5" />{t.unread_messages} unread contact {t.unread_messages === 1 ? 'message' : 'messages'}
            </Link>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="card overflow-hidden xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <h2 className="font-bold">Recent applications</h2>
            <Link to="/admin/applications" className="text-sm font-semibold text-brand-700 hover:underline">View all</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <tbody className="divide-y divide-slate-100">
                {data.recent_applications.length === 0 && <tr><td className="px-6 py-8 text-center text-slate-500">No applications yet.</td></tr>}
                {data.recent_applications.map((a) => (
                  <tr key={a.id} className="hover:bg-slate-50">
                    <td className="px-6 py-3"><p className="font-semibold text-slate-900">{a.user?.name}</p><p className="text-xs text-slate-500">{a.user?.email}</p></td>
                    <td className="px-6 py-3"><p className="text-slate-700">{a.applicable?.title}</p><p className="text-xs text-slate-500">{a.type === 'job' ? 'Job' : 'Education'} · {a.applicable?.country}</p></td>
                    <td className="px-6 py-3 whitespace-nowrap text-slate-500">{formatDate(a.created_at)}</td>
                    <td className="px-6 py-3"><StatusBadge status={a.status} /></td>
                    <td className="px-6 py-3 text-right"><Link to={`/admin/applications?open=${a.id}`} className="font-semibold text-brand-700 hover:underline">Review</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <h2 className="font-bold">New clients</h2>
            <Link to="/admin/users" className="text-sm font-semibold text-brand-700 hover:underline">View all</Link>
          </div>
          <ul className="divide-y divide-slate-100">
            {data.recent_clients.length === 0 && <li className="px-6 py-8 text-center text-sm text-slate-500">No clients yet.</li>}
            {data.recent_clients.map((u) => (
              <li key={u.id} className="px-6 py-3">
                <p className="text-sm font-semibold text-slate-900">{u.name}</p>
                <p className="text-xs text-slate-500">{u.email} · joined {formatDate(u.created_at)}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
