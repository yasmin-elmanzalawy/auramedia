import { useEffect } from 'react'
import { RouterProvider, useRouter } from './router.jsx'
import { Nav, Footer } from './components/Layout.jsx'
import { About, ContactPage, Home, NotFound, Projects, Service, Services } from './pages/Pages.jsx'
import { notFound, pages, services } from './content.js'
import { siteUrl } from '../site.config.js'
import './styles.css'

export const routes = Object.keys(pages)

function pageFor(path) {
  if (path === '/') return <Home />
  if (path === '/about') return <About />
  if (path === '/services') return <Services />
  if (path === '/projects') return <Projects />
  if (path === '/contact') return <ContactPage />
  const m = path.match(/^\/services\/([\w-]+)$/)
  if (m && services.some(s => s.slug === m[1])) return <Service slug={m[1]} />
  return <NotFound />
}

export const metaFor = path => pages[path] || notFound

function Page() {
  const { path } = useRouter()
  useEffect(() => {
    // Keep the title, description and canonical link right after moving between pages in the browser.
    const m = metaFor(path)
    document.title = m.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', m.description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', siteUrl + (path === '/' ? '/' : path + '/'))
  }, [path])
  return (
    <>
      <a className="skip" href="#main">skip to content</a>
      <Nav />
      <main id="main">{pageFor(path)}</main>
      <Footer />
    </>
  )
}

export default function App({ initialPath }) {
  return <RouterProvider initialPath={initialPath}><Page /></RouterProvider>
}

