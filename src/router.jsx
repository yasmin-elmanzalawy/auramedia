import { createContext, useContext, useEffect, useRef, useState } from 'react'

// A small router: the site has a handful of fixed pages, each prerendered to its own HTML file.
// Moving between pages plays a "curtain" transition: a panel slides over, the page swaps, the panel slides away.
const base = import.meta.env.BASE_URL.replace(/\/$/, '')
const RouterContext = createContext({ path: '/', navigate: () => {} })

const COVER_MS = 520 // how long the curtain takes to cover the screen
const REVEAL_MS = 620 // how long it takes to slide away

export const toHref = path => base + path
const hrefFor = path => toHref(path === '/' ? '/' : path + '/')

export function stripBase(pathname) {
  let p = pathname.startsWith(base) ? pathname.slice(base.length) : pathname
  p = p.replace(/\/index\.html$/, '').replace(/\/+$/, '')
  return p || '/'
}

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const toTop = () => scrollTo({ top: 0, behavior: 'instant' })

export function RouterProvider({ initialPath, children }) {
  const [path, setPath] = useState(initialPath)
  const [curtain, setCurtain] = useState({ state: 'idle', label: '' })
  const busy = useRef(false)

  useEffect(() => {
    const onPop = () => setPath(stripBase(location.pathname))
    addEventListener('popstate', onPop)
    return () => removeEventListener('popstate', onPop)
  }, [])

  const navigate = (to, label = '') => {
    if (busy.current) return
    if (to === path) return scrollTo({ top: 0, behavior: 'smooth' })
    const go = () => { history.pushState(null, '', hrefFor(to)); setPath(to); toTop() }
    if (reducedMotion()) return go()
    busy.current = true
    setCurtain({ state: 'in', label })
    setTimeout(() => {
      go()
      setCurtain({ state: 'out', label })
      setTimeout(() => { setCurtain({ state: 'idle', label: '' }); busy.current = false }, REVEAL_MS)
    }, COVER_MS)
  }

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
      <div className="curtain" data-state={curtain.state} aria-hidden="true">
        <span>{curtain.label}</span>
      </div>
    </RouterContext.Provider>
  )
}

export const useRouter = () => useContext(RouterContext)

const labelFor = to => (to === '/' ? 'home' : to.split('/').pop().replace(/-/g, ' '))

export function Link({ to, children, onClick, ...rest }) {
  const { navigate } = useRouter()
  const handle = e => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to, labelFor(to))
  }
  return <a href={hrefFor(to)} onClick={handle} {...rest}>{children}</a>
}
