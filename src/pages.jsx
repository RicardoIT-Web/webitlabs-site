import { useRef, useState } from 'react'
import { EMAIL, PRODUCT_VIDEO, PRODUCT_VIDEO_POSTER } from './content.js'
import { privacy } from './privacy.js'
import { hrefFor } from './routes.js'
import { Art, Icon } from './art.jsx'
import HeroCard from './HeroCard.jsx'
import ContactForm from './ContactForm.jsx'

const Arrow = () => <span className="arr" aria-hidden="true">→</span>

function PageHead({ color, title, lead, children }) {
  return (
    <header className={'page-head ' + color}>
      <div className="wrap">
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </header>
  )
}

/* ---------- Home: a short introduction and a way into every page ---------- */

function Home({ lang, t }) {
  const { hero, ui, card, services, servicesHead, products, steps, stepsHead, why } = t
  const to = (p) => hrefFor(p, lang)
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <h1>{hero.before} <mark>{hero.highlight}</mark>{hero.after && ' ' + hero.after}</h1>
            <p className="lead">{hero.lead}</p>
            <div className="cta-row">
              <a className="btn btn-ink" href={to('contact')}>{ui.startProject} <Arrow /></a>
              <a className="btn btn-ghost" href={to('services')}>{ui.exploreServices}</a>
            </div>
          </div>
          <div className="hero-stage"><HeroCard card={card} /></div>
        </div>
      </section>

      <div className="wrap doors">
        <section className="door blue wide">
          <h2><a href={to('services')}>{servicesHead.kicker} <Arrow /></a></h2>
          <p>{servicesHead.title}</p>
          <ul className="door-services">
            {services.map((s) => <li key={s.icon}><a href={to('services') + '#' + s.icon}><Icon name={s.icon} />{s.short}</a></li>)}
          </ul>
        </section>

        <section className="door night">
          <h2><a className="cover" href={to('products')}>{products.title} <Arrow /></a></h2>
          <p>{products.short}</p>
          <img src="/media/quadra-map.webp" alt="" width="1120" height="640" loading="lazy" />
        </section>

        <section className="door sand">
          <h2><a className="cover" href={to('process')}>{stepsHead.kicker} <Arrow /></a></h2>
          <p>{stepsHead.title}</p>
          <ol className="mini-stairs">{steps.map((s) => <li key={s.title}><span>{s.title}</span></li>)}</ol>
        </section>

        <section className="door leaf wide">
          <h2><a className="cover" href={to('why')}>{why.kicker} <Arrow /></a></h2>
          <p>{why.title}</p>
          <ul className="door-points">{why.points.map((p) => <li key={p.title}>{p.title}</li>)}</ul>
        </section>
      </div>
    </>
  )
}

/* ---------- Services ---------- */

function Services({ lang, t }) {
  const { services, servicesHead, ui } = t
  return (
    <>
      <PageHead color="blue" title={servicesHead.title} lead={servicesHead.lead}>
        <nav className="jump" aria-label={servicesHead.kicker}>
          {services.map((s) => <a key={s.icon} href={'#' + s.icon}><Icon name={s.icon} />{s.short}</a>)}
        </nav>
      </PageHead>
      <div className="wrap rows">
        {services.map((s, i) => (
          <section className="row" id={s.icon} key={s.icon}>
            <div className={'row-art ' + ['gold', 'blue', 'leaf', 'sand'][i]}><Art name={s.icon} /></div>
            <div className="row-copy">
              <h2>{s.title}</h2>
              <p>{s.text}</p>
              <ul className="checks">{s.tags.map((x) => <li key={x}>{x}</li>)}</ul>
              <a className="btn" href={hrefFor('contact', lang) + '?service=' + s.icon}>
                {ui.askService} <Arrow /><span className="sr">: {s.title}</span>
              </a>
            </div>
          </section>
        ))}
      </div>
    </>
  )
}

/* ---------- Products (Quadra) ---------- */

// Loads nothing until someone presses play.
function Video({ label, playLabel }) {
  const ref = useRef(null)
  const [started, setStarted] = useState(false)
  const start = () => {
    setStarted(true)
    ref.current.focus()
    ref.current.play().catch(() => {})
  }
  return (
    <div className="video-box">
      <video
        ref={ref} aria-label={label} src={PRODUCT_VIDEO} poster={PRODUCT_VIDEO_POSTER}
        width="1280" height="720" playsInline controls={started} preload="none" tabIndex={started ? 0 : -1}
      />
      {!started && (
        <button type="button" className="video-play" onClick={start}>
          <span className="vp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg></span>
          <span className="vp-text">{playLabel}</span>
        </button>
      )}
    </div>
  )
}

function Products({ lang, t }) {
  const { products, ui } = t
  const demo = hrefFor('contact', lang) + '?service=quadra'
  return (
    <>
      <PageHead color="night" title={products.title} lead={products.text}>
        <div className="cta-row"><a className="btn" href={demo}>{products.cta} <Arrow /></a></div>
      </PageHead>
      <div className="wrap video-wrap"><Video label={ui.videoLabel} playLabel={ui.playVideo} /></div>
      <div className="wrap shots">
        {products.features.filter((f) => f.shot).map((f) => (
          <figure key={f.shot}>
            <img src={`/media/quadra-${f.shot}.webp`} alt="" width="1120" height="640" loading="lazy" />
            <figcaption><h2>{f.title}</h2><p>{f.text}</p></figcaption>
          </figure>
        ))}
      </div>
      <ul className="wrap extras">
        {products.features.filter((f) => !f.shot).map((f) => <li key={f.title}><h2>{f.title}</h2><p>{f.text}</p></li>)}
      </ul>
    </>
  )
}

/* ---------- How we work ---------- */

function Process({ t }) {
  const { steps, stepsHead } = t
  return (
    <>
      <PageHead color="sand" title={stepsHead.title} lead={stepsHead.lead} />
      <ol className="wrap stairs">
        {steps.map((s, i) => (
          <li key={s.title}>
            <span className="num" aria-hidden="true">{i + 1}</span>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </>
  )
}

/* ---------- Why us ---------- */

function Why({ t }) {
  const { why } = t
  return (
    <>
      <PageHead color="leaf" title={why.title} lead={why.text} />
      <ul className="wrap reasons">
        {why.points.map((p) => <li key={p.title}><h2>{p.title}</h2><p>{p.text}</p></li>)}
      </ul>
    </>
  )
}

/* ---------- Contact ---------- */

function Contact({ lang, t }) {
  const { contact: c } = t
  return (
    <div className="contact">
      <div className="wrap">
        <div className="contact-copy">
          <h1>{c.title}</h1>
          <p className="lead">{c.text}</p>
          <a className="mail" href={'mailto:' + EMAIL}>{EMAIL}</a>
        </div>
        <ContactForm lang={lang} t={t} />
      </div>
    </div>
  )
}

/* ---------- Privacy ---------- */

function Privacy({ lang }) {
  const p = privacy[lang]
  return (
    <div className="legal wrap">
      <h1>{p.heading}</h1>
      {p.sections.map(([h, text]) => <section key={h}><h2>{h}</h2><p>{text}</p></section>)}
    </div>
  )
}

export const PAGES = { home: Home, services: Services, products: Products, process: Process, why: Why, contact: Contact, privacy: Privacy }
