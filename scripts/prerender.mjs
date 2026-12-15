// Pre-renders the site to static HTML for each language, then writes the sitemap.
// Runs after `vite build` and the SSR build (see package.json "build").
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const { render } = await import(path.join(root, 'dist-ssr', 'entry-server.js'))
const { content, EMAIL } = await import(path.join(root, 'src', 'content.js'))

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
    `<meta property="og:image:alt" content="${esc(t.hero.before + ' ' + t.hero.highlight + ' ' + t.hero.after)}">`,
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

const urls = Object.values(PAGES).map((p) => `  <url>
    <loc>${SITE}${p}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}/"/>
    <xhtml:link rel="alternate" hreflang="pt-PT" href="${SITE}/pt/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/"/>
  </url>`).join('\n')
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`)
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log('sitemap written')
