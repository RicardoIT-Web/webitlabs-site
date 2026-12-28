import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export const render = (page, lang) => renderToString(<App page={page} lang={lang} />)
