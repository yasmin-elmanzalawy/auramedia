import { useState } from 'react'
import { Link, useRouter, toHref } from '../router.jsx'
import { contact, services } from '../content.js'

const nav = [
  ['/services', 'services'],
  ['/projects', 'projects'],
  ['/about', 'about'],
]

export function Nav() {
  const { path } = useRouter()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <nav aria-label="Main">
      <div className="navin">
        <Link className="logo" to="/" aria-label="Aura home" onClick={close}>
          <img src={toHref('/logo.png')} alt="Aura" width="65" height="30" />
        </Link>
        <button type="button" className="menu" aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}>
          {open ? 'close' : 'menu'}
        </button>
        <div className={'links' + (open ? ' open' : '')} id="links">
          {nav.map(([to, label]) => (
            <Link key={to} to={to} onClick={close} aria-current={path === to || path.startsWith(to + '/') ? 'page' : undefined}>
              {label}
            </Link>
          ))}
          <Link className="btn" to="/contact" onClick={close}>talk to us</Link>
        </div>
      </div>
    </nav>
  )
}

export function Footer() {
  return (
    <footer>
      <div className="wrap fgrid">
        <div>
          <img src={toHref('/logo.png')} alt="Aura" width="61" height="28" loading="lazy" />
          <p>a social media management and content creation agency in {contact.location.toLowerCase()}</p>
        </div>
        <div className="flinks">
          <b>services</b>
          {services.map(s => <Link key={s.slug} to={'/services/' + s.slug}>{s.name}</Link>)}
        </div>
        <div className="flinks">
          <b>aura</b>
          <Link to="/about">about us</Link>
          <Link to="/projects">projects</Link>
          <Link to="/contact">contact</Link>
        </div>
        <div className="flinks">
          <b>say hi</b>
          <a href={'mailto:' + contact.email}>{contact.email}</a>
          <a href={'https://wa.me/' + contact.phoneIntl}>{contact.phoneDisplay}</a>
          {contact.instagram && <a href={contact.instagram} rel="me">instagram</a>}
          {contact.facebook && <a href={contact.facebook} rel="me">facebook</a>}
        </div>
      </div>
      <div className="wrap copy">© 2026 Aura</div>
    </footer>
  )
}
