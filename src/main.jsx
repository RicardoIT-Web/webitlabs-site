import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import App, { langFromPath } from './App.jsx'
import './styles.css'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App lang={langFromPath(window.location.pathname)} />
    </MotionConfig>
  </StrictMode>
)

// The build pre-renders the page to HTML for search engines; hydrate it when present.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
