// Pre-renders the site to static HTML for each language, then writes the sitemap.
// Runs after `vite build` and the SSR build (see package.json "build").
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
// Windows needs file:// URLs for dynamic imports.
const load = (...p) => import(pathToFileURL(path.join(root, ...p)).href)
const { render } = await load('dist-ssr', 'entry-server.js')
const { content, EMAIL, COMPANY, PRIVACY_PATHS } = await load('src', 'content.js')
const { privacy } = await load('src', 'privacy.js')

const SITE = 'https://webitlabs.eu'
const PAGES = { en: '/', pt: '/pt/' }
const LOCALE = { en: 'en_GB', pt: 'pt_PT' }
const HREFLANG = { en: 'en', pt: 'pt-PT' }
const today = new Date().toISOString().slice(0, 10)

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function jsonLd(lang) {
  const t = content[lang]
  const url = SITE + PAGES[lang]
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': SITE + '/#org',
        name: 'WebITLabs',
        url: SITE + '/',
        logo: SITE + '/logo-512.png',
        email: EMAIL,
        ...(COMPANY.legalName && { legalName: COMPANY.legalName }),
        ...(COMPANY.address && { address: COMPANY.address }),
        ...(COMPANY.nif && { vatID: `PT${COMPANY.nif}` }),
        ...(COMPANY.phone && { telephone: COMPANY.phone }),
        areaServed: ['Portugal', 'Europe'],
        description: t.meta.description,
        contactPoint: { '@type': 'ContactPoint', email: EMAIL, contactType: 'sales', availableLanguage: ['English', 'Portuguese'] },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: t.servicesHead.kicker,
          itemListElement: t.services.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.title, description: s.text, provider: { '@id': SITE + '/#org' } },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': SITE + '/#website',
        url: SITE + '/',
        name: 'WebITLabs',
        publisher: { '@id': SITE + '/#org' },
        inLanguage: ['en', 'pt-PT'],
      },
      {
        '@type': 'WebPage',
        '@id': url + '#webpage',
        url,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: HREFLANG[lang],
        isPartOf: { '@id': SITE + '/#website' },
        about: { '@id': SITE + '/#org' },
        primaryImageOfPage: SITE + '/og-image.jpg',
      },
      {
        '@type': 'SoftwareApplication',
        name: 'Quadra',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        description: t.products.text,
        publisher: { '@id': SITE + '/#org' },
      },
    ],
  }
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

function head(lang) {
  const t = content[lang]
  const url = SITE + PAGES[lang]
  const other = lang === 'en' ? 'pt' : 'en'
  return [
    `<title>${esc(t.meta.title)}</title>`,
    `<meta name="description" content="${esc(t.meta.description)}">`,
    `<link rel="canonical" href="${url}">`,
    `<link rel="alternate" hreflang="en" href="${SITE}/">`,
    `<link rel="alternate" hreflang="pt-PT" href="${SITE}/pt/">`,
    `<link rel="alternate" hreflang="x-default" href="${SITE}/">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="WebITLabs">`,
    `<meta property="og:locale" content="${LOCALE[lang]}">`,
    `<meta property="og:locale:alternate" content="${LOCALE[other]}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:title" content="${esc(t.meta.title)}">`,
    `<meta property="og:description" content="${esc(t.meta.description)}">`,
    `<meta property="og:image" content="${SITE}/og-image.jpg">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${esc(t.hero.eyebrow)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(t.meta.title)}">`,
    `<meta name="twitter:description" content="${esc(t.meta.description)}">`,
    `<meta name="twitter:image" content="${SITE}/og-image.jpg">`,
    `<script type="application/ld+json">${jsonLd(lang)}</script>`,
  ].join('\n  ')
}

// Inline the app stylesheet so first paint doesn't wait on a second request.
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8').replace(
  /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/,
  (_, href) => `<style>${fs.readFileSync(path.join(dist, href), 'utf8')}</style>`,
)

for (const lang of Object.keys(PAGES)) {
  const html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${HREFLANG[lang]}">`)
    .replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, head(lang))
    .replace('<div id="root"></div>', `<div id="root">${render(lang)}</div>`)
  const out = path.join(dist, PAGES[lang], 'index.html')
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, html)
  console.log('prerendered', PAGES[lang])
}

// Privacy policy: plain static pages in the site's own styles.
function privacyPage(lang) {
  const p = privacy[lang]
  const alternates = [['en', PRIVACY_PATHS.en], ['pt-PT', PRIVACY_PATHS.pt], ['x-default', PRIVACY_PATHS.en]]
  const seo = [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}">`,
    `<link rel="canonical" href="${SITE}${PRIVACY_PATHS[lang]}">`,
    ...alternates.map(([code, href]) => `<link rel="alternate" hreflang="${code}" href="${SITE}${href}">`),
  ].join('\n  ')
  const body = `<main class="legal">
    <a href="${PAGES[lang]}">← ${esc(p.back)}</a>
    <h1>${esc(p.heading)}</h1>
    ${p.sections.map(([h, text]) => `<h2>${esc(h)}</h2>\n    <p>${esc(text)}</p>`).join('\n    ')}
  </main>`
  return template
    .replace(/<html lang="[^"]*">/, `<html lang="${HREFLANG[lang]}">`)
    .replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, () => seo)
    .replace(/<script type="module"[^>]*><\/script>/g, '')
    .replace(/<link rel="modulepreload"[^>]*>/g, '')
    .replace('<div id="root"></div>', () => body)
}

const groups = [PAGES]
if (COMPANY.legalName) {
  groups.push(PRIVACY_PATHS)
  for (const lang of Object.keys(PRIVACY_PATHS)) {
    const out = path.join(dist, PRIVACY_PATHS[lang], 'index.html')
    fs.mkdirSync(path.dirname(out), { recursive: true })
    fs.writeFileSync(out, privacyPage(lang))
    console.log('prerendered', PRIVACY_PATHS[lang])
  }
} else {
  console.warn('privacy pages skipped: set COMPANY.legalName in src/content.js')
}

const urls = groups.flatMap((g) => Object.values(g).map((p) => `  <url>
    <loc>${SITE}${p}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}${g.en}"/>
    <xhtml:link rel="alternate" hreflang="pt-PT" href="${SITE}${g.pt}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${g.en}"/>
  </url>`)).join('\n')
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`)
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log('sitemap written')
