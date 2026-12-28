import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import { hrefFor, routeFromPath } from './routes.js'
import './styles.css'

const { page, lang } = routeFromPath(window.location.pathname)

// The site used to be one page: send old links such as /#services to the new pages.
const old = window.location.hash.slice(1)
if (page === 'home' && ['services', 'products', 'process', 'why', 'contact'].includes(old)) {
  window.location.replace(hrefFor(old, lang))
}

const root = document.getElementById('root')
const app = <StrictMode><App page={page} lang={lang} /></StrictMode>

// The build pre-renders every page to HTML for search engines; hydrate it when present.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
