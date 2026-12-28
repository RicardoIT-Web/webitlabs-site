// Every page of the site and its address in each language.
// Used by the app (links), the pre-render script (files + sitemap) and the SEO tags.
export const ROUTES = {
  home: { en: '/', pt: '/pt/' },
  services: { en: '/services/', pt: '/pt/servicos/' },
  products: { en: '/products/', pt: '/pt/produtos/' },
  process: { en: '/how-we-work/', pt: '/pt/como-trabalhamos/' },
  why: { en: '/why-us/', pt: '/pt/porque-nos/' },
  contact: { en: '/contact/', pt: '/pt/contacto/' },
  privacy: { en: '/privacy/', pt: '/pt/privacidade/' },
}

export const hrefFor = (page, lang) => ROUTES[page][lang]

export function routeFromPath(pathname) {
  const path = pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')
  for (const [page, langs] of Object.entries(ROUTES))
    for (const [lang, href] of Object.entries(langs))
      if (href === path) return { page, lang }
  return { page: 'home', lang: path.startsWith('/pt/') ? 'pt' : 'en' }
}
