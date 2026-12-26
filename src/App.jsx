import { Fragment, createContext, useContext, useEffect, useRef, useState } from 'react'
import {
  m, LazyMotion, AnimatePresence, useScroll, useSpring, useTransform,
  useMotionValue, useMotionTemplate, useInView,
} from 'motion/react'
import { EMAIL, WEB3FORMS_KEY, COMPANY, PRIVACY_PATHS, PRODUCT_VIDEO, PRODUCT_VIDEO_POSTER, content, LANGS } from './content.js'

/* ---------- Language ---------- */

const LangCtx = createContext(null)
const useT = () => useContext(LangCtx).t
const useLang = () => useContext(LangCtx)

export const langFromPath = (path) => (/^\/pt(\/|$)/.test(path) ? 'pt' : 'en')
const pathFor = (code) => (code === 'pt' ? '/pt/' : '/')

function LangProvider({ initial = 'en', children }) {
  const [lang, setLangState] = useState(initial)
  const t = content[lang]

  const setLang = (code) => {
    if (code === lang) return
    setLangState(code)
    try { window.history.pushState({}, '', pathFor(code) + window.location.hash) } catch {}
  }

  useEffect(() => {
    const onPop = () => setLangState(langFromPath(window.location.pathname))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en'
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://webitlabs.eu' + pathFor(lang))
  }, [lang, t])

  return <LangCtx.Provider value={{ lang, setLang, t }}>{children}</LangCtx.Provider>
}

function LangToggle({ id }) {
  const { lang, setLang, t } = useLang()
  return (
    <div className="lang" role="group" aria-label={t.ui.language}>
      {LANGS.map((l) => (
        <a
          key={l.code}
          href={pathFor(l.code)}
          hrefLang={l.code === 'pt' ? 'pt-PT' : 'en'}
          lang={l.code === 'pt' ? 'pt-PT' : 'en'}
          className={lang === l.code ? 'on' : ''}
          aria-current={lang === l.code ? 'true' : undefined}
          title={l.name}
          onClick={(e) => { e.preventDefault(); setLang(l.code) }}
        >
          {lang === l.code && (
            <m.span layoutId={'lang-bg-' + id} className="lang-bg" transition={{ type: 'spring', stiffness: 450, damping: 32 }} />
          )}
          <span className="lang-label">{l.label}</span>
        </a>
      ))}
    </div>
  )
}

const ease = [0.22, 1, 0.36, 1]

/* ---------- Small helpers ---------- */

function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])
  return active
}

function Magnetic({ children, strength = 0.3 }) {
  const ref = useRef(null)
  const x = useSpring(0, { stiffness: 200, damping: 15 })
  const y = useSpring(0, { stiffness: 200, damping: 15 })
  return (
    <m.span
      ref={ref}
      style={{ x, y, display: 'inline-flex' }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * strength)
        y.set((e.clientY - r.top - r.height / 2) * strength)
      }}
      onPointerLeave={() => { x.set(0); y.set(0) }}
    >
      {children}
    </m.span>
  )
}

function Reveal({ children, delay = 0, y = 40, className, as = 'div' }) {
  const M = m[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </M>
  )
}

function SectionHead({ kicker, title, center }) {
  const words = title.split(' ')
  return (
    <div className={'section-head' + (center ? ' center' : '')}>
      <Reveal as="p" className="kicker">{kicker}</Reveal>
      <m.h2
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        transition={{ staggerChildren: 0.05 }}
      >
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="word-mask">
              <m.span
                className="word"
                variants={{ hidden: { y: '110%' }, show: { y: 0, transition: { duration: 0.8, ease } } }}
              >
                {w}
              </m.span>
            </span>{' '}
          </Fragment>
        ))}
      </m.h2>
    </div>
  )
}

/* ---------- Background ---------- */

function Background() {
  return (
    <div className="bg" aria-hidden="true">
      {[
        { c: 'b1', x: [0, 120, -60, 0], y: [0, 80, 140, 0], d: 26 },
        { c: 'b2', x: [0, -140, 40, 0], y: [0, 120, -40, 0], d: 30 },
        { c: 'b3', x: [0, 90, -120, 0], y: [0, -100, 60, 0], d: 34 },
        { c: 'b4', x: [0, -80, 100, 0], y: [0, 60, -90, 0], d: 28 },
        { c: 'b5', x: [0, -120, 60, 0], y: [0, -140, -60, 0], d: 32 },
      ].map((b) => (
        <m.div
          key={b.c}
          className={'blob ' + b.c}
          animate={{ x: b.x, y: b.y, scale: [1, 1.15, 0.95, 1] }}
          transition={{ duration: b.d, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

/* ---------- Navigation ---------- */

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="WebITLabs home">
      <m.svg
        className="mark" viewBox="0 0 32 32" aria-hidden="true"
        whileHover={{ rotate: -12, scale: 1.1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 12 }}
      >
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fdc300" /><stop offset="1" stopColor="#f39200" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#lg)" />
        <path d="M9 11l3.2 10 3.8-8 3.8 8L23 11" fill="none" stroke="#121316" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </m.svg>
      <span>WebIT<b>Labs</b></span>
    </a>
  )
}

const navIds = content.en.nav.map((n) => n.id)

function Nav() {
  const { nav, ui } = useT()
  const active = useActiveSection(navIds)
  const [hovered, setHovered] = useState(null)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const k = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open])

  const shown = hovered ?? active

  return (
    <>
      <m.header
        className={'nav' + (scrolled ? ' scrolled' : '')}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease, delay: 0.2 }}
      >
        <Logo />
        <nav className="pill" aria-label={ui.mainNav} onPointerLeave={() => setHovered(null)}>
          {nav.map((n) => (
            <a
              key={n.id}
              href={'#' + n.id}
              className={active === n.id ? 'on' : ''}
              aria-current={active === n.id ? 'true' : undefined}
              onPointerEnter={() => setHovered(n.id)}
            >
              {shown === n.id && (
                <m.span layoutId="pill-bg" className="pill-bg" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
              )}
              <span className="pill-label">{n.label}</span>
            </a>
          ))}
        </nav>
        <Magnetic>
          <a className="btn btn-sm nav-cta" href="#contact">{ui.letsTalk}</a>
        </Magnetic>
        <LangToggle id="top" />
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="overlay-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="menu-label">{open ? ui.close : ui.menu}</span>
          <span className={'menu-icon' + (open ? ' x' : '')}><i /><i /></span>
        </button>
      </m.header>

      <AnimatePresence>
        {open && (
          <m.div
            id="overlay-menu"
            className="overlay"
            initial={{ clipPath: 'circle(0% at calc(100% - 48px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 48px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 48px) 40px)' }}
            transition={{ duration: 0.7, ease }}
          >
            <nav aria-label={ui.mobileNav}>
              {nav.map((n, i) => (
                <m.a
                  key={n.id}
                  href={'#' + n.id}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.6, ease }}
                >
                  <span className="ov-num">{String(i + 1).padStart(2, '0')}</span>
                  {n.label}
                </m.a>
              ))}
            </nav>
            <m.a
              className="ov-mail"
              href={'mailto:' + EMAIL}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {EMAIL}
            </m.a>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}

function ScrollBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <m.div className="progress" style={{ scaleX }} />
}

/* ---------- Hero ---------- */

const LOG = [1042, 1041, 1040]
const FLOW_STEPS = 3

function HeroCard() {
  const { card } = useT()
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 150, damping: 18 })
  const gx = useTransform(mx, [-0.5, 0.5], ['0%', '100%'])
  const gy = useTransform(my, [-0.5, 0.5], ['0%', '100%'])
  const glare = useMotionTemplate`radial-gradient(400px circle at ${gx} ${gy}, rgba(255,255,255,.7), transparent 50%)`
  // step: -1 = idle, 0..2 = running that step, 3 = all done
  const [step, setStep] = useState(-1)

  useEffect(() => {
    let t
    if (step === -1) t = setTimeout(() => setStep(0), 900)
    else if (step < FLOW_STEPS) t = setTimeout(() => setStep(step + 1), 1100)
    else t = setTimeout(() => setStep(-1), 2200)
    return () => clearTimeout(t)
  }, [step])

  return (
    <m.div
      className="hero-stage"
      initial={{ opacity: 0, y: 80, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.2, ease, delay: 0.9 }}
    >
      <m.div
        ref={ref}
        className="hero-card"
        style={{ rotateX: rx, rotateY: ry }}
        onPointerMove={(e) => {
          const r = ref.current.getBoundingClientRect()
          mx.set((e.clientX - r.left) / r.width - 0.5)
          my.set((e.clientY - r.top) / r.height - 0.5)
        }}
        onPointerLeave={() => { mx.set(0); my.set(0) }}
        aria-hidden="true"
      >
        <m.div className="glare" style={{ background: glare }} />
        <div className="hc-body">
          <div className="flow">
            {card.flow.map((label, i) => (
              <div className="flow-seg" key={i}>
                <m.div
                  className={'node' + (step === i ? ' active' : '') + (step > i ? ' done' : '')}
                  animate={{ scale: step === i ? 1.06 : 1, y: step === i ? -3 : 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                >
                  <span className="node-ico">
                    <AnimatePresence mode="wait" initial={false}>
                      {step > i ? (
                        <m.span key="ok" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.6, transition: { duration: 0.35, delay: i * 0.12 } }}>✓</m.span>
                      ) : step === i ? (
                        <m.span key="spin" className="spinner" initial={{ opacity: 0 }} animate={{ opacity: 1, rotate: 360 }} exit={{ opacity: 0 }} transition={{ rotate: { duration: 0.9, repeat: Infinity, ease: 'linear' }, opacity: { duration: 0.2 } }} />
                      ) : (
                        <m.span key="idle" className="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} />
                      )}
                    </AnimatePresence>
                  </span>
                  {label}
                </m.div>
                {i < FLOW_STEPS - 1 && (
                  <div className="wire">
                    <m.span
                      className="wire-fill"
                      animate={step > i ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
                      transition={step > i
                        ? { duration: 0.5, ease }
                        : { opacity: { duration: 0.4, delay: i * 0.12 }, scaleX: { duration: 0, delay: 0.4 + i * 0.12 } }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="feed">
            {LOG.map((id) => (
              <div key={id} className="feed-row">
                <span className="feed-ok">✓</span>
                <span className="feed-text">{card.order(id)}</span>
                <span className="feed-tags">{card.tags.map((g) => <em key={g}>{g}</em>)}</span>
              </div>
            ))}
          </div>
          <p className="hc-note"><span className="ok" /> {card.note}</p>
        </div>
        <m.div
          className="float-chip c1"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {card.chip1}
        </m.div>
        <m.div
          className="float-chip c2"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          {card.chip2}
        </m.div>
      </m.div>
    </m.div>
  )
}

function Hero() {
  const { hero, ui } = useT()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 160])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const words = [...hero.before.split(' ').map((w) => [w, false]), ...hero.highlight.split(' ').map((w) => [w, true]), ...hero.after.split(' ').map((w) => [w, false])].filter(([w]) => w)

  return (
    <section className="hero" id="top" ref={ref}>
      <m.div style={{ y, opacity }} className="hero-copy">
        <m.p
          className="eyebrow"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease, delay: 0.3 }}
        >
          <span className="dot" /> {hero.eyebrow}
        </m.p>
        <h1 aria-label={`${hero.before} ${hero.highlight} ${hero.after}`.trim()}>
          {words.map(([w, hl], i) => (
            <Fragment key={i}>
              <span className="word-mask" aria-hidden="true">
                <m.span
                  className={'word' + (hl ? ' grad' : '')}
                  initial={{ y: '110%', rotate: 6 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ duration: 1, ease, delay: 0.4 + i * 0.07 }}
                >
                  {w}
                </m.span>
              </span>{' '}
            </Fragment>
          ))}
        </h1>
        <m.p
          className="lead"
          initial={{ y: 14 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.5 }}
        >
          {hero.lead}
        </m.p>
        <m.div
          className="cta-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.7 }}
        >
          <Magnetic><a className="btn" href="#contact">{ui.startProject} <span className="arr">→</span></a></Magnetic>
          <Magnetic><a className="btn btn-ghost" href="#services">{ui.exploreServices}</a></Magnetic>
        </m.div>
      </m.div>
      <HeroCard />
    </section>
  )
}

function Ticker() {
  const { ticker } = useT()
  const items = [...ticker, ...ticker]
  return (
    <div className="ticker" aria-hidden="true">
      <m.div
        className="track"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {items.map((t, i) => <span key={i}>{t}<em>✦</em></span>)}
      </m.div>
    </div>
  )
}

/* ---------- Services ---------- */

const icons = {
  web: <><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 8h18M8 21h8M12 18v3" /></>,
  app: <><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M10 18h4" /></>,
  erp: <><path d="M4 6h16M4 12h16M4 18h10" /><circle cx="19" cy="18" r="2" /></>,
  flow: <><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="12" r="2.5" /><circle cx="6" cy="18" r="2.5" /><path d="M8.5 6h3a3 3 0 013 3M8.5 18h3a3 3 0 003-3" /></>,
}

function ServiceCard({ s, i }) {
  const ref = useRef(null)
  const mx = useMotionValue(50)
  const my = useMotionValue(50)
  const rx = useSpring(0, { stiffness: 200, damping: 20 })
  const ry = useSpring(0, { stiffness: 200, damping: 20 })
  const spot = useMotionTemplate`radial-gradient(420px circle at ${mx}% ${my}%, rgba(253,195,0,.18), transparent 55%)`

  return (
    <m.article
      ref={ref}
      className="card"
      initial={{ opacity: 0, y: 60, rotateX: -15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease, delay: (i % 2) * 0.12 }}
      style={{ rotateX: rx, rotateY: ry }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = ref.current.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width
        const py = (e.clientY - r.top) / r.height
        mx.set(px * 100); my.set(py * 100)
        ry.set((px - 0.5) * 8); rx.set((0.5 - py) * 8)
      }}
      onPointerLeave={() => { rx.set(0); ry.set(0) }}
      whileHover={{ y: -6 }}
    >
      <m.div className="spot" style={{ background: spot }} />
      <m.div
        className="icon"
        whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
        transition={{ duration: 0.6 }}
      >
        <svg viewBox="0 0 24 24">{icons[s.icon]}</svg>
      </m.div>
      <h3>{s.title}</h3>
      <p>{s.text}</p>
      <ul>
        {s.tags.map((t, j) => (
          <m.li
            key={t}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.4 + j * 0.08 }}
          >
            {t}
          </m.li>
        ))}
      </ul>
      <span className="card-num">0{i + 1}</span>
    </m.article>
  )
}

function Services() {
  const { services, servicesHead } = useT()
  return (
    <section id="services" className="section">
      <SectionHead kicker={servicesHead.kicker} title={servicesHead.title} />
      <div className="cards">
        {services.map((s, i) => <ServiceCard key={s.icon} s={s} i={i} />)}
      </div>
    </section>
  )
}

/* ---------- Products (video) ---------- */

// Loads nothing until the video is near the screen, then plays muted while visible.
function LazyVideo({ label, playLabel }) {
  const ref = useRef(null)
  const [started, setStarted] = useState(false)
  // Pause (never auto-resume) when the video scrolls out of view.
  useEffect(() => {
    const v = ref.current
    if (!v || !started || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting && !v.paused) v.pause() }, { threshold: 0.2 })
    io.observe(v)
    return () => io.disconnect()
  }, [started])
  const start = () => {
    const v = ref.current
    if (!v) return
    v.muted = false
    v.volume = 1
    setStarted(true)
    v.play().catch(() => {})
  }
  return (
    <div className="video-box">
      <video
        ref={ref}
        aria-label={label}
        title={label}
        src={PRODUCT_VIDEO}
        poster={PRODUCT_VIDEO_POSTER}
        width="1280"
        height="720"
        playsInline
        controls={started}
        preload="none"
      />
      {!started && (
        <button type="button" className="video-play" onClick={start} aria-label={playLabel}>
          <span className="vp-row">
          <span className="vp-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
          </span>
          <span className="vp-text">{playLabel}</span>
          </span>
        </button>
      )}
    </div>
  )
}

function Products() {
  const { products, ui } = useT()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1])
  const rotateX = useTransform(scrollYProgress, [0, 1], [18, 0])
  const radius = useTransform(scrollYProgress, [0, 1], [48, 24])

  return (
    <section id="products" className="section">
      <SectionHead kicker={products.kicker} title={products.title} center />
      <Reveal className="products-lead"><p>{products.text}</p></Reveal>
      <div className="video-wrap" ref={ref}>
        <m.div className="video-frame" style={{ scale, rotateX, borderRadius: radius }}>
          {PRODUCT_VIDEO ? (
            <LazyVideo label={ui.videoLabel} playLabel={ui.playVideo} />
          ) : (
            <div className="video-placeholder">
              <m.div
                className="play"
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              </m.div>
              <p>{ui.videoSoon}</p>
            </div>
          )}
        </m.div>
        <m.div className="video-glow" style={{ scale }} aria-hidden="true" />
      </div>
      <m.ul
        className="features"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        transition={{ staggerChildren: 0.07 }}
      >
        {products.features.map((f, i) => (
          <m.li
            key={i}
            variants={{ hidden: { opacity: 0, y: 30, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 160, damping: 18 } } }}
            whileHover={{ y: -4 }}
          >
            <strong>{f.title}</strong>
            <span>{f.text}</span>
          </m.li>
        ))}
      </m.ul>
      <Reveal className="products-cta">
        <Magnetic><a className="btn" href="#contact">{products.cta} <span className="arr">→</span></a></Magnetic>
      </Reveal>
    </section>
  )
}

/* ---------- Process ---------- */

function Process() {
  const { steps, stepsHead } = useT()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const line = useSpring(scrollYProgress, { stiffness: 100, damping: 25 })

  return (
    <section id="process" className="section">
      <SectionHead kicker={stepsHead.kicker} title={stepsHead.title} />
      <div className="steps" ref={ref}>
        <div className="steps-line"><m.span style={{ scaleX: line }} /></div>
        <div className="steps-line v"><m.span style={{ scaleY: line }} /></div>
        {steps.map((s, i) => (
          <m.div
            className="step"
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease, delay: i * 0.12 }}
          >
            <m.span
              className="step-dot"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.2 + i * 0.12 }}
            >
              {i + 1}
            </m.span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </m.div>
        ))}
      </div>
    </section>
  )
}

/* ---------- Why ---------- */

function Why() {
  const { why } = useT()
  return (
    <section id="why" className="section">
      <div className="why">
        <div className="why-copy">
          <SectionHead kicker={why.kicker} title={why.title} />
          <Reveal delay={0.2}><p>{why.text}</p></Reveal>
        </div>
        <div className="why-grid">
          {why.points.map((p, i) => (
            <m.div
              className="why-card"
              key={i}
              initial={{ opacity: 0, scale: 0.85, rotate: i % 2 ? 3 : -3 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ type: 'spring', stiffness: 120, damping: 16, delay: i * 0.1 }}
              whileHover={{ y: -6, rotate: i % 2 ? 1.5 : -1.5 }}
            >
              <span className={'why-dot d' + i} />
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Contact ---------- */

function Field({ label, error, children }) {
  return (
    <label className={'field' + (error ? ' err' : '')}>
      <span>{label}</span>
      {children}
    </label>
  )
}

function Contact() {
  const { lang, t: { contact: c, ui } } = useLang()
  const [form, setForm] = useState({ name: '', email: '', service: 0, message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed
  const sending = status === 'sending'
  // Without an access key the form falls back to the visitor's email app.
  const copy = WEB3FORMS_KEY ? c.direct : c
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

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
    if (Object.values(errs).some(Boolean)) return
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
        setForm({ name: '', email: '', service: 0, message: '' })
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

  return (
    <section id="contact" className="section">
      <Reveal className="contact" y={60}>
        <div className="contact-copy">
          <SectionHead kicker={c.kicker} title={c.title} />
          <p>{c.text}</p>
          <a className="mail" href={'mailto:' + EMAIL}>{EMAIL}</a>
        </div>
        <AnimatePresence mode="wait">
          {status === 'sent' ? (
            <m.div
              key="sent"
              className="sent"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease }}
            >
              <m.svg viewBox="0 0 52 52" className="tick">
                <m.circle cx="26" cy="26" r="24" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
                <m.path d="M15 27l7 7 15-15" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.5 }} />
              </m.svg>
              <h3>{copy.sentTitle}</h3>
              <p>{copy.sentText} <a href={'mailto:' + EMAIL}>{EMAIL}</a>.</p>
              <button className="btn btn-ghost" onClick={() => setStatus('idle')}>{c.back}</button>
            </m.div>
          ) : (
            <m.form key="form" className="form" onSubmit={submit} noValidate exit={{ opacity: 0, y: -10 }}>
              <Field label={c.name} error={errors.name}>
                <input value={form.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} />
              </Field>
              <Field label={c.email} error={errors.email}>
                <input type="email" value={form.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} />
              </Field>
              <Field label={c.interest}>
                <select value={form.service} onChange={(e) => setForm((f) => ({ ...f, service: Number(e.target.value) }))}>
                  {c.options.map((o, i) => <option key={i} value={i}>{o}</option>)}
                </select>
              </Field>
              <Field label={c.message} error={errors.message}>
                <textarea rows={4} value={form.message} onChange={set('message')} aria-invalid={!!errors.message} />
              </Field>
              {/* Honeypot: people never see this, bots tick it */}
              <input type="checkbox" name="botcheck" hidden tabIndex={-1} aria-hidden="true" autoComplete="off" />
              <m.button
                className="btn" type="submit" aria-disabled={sending}
                whileTap={{ scale: 0.96 }}
                animate={hasErr ? { x: [0, -8, 8, -6, 6, 0] } : {}}
                transition={{ duration: 0.4 }}
              >
                {sending ? c.direct.sending : <>{c.send} <span className="arr">→</span></>}
              </m.button>
              <p className={'form-note' + (hasErr || status === 'failed' ? ' error' : '')} role="status">
                {hasErr ? c.error
                  : status === 'failed' ? <>{c.direct.failed} <a href={'mailto:' + EMAIL}>{EMAIL}</a>.</>
                  : copy.note}
                {COMPANY.legalName && <> <a href={PRIVACY_PATHS[lang]}>{ui.privacy}</a></>}
              </p>
            </m.form>
          )}
        </AnimatePresence>
      </Reveal>
    </section>
  )
}

function Footer() {
  const { lang, t: { ui } } = useLang()
  const { legalName, address, nif, phone } = COMPANY
  return (
    <footer className="footer">
      <Logo />
      <p>© {new Date().getFullYear()} WebITLabs · <a href={'mailto:' + EMAIL}>{EMAIL}</a>
        {phone && <> · <a href={'tel:' + phone.replace(/[^+\d]/g, '')}>{phone}</a></>}
        {legalName && <> · <a href={PRIVACY_PATHS[lang]}>{ui.privacy}</a></>}
        {(legalName || address || nif) && <><br />{[legalName, address, nif && `NIF ${nif}`].filter(Boolean).join(' · ')}</>}
      </p>
      <m.a href="#top" className="to-top" whileHover={{ y: -4 }} aria-label={ui.backToTop}>↑</m.a>
    </footer>
  )
}

const loadFeatures = () => import('./motion-features.js').then((r) => r.default)

export default function App({ lang = 'en' }) {
  return (
    <LazyMotion features={loadFeatures} strict>
    <LangProvider initial={lang}>
      <ScrollBar />
      <Background />
      <Nav />
      <main>
        <Hero />
        <Services />
        <Products />
        <Process />
        <Why />
        <Contact />
      </main>
      <Ticker />
      <Footer />
    </LangProvider>
    </LazyMotion>
  )
}
