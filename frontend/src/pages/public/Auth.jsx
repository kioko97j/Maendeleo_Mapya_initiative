import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Briefcase, GraduationCap, LineChart } from 'lucide-react'
import { useAuth, homeFor } from '../../context/AuthContext'
import { errorMessage, fieldErrors } from '../../lib/api'
import { Alert, Field, Logo, Spinner, ThemeToggle } from '../../components/ui'

function AuthShell({ title, subtitle, children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2" data-motion-page>
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-20">
        <div className="mx-auto w-full max-w-md">
          <div className="flex items-center justify-between gap-4"><Logo /><ThemeToggle tone="dark" /></div>
          <h1 className="mt-10 text-3xl font-extrabold tracking-tight">{title}</h1>
          <p className="mt-2 text-slate-500">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
      <div className="relative hidden overflow-hidden bg-brand-900 lg:flex lg:items-center">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '28px 28px' }} />
        <div className="absolute -right-32 -top-32 size-[30rem] rounded-full bg-brand-600/40 blur-3xl" />
        <div className="relative px-16">
          <h2 className="text-4xl font-extrabold leading-tight text-white">One account.<br /><span className="text-gold-400">Endless opportunities.</span></h2>
          <ul className="mt-10 space-y-6">
            {[
              [Briefcase, 'Apply for verified jobs abroad'],
              [GraduationCap, 'Apply for further education programmes'],
              [LineChart, 'Track every application in real time'],
            ].map(([Icon, text]) => (
              <li key={text} className="flex items-center gap-4 text-brand-100">
                <span className="grid size-12 place-items-center rounded-xl bg-white/10"><Icon className="size-6 text-gold-400" /></span>{text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true); setError('')
    try {
      const user = await login(form)
      const from = location.state?.from?.pathname
      navigate(from && (user.role === 'admin' || !from.startsWith('/admin')) ? from : homeFor(user), { replace: true })
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthShell title="Welcome back" subtitle="Log in to apply and track your applications.">
      <form onSubmit={submit} className="space-y-5">
        <Alert>{error}</Alert>
        <Field label="Email address"><input type="email" autoComplete="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></Field>
        <Field label="Password"><input type="password" autoComplete="current-password" className="input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /></Field>
        <button className="btn-primary w-full py-3" disabled={busy}>{busy && <Spinner className="size-4" />}Log in</button>
        <p className="text-center text-sm text-slate-500">
          New here? <Link to="/register" state={location.state} className="font-semibold text-brand-700 hover:underline">Create a free account</Link>
        </p>
        <p className="text-center text-xs text-slate-400">Forgot your password? Contact us and we will help you reset it.</p>
      </form>
    </AuthShell>
  )
}

export function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', password_confirmation: '' })
  const [errors, setErrors] = useState({})
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true); setErrors({}); setError('')
    try {
      await register(form)
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true })
    } catch (err) {
      setErrors(fieldErrors(err))
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthShell title="Create your account" subtitle="It is free and takes less than a minute.">
      <form onSubmit={submit} className="space-y-5">
        {error && Object.keys(errors).length === 0 && <Alert>{error}</Alert>}
        <Field label="Full name" error={errors.name}><input className="input" autoComplete="name" value={form.name} onChange={set('name')} required /></Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Email address" error={errors.email}><input type="email" autoComplete="email" className="input" value={form.email} onChange={set('email')} required /></Field>
          <Field label="Phone number" error={errors.phone}><input type="tel" autoComplete="tel" className="input" placeholder="+254 7XX XXX XXX" value={form.phone} onChange={set('phone')} required /></Field>
        </div>
        <Field label="Password" error={errors.password} hint="At least 8 characters, with letters and numbers.">
          <input type="password" autoComplete="new-password" className="input" value={form.password} onChange={set('password')} required minLength={8} />
        </Field>
        <Field label="Confirm password"><input type="password" autoComplete="new-password" className="input" value={form.password_confirmation} onChange={set('password_confirmation')} required /></Field>
        <button className="btn-primary w-full py-3" disabled={busy}>{busy && <Spinner className="size-4" />}Create account</button>
        <p className="text-center text-sm text-slate-500">
          Already have an account? <Link to="/login" state={location.state} className="font-semibold text-brand-700 hover:underline">Log in</Link>
        </p>
      </form>
    </AuthShell>
  )
}
