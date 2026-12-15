import { Fragment, useEffect, useRef, useState } from 'react'
import {
  motion, AnimatePresence, useScroll, useSpring, useTransform,
  useMotionValue, useMotionTemplate, useInView,
} from 'motion/react'
import {
  EMAIL, PRODUCT_VIDEO, PRODUCT_VIDEO_POSTER, nav, hero, ticker,
  services, steps, why, products, serviceOptions,
} from './content.js'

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
    <motion.span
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
    </motion.span>
  )
}

function Reveal({ children, delay = 0, y = 40, className, as = 'div' }) {
  const M = motion[as]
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
      <motion.h2
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        transition={{ staggerChildren: 0.05 }}
      >
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="word-mask">
              <motion.span
                className="word"
                variants={{ hidden: { y: '110%' }, show: { y: 0, transition: { duration: 0.8, ease } } }}
              >
                {w}
              </motion.span>
            </span>{' '}
          </Fragment>
        ))}
      </motion.h2>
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
        <motion.div
          key={b.c}
          className={'blob ' + b.c}
          animate={{ x: b.x, y: b.y, scale: [1, 1.15, 0.95, 1] }}
          transition={{ duration: b.d, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
      <div className="dots" />
    </div>
  )
}

/* ---------- Navigation ---------- */

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="WebITLabs home">
      <motion.svg
        className="mark" viewBox="0 0 32 32" aria-hidden="true"
        whileHover={{ rotate: -12, scale: 1.1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 12 }}
      >
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7c5cff" /><stop offset="1" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#lg)" />
        <path d="M9 11l3.2 10 3.8-8 3.8 8L23 11" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </motion.svg>
      <span>WebIT<b>Labs</b></span>
    </a>
  )
}

const navIds = nav.map((n) => n.id)

function Nav() {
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
      <motion.header
        className={'nav' + (scrolled ? ' scrolled' : '')}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease, delay: 0.2 }}
      >
        <Logo />
        <nav className="pill" aria-label="Main" onPointerLeave={() => setHovered(null)}>
          {nav.map((n) => (
            <a
              key={n.id}
              href={'#' + n.id}
              className={active === n.id ? 'on' : ''}
              aria-current={active === n.id ? 'true' : undefined}
              onPointerEnter={() => setHovered(n.id)}
            >
              {shown === n.id && (
                <motion.span layoutId="pill-bg" className="pill-bg" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
              )}
              <span className="pill-label">{n.label}</span>
            </a>
          ))}
        </nav>
        <Magnetic>
          <a className="btn btn-sm nav-cta" href="#contact">Let's talk</a>
        </Magnetic>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="overlay-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="menu-label">{open ? 'Close' : 'Menu'}</span>
          <span className={'menu-icon' + (open ? ' x' : '')}><i /><i /></span>
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="overlay-menu"
            className="overlay"
            initial={{ clipPath: 'circle(0% at calc(100% - 48px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 48px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 48px) 40px)' }}
            transition={{ duration: 0.7, ease }}
          >
            <nav aria-label="Mobile">
              {nav.map((n, i) => (
                <motion.a
                  key={n.id}
                  href={'#' + n.id}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.6, ease }}
                >
                  <span className="ov-num">{String(i + 1).padStart(2, '0')}</span>
                  {n.label}
                </motion.a>
              ))}
            </nav>
            <motion.a
              className="ov-mail"
              href={'mailto:' + EMAIL}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {EMAIL}
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function ScrollBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div className="progress" style={{ scaleX }} />
}

/* ---------- Hero ---------- */

const FLOW = [{ label: 'New order' }, { label: 'ERP sync' }, { label: 'Invoice sent' }]

function HeroCard() {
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
  const [log, setLog] = useState([{ id: 1041 }, { id: 1040 }, { id: 1039 }])

  useEffect(() => {
    let t
    if (step === -1) t = setTimeout(() => setStep(0), 900)
    else if (step < FLOW.length) t = setTimeout(() => setStep(step + 1), 1100)
    else {
      setLog((l) => [{ id: l[0].id + 1 }, ...l].slice(0, 3))
      t = setTimeout(() => setStep(-1), 2200)
    }
    return () => clearTimeout(t)
  }, [step])

  return (
    <motion.div
      className="hero-stage"
      initial={{ opacity: 0, y: 80, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.2, ease, delay: 0.9 }}
    >
      <motion.div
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
        <motion.div className="glare" style={{ background: glare }} />
        <div className="hc-top"><i /><i /><i /><span>workflow.run</span></div>
        <div className="hc-body">
          <div className="flow">
            {FLOW.map((f, i) => (
              <div className="flow-seg" key={f.label}>
                <motion.div
                  className={'node' + (step === i ? ' active' : '') + (step > i ? ' done' : '')}
                  animate={{ scale: step === i ? 1.06 : 1, y: step === i ? -3 : 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                >
                  <span className="node-ico">
                    <AnimatePresence mode="wait" initial={false}>
                      {step > i ? (
                        <motion.span key="ok" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.6, transition: { duration: 0.35, delay: i * 0.12 } }}>✓</motion.span>
                      ) : step === i ? (
                        <motion.span key="spin" className="spinner" initial={{ opacity: 0 }} animate={{ opacity: 1, rotate: 360 }} exit={{ opacity: 0 }} transition={{ rotate: { duration: 0.9, repeat: Infinity, ease: 'linear' }, opacity: { duration: 0.2 } }} />
                      ) : (
                        <motion.span key="idle" className="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} />
                      )}
                    </AnimatePresence>
                  </span>
                  {f.label}
                </motion.div>
                {i < FLOW.length - 1 && (
                  <div className="wire">
                    <motion.span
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
            <AnimatePresence initial={false}>
              {log.map((l) => (
                <motion.div
                  key={l.id}
                  className="feed-row"
                  layout
                  initial={{ opacity: 0, y: -24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 40 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                >
                  <span className="feed-ok">✓</span>
                  <span className="feed-text">Order #{l.id} processed</span>
                  <span className="feed-tags"><em>Stock</em><em>Invoice</em><em>Email</em></span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <p className="hc-note"><span className="ok" /> Automated, running 24/7</p>
        </div>
        <motion.div
          className="float-chip c1"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          ⚡ Running on autopilot
        </motion.div>
        <motion.div
          className="float-chip c2"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          ✓ Synced with ERP
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 160])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const words = [...hero.before.split(' ').map((w) => [w, false]), ...hero.highlight.split(' ').map((w) => [w, true]), ...hero.after.split(' ').map((w) => [w, false])]

  return (
    <section className="hero" id="top" ref={ref}>
      <motion.div style={{ y, opacity }} className="hero-copy">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease, delay: 0.3 }}
        >
          <span className="dot" /> {hero.eyebrow}
        </motion.p>
        <h1 aria-label={`${hero.before} ${hero.highlight} ${hero.after}`}>
          {words.map(([w, hl], i) => (
            <Fragment key={i}>
              <span className="word-mask" aria-hidden="true">
                <motion.span
                  className={'word' + (hl ? ' grad' : '')}
                  initial={{ y: '110%', rotate: 6 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ duration: 1, ease, delay: 0.4 + i * 0.07 }}
                >
                  {w}
                </motion.span>
              </span>{' '}
            </Fragment>
          ))}
        </h1>
        <motion.p
          className="lead"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 1.1 }}
        >
          {hero.lead}
        </motion.p>
        <motion.div
          className="cta-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 1.25 }}
        >
          <Magnetic><a className="btn" href="#contact">Start a project <span className="arr">→</span></a></Magnetic>
          <Magnetic><a className="btn btn-ghost" href="#services">Explore services</a></Magnetic>
        </motion.div>
      </motion.div>
      <HeroCard />
    </section>
  )
}

function Ticker() {
  const items = [...ticker, ...ticker]
  return (
    <div className="ticker" aria-hidden="true">
      <motion.div
        className="track"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {items.map((t, i) => <span key={i}>{t}<em>✦</em></span>)}
      </motion.div>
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
  const spot = useMotionTemplate`radial-gradient(420px circle at ${mx}% ${my}%, rgba(124,92,255,.14), transparent 55%)`

  return (
    <motion.article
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
      <motion.div className="spot" style={{ background: spot }} />
      <motion.div
        className="icon"
        whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
        transition={{ duration: 0.6 }}
      >
        <svg viewBox="0 0 24 24">{icons[s.icon]}</svg>
      </motion.div>
      <h3>{s.title}</h3>
      <p>{s.text}</p>
      <ul>
        {s.tags.map((t, j) => (
          <motion.li
            key={t}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.4 + j * 0.08 }}
          >
            {t}
          </motion.li>
        ))}
      </ul>
      <span className="card-num">0{i + 1}</span>
    </motion.article>
  )
}

function Services() {
  return (
    <section id="services" className="section">
      <SectionHead kicker="Services" title="Everything you need to go digital, under one roof." />
      <div className="cards">
        {services.map((s, i) => <ServiceCard key={s.title} s={s} i={i} />)}
      </div>
    </section>
  )
}

/* ---------- Products (video) ---------- */

function Products() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1])
  const rotateX = useTransform(scrollYProgress, [0, 1], [18, 0])
  const radius = useTransform(scrollYProgress, [0, 1], [48, 24])

  return (
    <section id="products" className="section">
      <SectionHead kicker="Products" title={products.title} center />
      <Reveal className="products-lead"><p>{products.text}</p></Reveal>
      <div className="video-wrap" ref={ref}>
        <motion.div className="video-frame" style={{ scale, rotateX, borderRadius: radius }}>
          <div className="vf-top"><i /><i /><i /><span>{products.name} · {products.tagline}</span></div>
          {PRODUCT_VIDEO ? (
            <video
              aria-label="Quadra product tour video"
              src={PRODUCT_VIDEO}
              poster={PRODUCT_VIDEO_POSTER || undefined}
              autoPlay muted loop playsInline controls
              preload="metadata"
            />
          ) : (
            <div className="video-placeholder">
              <motion.div
                className="play"
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              </motion.div>
              <p>Product video coming soon</p>
            </div>
          )}
        </motion.div>
        <motion.div className="video-glow" style={{ scale }} aria-hidden="true" />
      </div>
      <motion.ul
        className="features"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        transition={{ staggerChildren: 0.07 }}
      >
        {products.features.map((f) => (
          <motion.li
            key={f.title}
            variants={{ hidden: { opacity: 0, y: 30, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 160, damping: 18 } } }}
            whileHover={{ y: -4 }}
          >
            <strong>{f.title}</strong>
            <span>{f.text}</span>
          </motion.li>
        ))}
      </motion.ul>
      <Reveal className="products-cta">
        <Magnetic><a className="btn" href="#contact">{products.cta} <span className="arr">→</span></a></Magnetic>
      </Reveal>
    </section>
  )
}

/* ---------- Process ---------- */

function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const line = useSpring(scrollYProgress, { stiffness: 100, damping: 25 })

  return (
    <section id="process" className="section">
      <SectionHead kicker="How we work" title="From idea to live, in four clear steps." />
      <div className="steps" ref={ref}>
        <div className="steps-line"><motion.span style={{ scaleX: line }} /></div>
        <div className="steps-line v"><motion.span style={{ scaleY: line }} /></div>
        {steps.map((s, i) => (
          <motion.div
            className="step"
            key={s.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease, delay: i * 0.12 }}
          >
            <motion.span
              className="step-dot"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.2 + i * 0.12 }}
            >
              {i + 1}
            </motion.span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

/* ---------- Why ---------- */

function Why() {
  return (
    <section id="why" className="section">
      <div className="why">
        <div className="why-copy">
          <SectionHead kicker="Why WebITLabs" title={why.title} />
          <Reveal delay={0.2}><p>{why.text}</p></Reveal>
        </div>
        <div className="why-grid">
          {why.points.map((p, i) => (
            <motion.div
              className="why-card"
              key={p.title}
              initial={{ opacity: 0, scale: 0.85, rotate: i % 2 ? 3 : -3 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ type: 'spring', stiffness: 120, damping: 16, delay: i * 0.1 }}
              whileHover={{ y: -6, rotate: i % 2 ? 1.5 : -1.5 }}
            >
              <span className={'why-dot d' + i} />
              <h4>{p.title}</h4>
              <p>{p.text}</p>
            </motion.div>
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
  const [form, setForm] = useState({ name: '', email: '', service: serviceOptions[0], message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  function submit(e) {
    e.preventDefault()
    const errs = {
      name: !form.name.trim(),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()),
      message: !form.message.trim(),
    }
    setErrors(errs)
    if (Object.values(errs).some(Boolean)) return
    const subject = `Project enquiry: ${form.service} (${form.name.trim()})`
    const body = `${form.message.trim()}\n\n${form.name.trim()}\n${form.email.trim()}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const hasErr = Object.values(errors).some(Boolean)

  return (
    <section id="contact" className="section">
      <Reveal className="contact" y={60}>
        <div className="contact-copy">
          <SectionHead kicker="Let's talk" title="Have a project in mind?" />
          <p>Tell us a little about what you need and we will get back to you within one business day.</p>
          <a className="mail" href={'mailto:' + EMAIL}>{EMAIL}</a>
        </div>
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div
              key="sent"
              className="sent"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease }}
            >
              <motion.svg viewBox="0 0 52 52" className="tick">
                <motion.circle cx="26" cy="26" r="24" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
                <motion.path d="M15 27l7 7 15-15" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.5 }} />
              </motion.svg>
              <h3>Your email app should open now</h3>
              <p>If it doesn't, write to us at <a href={'mailto:' + EMAIL}>{EMAIL}</a>.</p>
              <button className="btn btn-ghost" onClick={() => setSent(false)}>Back to the form</button>
            </motion.div>
          ) : (
            <motion.form key="form" className="form" onSubmit={submit} noValidate exit={{ opacity: 0, y: -10 }}>
              <Field label="Name" error={errors.name}>
                <input value={form.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} />
              </Field>
              <Field label="Email" error={errors.email}>
                <input type="email" value={form.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} />
              </Field>
              <Field label="I'm interested in">
                <select value={form.service} onChange={set('service')}>
                  {serviceOptions.map((o) => <option key={o}>{o}</option>)}
                </select>
              </Field>
              <Field label="Message" error={errors.message}>
                <textarea rows={4} value={form.message} onChange={set('message')} aria-invalid={!!errors.message} />
              </Field>
              <motion.button
                className="btn" type="submit"
                whileTap={{ scale: 0.96 }}
                animate={hasErr ? { x: [0, -8, 8, -6, 6, 0] } : {}}
                transition={{ duration: 0.4 }}
              >
                Send message <span className="arr">→</span>
              </motion.button>
              <p className={'form-note' + (hasErr ? ' error' : '')} role="status">
                {hasErr ? 'Please fill in your name, a valid email and a short message.' : 'This opens your email app with the message ready to send.'}
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </Reveal>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <Logo />
      <p>© {new Date().getFullYear()} WebITLabs · <a href={'mailto:' + EMAIL}>{EMAIL}</a></p>
      <motion.a href="#top" className="to-top" whileHover={{ y: -4 }} aria-label="Back to top">↑</motion.a>
    </footer>
  )
}

export default function App() {
  return (
    <>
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
    </>
  )
}
