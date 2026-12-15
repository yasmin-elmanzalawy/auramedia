import { createContext, useContext, useEffect, useState } from 'react'

// A small router: the site has a handful of fixed pages, each prerendered to its own HTML file.
const base = import.meta.env.BASE_URL.replace(/\/$/, '')
const RouterContext = createContext({ path: '/', navigate: () => {} })

export const toHref = path => base + path

export function stripBase(pathname) {
  let p = pathname.startsWith(base) ? pathname.slice(base.length) : pathname
  p = p.replace(/\/index\.html$/, '').replace(/\/+$/, '')
  return p || '/'
}

export function RouterProvider({ initialPath, children }) {
  const [path, setPath] = useState(initialPath)

  useEffect(() => {
    const onPop = () => setPath(stripBase(location.pathname))
    addEventListener('popstate', onPop)
    return () => removeEventListener('popstate', onPop)
  }, [])

  const navigate = to => {
    if (to === path) return scrollTo(0, 0)
    history.pushState(null, '', toHref(to === '/' ? '/' : to + '/'))
    setPath(to)
    scrollTo(0, 0)
  }

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>
}

export const useRouter = () => useContext(RouterContext)

export function Link({ to, children, onClick, ...rest }) {
  const { navigate } = useRouter()
  const href = toHref(to === '/' ? '/' : to + '/')
  const handle = e => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }
  return <a href={href} onClick={handle} {...rest}>{children}</a>
}
