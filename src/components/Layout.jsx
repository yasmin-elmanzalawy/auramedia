import { useState } from 'react'
import { Link, useRouter, toHref } from '../router.jsx'
import { contact, services } from '../content.js'

const nav = [
  ['/', 'home'],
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
          <img src={toHref('/logo.png')} alt="Aura" width="78" height="36" />
        </Link>
        <div className={'links' + (open ? ' open' : '')} id="links">
          {nav.map(([to, label]) => (
            <Link key={to} to={to} onClick={close} aria-current={path === to || (to !== '/' && path.startsWith(to + '/')) ? 'page' : undefined}>
              {label}
            </Link>
          ))}
        </div>
        <div className="actions">
          <a className="wa" href={'https://wa.me/' + contact.phoneIntl} aria-label={'WhatsApp ' + contact.whatsappName} target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.3-.5-.5-1-1.1-1.3-1.7-.1-.2 0-.4.1-.5l.4-.4.2-.4v-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.6.6-.9 1.3-.9 2.1 0 .9.4 1.8 1 2.6 1 1.4 2.3 2.5 3.8 3.2 1.4.6 2 .6 2.7.5.4-.1 1.3-.5 1.5-1 .2-.5.2-.9.1-1l-.5-.3Z"/></svg>
          </a>
          <Link className="btn" to="/contact" onClick={close}>talk to us</Link>
          <button type="button" className="menu" aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}>
            {open ? 'close' : 'menu'}
          </button>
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
