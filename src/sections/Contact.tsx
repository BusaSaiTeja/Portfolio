import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { content } from '../data/content'
import { motion } from '../motion/motion'
import { SCENE_BY_ID } from '../motion/sceneConfig'
import { Icon, MagneticLink, Pending, SceneBoundary, pointAt, resetPoint } from '../ui/Primitives'
import type { Jump } from '../ui/Navigation'

const { contact: copy, profile } = content
const envId = import.meta.env.VITE_FORMSPREE_ID?.trim() ?? ''
const endpoint = /^[a-z0-9]+$/i.test(envId) ? `https://formspree.io/f/${envId}` : ''
const timestamp = new Intl.DateTimeFormat('en-GB', { timeZone: profile.timezone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function LocalTime() {
  const [now, setNow] = useState(() => new Date())
  const clock = useRef<HTMLTimeElement>(null)
  useEffect(() => {
    let timer = 0
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer)
      if (entry.isIntersecting) {
        setNow(new Date())
        timer = window.setInterval(() => setNow(new Date()), 1000)
      }
    })
    observer.observe(clock.current!)
    return () => { observer.disconnect(); window.clearInterval(timer) }
  }, [])
  return <time ref={clock} dateTime={now.toISOString()}>{timestamp.format(now)}</time>
}

function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'invalid' | 'draft' | 'error'>('idle')
  const running = useRef(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (running.current) return
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    if (!name || !emailPattern.test(email) || message.length < 10) { setState('invalid'); return }
    if (!endpoint) {
      const body = `${message}\n\n${name}\n${email}`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(body)}`
      setState('draft')
      return
    }
    running.current = true
    setState('sending')
    try {
      const response = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!response.ok) throw new Error(String(response.status))
      form.reset()
      setState('sent')
    } catch { setState('error') } finally { running.current = false }
  }

  const feedback = { idle: '', sending: '', sent: copy.success, invalid: copy.invalid, draft: copy.draftReady, error: copy.error }
  return <form className="contact-form" onSubmit={submit} aria-busy={state === 'sending'} data-mobile-reveal>
    <div className="form-pair">
      <label>{copy.name}<input name="name" autoComplete="name" placeholder={copy.namePlaceholder} required maxLength={120} /></label>
      <label>{copy.email}<input name="email" type="email" autoComplete="email" placeholder={copy.emailPlaceholder} required maxLength={254} /></label>
    </div>
    <label>{copy.message}<textarea name="message" placeholder={copy.messagePlaceholder} required minLength={10} maxLength={4000} rows={3} /></label>
    <div className="form-foot"><m.button type="submit" className="send-button" whileTap={{ scale: .97 }} disabled={state === 'sending'}>{state === 'sending' ? copy.pending : endpoint ? copy.send : copy.draft}<Icon name="upRight" size={17} /></m.button><p role="status" className="form-status" data-state={state}>{feedback[state]}</p></div>
    {!endpoint && <Pending items={[copy.setup]} />}
  </form>
}

export function Contact({ jump }: { jump: Jump }) {
  const [copied, setCopied] = useState<'idle' | 'copied' | 'error'>('idle')
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copyEmail() {
    window.clearTimeout(timer.current)
    try { await navigator.clipboard.writeText(profile.email); setCopied('copied') } catch { setCopied('error') }
    timer.current = window.setTimeout(() => setCopied('idle'), 2550)
  }

  function toTop(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    jump('top')
  }

  const scene = SCENE_BY_ID.contact
  return <section id="contact" className="contact" data-scene="contact" data-handoff={scene.handoff} aria-label={scene.ariaLabel} aria-labelledby="contact-title">
    <SceneBoundary id="contact" />
    <div className="contact-content wrap" data-scene-content>
      <div className="contact-heading" onPointerMove={event => pointAt(event)} onPointerLeave={resetPoint} data-scene-block>
        <p className="eyebrow">{content.sections.contact.label}</p>
        <h2 id="contact-title">{content.sections.contact.title}<span aria-hidden="true">.</span></h2>
      </div>
      <div className="contact-grid" data-scene-block>
        <div className="contact-methods">
          <p>{content.sections.contact.intro}</p>
          <m.button className="copy-email text-link" type="button" aria-label={`${copy.copy} ${profile.email}`} whileTap={{ scale: .97 }} onClick={copyEmail}>{profile.email}<Icon name="copy" size={16} /></m.button>
          <div className="copy-feedback" role="status"><AnimatePresence mode="wait">
            {copied === 'copied' && <m.span key="copied" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: motion.quick }}>{copy.copied}</m.span>}
            {copied === 'error' && <m.a key="error" href={`mailto:${profile.email}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{copy.clipboardError}</m.a>}
          </AnimatePresence></div>
          <div className="social-links">
            <MagneticLink href={profile.github} className="text-link magnetic" target="_blank" rel="noreferrer">{copy.github}<Icon name="upRight" size={16} /></MagneticLink>
            <MagneticLink href={profile.linkedin} className="text-link magnetic" target="_blank" rel="noreferrer">{copy.linkedin}<Icon name="upRight" size={16} /></MagneticLink>
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
    <footer className="footer wrap">
      <p className="footer-clock"><span>{copy.localTime}</span><LocalTime /></p>
      <p>{copy.credit}</p>
      <a href="#top" onClick={toTop} className="text-link">{copy.top}<Icon name="up" size={16} /></a>
    </footer>
  </section>
}
