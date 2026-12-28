// Pre-renders every page to static HTML in each language, then writes the sitemap.
// Runs after `vite build` and the SSR build (see package.json "build").
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
// Windows needs file:// URLs for dynamic imports.
const load = (...p) => import(pathToFileURL(path.join(root, ...p)).href)
const { render } = await load('dist-ssr', 'entry-server.js')
const { content, EMAIL, COMPANY } = await load('src', 'content.js')
const { privacy } = await load('src', 'privacy.js')
const { ROUTES } = await load('src', 'routes.js')

const SITE = 'https://webitlabs.eu'
const LOCALE = { en: 'en_GB', pt: 'pt_PT' }
const HREFLANG = { en: 'en', pt: 'pt-PT' }
const today = new Date().toISOString().slice(0, 10)

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const metaFor = (page, lang) => (page === 'privacy' ? privacy[lang] : content[lang].meta[page])
const labelFor = (page, lang) =>
  page === 'home' ? content[lang].ui.home : page === 'privacy' ? privacy[lang].heading : content[lang].nav.find((n) => n.id === page).label

// Structured data: the company on every page, plus what that page is about.
function jsonLd(page, lang) {
  const t = content[lang]
  const meta = metaFor(page, lang)
  const url = SITE + ROUTES[page][lang]
  const org = { '@id': SITE + '/#org' }
  const graph = [
    {
      '@type': 'Organization',
      ...org,
      name: 'WebITLabs',
      url: SITE + '/',
      logo: SITE + '/logo-512.png',
      email: EMAIL,
      ...(COMPANY.legalName && { legalName: COMPANY.legalName }),
      ...(COMPANY.address && { address: COMPANY.address }),
      ...(COMPANY.nif && { vatID: `PT${COMPANY.nif}` }),
      ...(COMPANY.phone && { telephone: COMPANY.phone }),
      areaServed: ['Portugal', 'Europe'],
      description: t.meta.home.description,
      contactPoint: { '@type': 'ContactPoint', email: EMAIL, contactType: 'sales', availableLanguage: ['English', 'Portuguese'] },
    },
    { '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: 'WebITLabs', publisher: org, inLanguage: ['en', 'pt-PT'] },
    {
      '@type': page === 'contact' ? 'ContactPage' : 'WebPage',
      '@id': url + '#webpage',
      url,
      name: meta.title,
      description: meta.description,
      inLanguage: HREFLANG[lang],
      isPartOf: { '@id': SITE + '/#website' },
      about: org,
      primaryImageOfPage: SITE + '/og-image.jpg',
    },
  ]
  if (page !== 'home') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: ['home', page].map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: labelFor(p, lang), item: SITE + ROUTES[p][lang] })),
    })
  }
  if (page === 'home' || page === 'services') {
    const href = SITE + ROUTES.services[lang]
    graph.push(...t.services.map((s) => ({ '@type': 'Service', name: s.title, description: s.text, url: `${href}#${s.icon}`, provider: org, areaServed: ['Portugal', 'Europe'] })))
  }
  if (page === 'products') {
    graph.push({ '@type': 'SoftwareApplication', name: 'QuadraLabs', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', description: t.products.text, publisher: org })
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}

const alternates = (page) => [['en', ROUTES[page].en], ['pt-PT', ROUTES[page].pt], ['x-default', ROUTES[page].en]]

function head(page, lang) {
  const meta = metaFor(page, lang)
  const url = SITE + ROUTES[page][lang]
  const other = lang === 'en' ? 'pt' : 'en'
  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}">`,
    `<link rel="canonical" href="${url}">`,
    ...alternates(page).map(([code, href]) => `<link rel="alternate" hreflang="${code}" href="${SITE}${href}">`),
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="WebITLabs">`,
    `<meta property="og:locale" content="${LOCALE[lang]}">`,
    `<meta property="og:locale:alternate" content="${LOCALE[other]}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:title" content="${esc(meta.title)}">`,
    `<meta property="og:description" content="${esc(meta.description)}">`,
    `<meta property="og:image" content="${SITE}/og-image.jpg">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${esc(content[lang].hero.eyebrow)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(meta.title)}">`,
    `<meta name="twitter:description" content="${esc(meta.description)}">`,
    `<meta name="twitter:image" content="${SITE}/og-image.jpg">`,
    `<script type="application/ld+json">${jsonLd(page, lang)}</script>`,
  ].join('\n  ')
}

// Inline the app stylesheet so first paint doesn't wait on a second request.
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8').replace(
  /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/,
  (_, href) => `<style>${fs.readFileSync(path.join(dist, href), 'utf8')}</style>`,
)

if (!COMPANY.legalName) console.warn('privacy pages skipped: set COMPANY.legalName in src/content.js')
const pages = Object.keys(ROUTES).filter((p) => p !== 'privacy' || COMPANY.legalName)

for (const page of pages) {
  for (const [lang, href] of Object.entries(ROUTES[page])) {
    const html = template
      .replace(/<html lang="[^"]*">/, `<html lang="${HREFLANG[lang]}">`)
      .replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, () => head(page, lang))
      .replace('<div id="root"></div>', () => `<div id="root">${render(page, lang)}</div>`)
    const out = path.join(dist, href, 'index.html')
    fs.mkdirSync(path.dirname(out), { recursive: true })
    fs.writeFileSync(out, html)
    console.log('prerendered', href)
  }
}

const urls = pages.flatMap((page) => Object.values(ROUTES[page]).map((href) => `  <url>
    <loc>${SITE}${href}</loc>
    <lastmod>${today}</lastmod>
${alternates(page).map(([code, alt]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${SITE}${alt}"/>`).join('\n')}
  </url>`)).join('\n')
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`)
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log('sitemap written')
