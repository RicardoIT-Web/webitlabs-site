import { useEffect, useState } from 'react'
import { EMAIL, COMPANY, content, LANGS } from './content.js'
import { hrefFor } from './routes.js'
import { Mark } from './art.jsx'
import { PAGES } from './pages.jsx'

const HREFLANG = { en: 'en', pt: 'pt-PT' }

function Logo({ lang, t }) {
  return (
    <a className="logo" href={hrefFor('home', lang)} aria-label={'WebITLabs, ' + t.ui.home}>
      <Mark /><span>WebIT<b>Labs</b></span>
    </a>
  )
}

function LangToggle({ page, lang, t }) {
  return (
    <div className="lang" role="group" aria-label={t.ui.language}>
      {LANGS.map((l) => (
        <a
          key={l.code} href={hrefFor(page, l.code)} hrefLang={HREFLANG[l.code]} lang={HREFLANG[l.code]}
          className={lang === l.code ? 'on' : ''} aria-current={lang === l.code ? 'true' : undefined} title={l.name}
        >
          {l.label}
        </a>
      ))}
    </div>
  )
}

function Nav({ page, lang, t, open, setOpen }) {
  const { nav, ui } = t
  const current = (id) => (id === page ? 'page' : undefined)

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    // Going from phone to desktop width hides the menu button, so close the menu too.
    const wide = window.matchMedia('(min-width: 961px)')
    const onWide = () => wide.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open, setOpen])

  // Coming back with the browser's back button must not show the menu still open.
  useEffect(() => {
    const onShow = (e) => e.persisted && setOpen(false)
    window.addEventListener('pageshow', onShow)
    return () => window.removeEventListener('pageshow', onShow)
  }, [setOpen])

  return (
    <header className={'nav' + (open ? ' open' : '')}>
      <div className="wrap">
        <Logo lang={lang} t={t} />
        <nav className="links" aria-label={ui.mainNav}>
          {nav.filter((n) => n.id !== 'contact').map((n) => (
            <a key={n.id} href={hrefFor(n.id, lang)} aria-current={current(n.id)}>{n.label}</a>
          ))}
        </nav>
        <LangToggle page={page} lang={lang} t={t} />
        <a className="btn btn-ink btn-sm nav-cta" href={hrefFor('contact', lang)} aria-current={current('contact')}>{ui.letsTalk}</a>
        <button className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          <span className="sr">{open ? ui.close : ui.menu}</span><i /><i />
        </button>
      </div>
      {open && (
        <nav id="menu" className="menu" aria-label={ui.mobileNav}>
          {[{ id: 'home', label: ui.home }, ...nav].map((n) => (
            <a key={n.id} href={hrefFor(n.id, lang)} aria-current={current(n.id)}>{n.label}</a>
          ))}
          <a className="menu-mail" href={'mailto:' + EMAIL}>{EMAIL}</a>
        </nav>
      )}
    </header>
  )
}

// Bottom of every page except contact and privacy: get in touch, or carry on to the next page.
function Onward({ page, lang, t }) {
  const { nav, ui, contact } = t
  const next = page === 'home' ? null : nav[nav.findIndex((n) => n.id === page) + 1]
  return (
    <div className="wrap onward">
      <section className="talk">
        <h2>{contact.title}</h2>
        <p>{contact.text}</p>
        <a className="btn btn-ink" href={hrefFor('contact', lang)}>{ui.startProject} <span className="arr" aria-hidden="true">→</span></a>
      </section>
      {next && next.id !== 'contact' && (
        <a className="next" href={hrefFor(next.id, lang)}>
          <span>{ui.next}</span><strong>{next.label} <span className="arr" aria-hidden="true">→</span></strong>
        </a>
      )}
    </div>
  )
}

function Footer({ lang, t }) {
  const { nav, ui } = t
  const { legalName, address, nif, phone } = COMPANY
  return (
    <footer className="footer">
      <div className="wrap">
        <div>
          <Logo lang={lang} t={t} />
          <p>{t.hero.eyebrow}</p>
        </div>
        <nav aria-label={ui.pages}>
          {nav.map((n) => <a key={n.id} href={hrefFor(n.id, lang)}>{n.label}</a>)}
        </nav>
        <div className="foot-contact">
          <h2>{ui.getInTouch}</h2>
          <a href={'mailto:' + EMAIL}>{EMAIL}</a>
          {phone && <a href={'tel:' + phone.replace(/[^+\d]/g, '')}>{phone}</a>}
          {address && <p>{address}</p>}
        </div>
        <p className="fine">
          <span>© {new Date().getFullYear()} WebITLabs{legalName && ' · ' + legalName}{nif && ' · NIF ' + nif}</span>
          {legalName && <a href={hrefFor('privacy', lang)}>{ui.privacy}</a>}
        </p>
      </div>
    </footer>
  )
}

export default function App({ page = 'home', lang = 'en' }) {
  const t = content[lang]
  const Page = PAGES[page]
  const [open, setOpen] = useState(false)
  return (
    <>
      <a className="skip" href="#main">{t.ui.skip}</a>
      <Nav page={page} lang={lang} t={t} open={open} setOpen={setOpen} />
      <div inert={open}>
        <main id="main" tabIndex={-1}><Page lang={lang} t={t} /></main>
        {page !== 'contact' && page !== 'privacy' && <Onward page={page} lang={lang} t={t} />}
        <Footer lang={lang} t={t} />
      </div>
    </>
  )
}
