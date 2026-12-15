import { renderToString } from 'react-dom/server'
import { MotionConfig } from 'motion/react'
import App from './App.jsx'

export function render(lang) {
  return renderToString(
    <MotionConfig reducedMotion="user">
      <App lang={lang} />
    </MotionConfig>
  )
}
