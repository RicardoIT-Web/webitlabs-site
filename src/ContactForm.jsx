import { useEffect, useRef, useState } from 'react'
import { EMAIL, WEB3FORMS_KEY, COMPANY } from './content.js'
import { hrefFor } from './routes.js'

// /contact/?service=erp opens the form with that service already chosen.
const SERVICE_KEYS = ['web', 'app', 'erp', 'flow', 'quadra', 'other']
const EMPTY = { name: '', email: '', service: 0, message: '' }

function Field({ label, error, children }) {
  return (
    <label className={'field' + (error ? ' err' : '')}>
      <span>{label}</span>
      {children}
    </label>
  )
}

export default function ContactForm({ lang, t: { contact: c, ui } }) {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed
  const formRef = useRef(null)
  const sentRef = useRef(null)
  const sending = status === 'sending'
  // Without an access key the form falls back to the visitor's email app.
  const copy = WEB3FORMS_KEY ? c.direct : c
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  useEffect(() => {
    const i = SERVICE_KEYS.indexOf(new URLSearchParams(window.location.search).get('service'))
    if (i >= 0) setForm((f) => ({ ...f, service: i }))
  }, [])

  // The form is replaced by the confirmation, so move focus with it.
  useEffect(() => { if (status === 'sent') sentRef.current?.focus() }, [status])

  async function submit(e) {
    e.preventDefault()
    if (sending) return
    const botcheck = e.currentTarget.elements.botcheck.checked
    const errs = {
      name: !form.name.trim(),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()),
      message: !form.message.trim(),
    }
    setErrors(errs)
    const firstBad = Object.keys(errs).find((k) => errs[k])
    if (firstBad) { formRef.current.elements[firstBad].focus(); return }
    const subject = c.subject(c.options[form.service], form.name.trim())
    if (WEB3FORMS_KEY) {
      setStatus('sending')
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject,
            from_name: 'WebITLabs website',
            name: form.name.trim(),
            email: form.email.trim(),
            service: c.options[form.service],
            message: form.message.trim(),
            botcheck,
          }),
          signal: AbortSignal.timeout(20000),
        })
        const data = await res.json()
        if (!res.ok || !data.success) throw new Error('not sent')
        setForm(EMPTY)
        setStatus('sent')
      } catch {
        setStatus('failed')
      }
      return
    }
    const body = `${form.message.trim()}\n\n${form.name.trim()}\n${form.email.trim()}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus('sent')
  }

  const hasErr = Object.values(errors).some(Boolean)

  if (status === 'sent') {
    return (
      <div className="form-card sent" ref={sentRef} tabIndex={-1} role="status">
        <svg viewBox="0 0 52 52" className="tick" aria-hidden="true"><circle cx="26" cy="26" r="24" /><path d="M15 27l7 7 15-15" /></svg>
        <h2>{copy.sentTitle}</h2>
        <p>{copy.sentText} <a href={'mailto:' + EMAIL}>{EMAIL}</a>.</p>
        <button className="btn btn-ghost" onClick={() => setStatus('idle')}>{c.back}</button>
      </div>
    )
  }

  return (
    <form className="form-card form" ref={formRef} onSubmit={submit} noValidate>
      <Field label={c.name} error={errors.name}>
        <input name="name" value={form.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} />
      </Field>
      <Field label={c.email} error={errors.email}>
        <input name="email" type="email" value={form.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} />
      </Field>
      <Field label={c.interest}>
        <select name="service" value={form.service} onChange={(e) => setForm((f) => ({ ...f, service: Number(e.target.value) }))}>
          {c.options.map((o, i) => <option key={i} value={i}>{o}</option>)}
        </select>
      </Field>
      <Field label={c.message} error={errors.message}>
        <textarea name="message" rows={5} value={form.message} onChange={set('message')} aria-invalid={!!errors.message} />
      </Field>
      {/* Honeypot: people never see this, bots tick it */}
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} aria-hidden="true" autoComplete="off" />
      <button className="btn" type="submit" aria-disabled={sending}>
        {sending ? c.direct.sending : <>{c.send} <span className="arr">→</span></>}
      </button>
      <p className={'form-note' + (hasErr || status === 'failed' ? ' error' : '')} role="status">
        {hasErr ? c.error
          : status === 'failed' ? <>{c.direct.failed} <a href={'mailto:' + EMAIL}>{EMAIL}</a>.</>
          : copy.note}
        {COMPANY.legalName && <> <a href={hrefFor('privacy', lang)}>{ui.privacy}</a></>}
      </p>
    </form>
  )
}
