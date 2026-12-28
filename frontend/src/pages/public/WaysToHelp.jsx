import { useState } from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import PageHero from '../../components/PageHero'
import api, { errorMessage, fieldErrors } from '../../lib/api'
import { Alert, Field, Spinner } from '../../components/ui'
import { CONTACT_METHODS, WAYS_TO_HELP } from '../../lib/content'

const emptyContact = { name: '', email: '', phone: '', note: '' }

export default function WaysToHelp() {
  const [wayId, setWayId] = useState(WAYS_TO_HELP[0].id)
  const [choices, setChoices] = useState([])
  const [method, setMethod] = useState(CONTACT_METHODS[0])
  const [form, setForm] = useState(emptyContact)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', text: '' })
  const [busy, setBusy] = useState(false)

  const way = WAYS_TO_HELP.find((w) => w.id === wayId)
  const single = way.id === 'donations'
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const pickWay = (id) => {
    setWayId(id)
    setChoices([])
    document.getElementById('support-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const toggle = (opt) => setChoices((c) => (single ? [opt] : c.includes(opt) ? c.filter((x) => x !== opt) : [...c, opt]))

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true); setErrors({}); setStatus({ type: '', text: '' })
    const message = [
      `Support type: ${way.title}`,
      choices.length ? `${way.lead}: ${choices.join(', ')}` : null,
      `Preferred way to get back to me: ${method}`,
      form.note ? `\n${form.note}` : null,
    ].filter(Boolean).join('\n')
    try {
      const res = await api.post('/contact', { name: form.name, email: form.email, phone: form.phone, subject: `Support: ${way.title}`, message })
      setStatus({ type: 'success', text: res.data.message })
      setForm(emptyContact); setChoices([])
    } catch (err) {
      setErrors(fieldErrors(err))
      setStatus({ type: 'error', text: errorMessage(err) })
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <PageHero title="Ways To Help" image="/community/community-meal.webp"
        subtitle="Support our work with girls and women, education, youth, talent, climate action and volunteerism in Kenya's communities." />

      <section className="section">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Support</p>
            <h2 className="section-title">How you can support us</h2>
            <p className="mt-4 leading-relaxed text-slate-600">Choose a way to help, tell us a little more, and we will get back to you.</p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {WAYS_TO_HELP.map(({ id, icon: Icon, title }) => (
              <button key={id} type="button" onClick={() => pickWay(id)} aria-pressed={wayId === id}
                className={`card group flex flex-col items-center gap-3 p-5 text-center transition ${wayId === id ? 'ring-2 ring-brand-700' : ''}`}>
                <span className={`grid size-12 place-items-center rounded-xl transition ${wayId === id ? 'bg-brand-700 text-white' : 'bg-brand-50 text-brand-700 group-hover:bg-brand-700 group-hover:text-white'}`}><Icon className="size-6" /></span>
                <span className="text-sm font-bold">{title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="support-form" className="scroll-mt-28 bg-slate-50 py-16">
        <div className="container-x max-w-3xl">
          <form onSubmit={submit} className="card space-y-6 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-700 text-white"><way.icon className="size-6" /></span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">Support</p>
                <h2 className="text-xl font-bold">{way.title}</h2>
              </div>
            </div>
            <Alert type={status.type}>{status.text}</Alert>

            {way.options && (
              <fieldset>
                <legend className="text-sm font-semibold text-slate-900">{way.lead}</legend>
                <div className={`mt-3 grid gap-2 ${single ? 'grid-cols-3 sm:grid-cols-5' : 'sm:grid-cols-2'}`}>
                  {way.options.map((opt) => {
                    const on = choices.includes(opt)
                    return (
                      <label key={opt} className={`flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm ring-1 transition ${on ? 'bg-brand-700 text-white ring-brand-700' : 'bg-white text-slate-700 ring-slate-200 hover:ring-brand-300'}`}>
                        <input type={single ? 'radio' : 'checkbox'} name="support-option" className="sr-only" checked={on} onChange={() => toggle(opt)} />
                        {on && <CheckCircle2 className="size-4 shrink-0" />}{opt}
                      </label>
                    )
                  })}
                </div>
              </fieldset>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" error={errors.name}><input autoComplete="name" className="input" value={form.name} onChange={set('name')} required /></Field>
              <Field label="Email" error={errors.email}><input type="email" autoComplete="email" className="input" value={form.email} onChange={set('email')} required /></Field>
              <Field label="Phone (optional)" error={errors.phone}><input type="tel" autoComplete="tel" className="input" value={form.phone} onChange={set('phone')} /></Field>
              <Field label="How do you want us to get back to you">
                <select className="input" value={method} onChange={(e) => setMethod(e.target.value)}>
                  {CONTACT_METHODS.map((m) => <option key={m}>{m}</option>)}
                </select>
              </Field>
            </div>
            <Field label="Message (optional)" error={errors.message}>
              <textarea className="input min-h-28" value={form.note} onChange={set('note')} maxLength={4000} />
            </Field>
            <button className="btn-primary w-full py-3 sm:w-auto" disabled={busy}>{busy ? <Spinner className="size-4" /> : <Send className="size-4" />}Submit</button>
          </form>
        </div>
      </section>
    </>
  )
}
