import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App, { metaFor, routes } from './App.jsx'

export { routes, metaFor }

export function render(path) {
  return renderToString(<StrictMode><App initialPath={path} /></StrictMode>)
}
