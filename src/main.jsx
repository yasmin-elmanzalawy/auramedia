import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import { stripBase } from './router.jsx'

const root = document.getElementById('root')
const app = <StrictMode><App initialPath={stripBase(location.pathname)} /></StrictMode>

// Built pages arrive already rendered (good for search engines), so React just takes them over.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
