import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Mail, MapPin, Phone, Clock, MessageCircle, Send } from 'lucide-react'
import PageHero from '../../components/PageHero'
import api, { errorMessage, fieldErrors } from '../../lib/api'
import { ORG } from '../../lib/format'
import { Alert, Field, Spinner } from '../../components/ui'

const empty = { name: '', email: '', phone: '', subject: '', message: '' }

export default function Contact() {
  const [searchParams] = useSearchParams()
  const [form, setForm] = useState(() => ({ ...empty, subject: searchParams.get('subject') || '' }))
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', text: '' })
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    const subject = searchParams.get('subject')
    if (subject) setForm((current) => ({ ...current, subject }))
  }, [searchParams])

  const set = (k) => (e) => setForm((current) => ({ ...current, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true); setErrors({}); setStatus({ type: '', text: '' })
    try {
      const res = await api.post('/contact', form)
      setStatus({ type: 'success', text: res.data.message })
      setForm(empty)
    } catch (err) {
      setErrors(fieldErrors(err))
      setStatus({ type: 'error', text: errorMessage(err) })
    } finally {
      setBusy(false)
    }
  }

  const info = [
    [MapPin, 'Visit us', ORG.address],
    [Phone, 'Call us', ORG.phone, `tel:${ORG.phone.replace(/\s/g, '')}`],
    [Phone, 'Or call', ORG.phone2, `tel:${ORG.phone2.replace(/\s/g, '')}`],
    [Mail, 'Email us', ORG.email, `mailto:${ORG.email}`],
    [MessageCircle, 'WhatsApp', 'Chat with us', `https://wa.me/${ORG.whatsapp}`],
    [Clock, 'Office hours', ORG.hours],
  ]

  return (
    <>
      <PageHero title="Contact Us" image="/community/community-meal.webp" subtitle="Have a question about a job, a study programme or your application? We are happy to help." />
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            {info.map(([Icon, label, value, href]) => (
              <div key={label} className="card group flex items-start gap-4 p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white"><Icon className="size-5" /></span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{label}</p>
                  {href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="text-sm text-brand-700 hover:underline break-all">{value}</a>
                    : <p className="text-sm text-slate-600">{value}</p>}
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={submit} className="card space-y-5 p-6 sm:p-8 lg:col-span-3">
            <div>
              <h2 className="text-xl font-bold">Send us a message</h2>
              <p className="mt-1 text-sm text-slate-500">We usually reply within one working day.</p>
            </div>
            <Alert type={status.type}>{status.text}</Alert>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" error={errors.name}><input autoComplete="name" className="input" value={form.name} onChange={set('name')} required /></Field>
              <Field label="Email" error={errors.email}><input type="email" autoComplete="email" className="input" value={form.email} onChange={set('email')} required /></Field>
              <Field label="Phone (optional)" error={errors.phone}><input type="tel" autoComplete="tel" className="input" value={form.phone} onChange={set('phone')} /></Field>
              <Field label="Subject" error={errors.subject}><input className="input" value={form.subject} onChange={set('subject')} required /></Field>
            </div>
            <Field label="Message" error={errors.message}><textarea className="input min-h-36" value={form.message} onChange={set('message')} required maxLength={5000} /></Field>
            <button className="btn-primary w-full py-3 sm:w-auto" disabled={busy}>{busy ? <Spinner className="size-4" /> : <Send className="size-4" />}Send message</button>
          </form>
        </div>
      </section>
    </>
  )
}
