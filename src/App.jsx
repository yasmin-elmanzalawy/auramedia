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

// Sections fade up as they scroll into view. The hero has its own entrance animation, so it is left out.
const REVEAL = 'main h2, main .head p, .box, .case, .msg, .typing, .reel, .pills li, .cgrid > div, .about p, .about .btns, main .note'
function useReveal(path) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const els = [...document.querySelectorAll(REVEAL)].filter(el => !el.closest('.hero, .phero, .notes'))
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        const el = e.target
        io.unobserve(el)
        el.dataset.rv = '1'
        // Once it has arrived, drop the reveal styles so hover effects keep their own timing.
        setTimeout(() => { el.removeAttribute('data-rv'); el.style.transitionDelay = '' }, 1400)
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    for (const el of els) {
      const i = [...el.parentElement.children].indexOf(el)
      el.style.transitionDelay = Math.min(i, 5) * 90 + 'ms'
      el.dataset.rv = '0'
      io.observe(el)
    }
    return () => io.disconnect()
  }, [path])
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
  useReveal(path)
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

