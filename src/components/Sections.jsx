import { useEffect, useRef, useState } from 'react'
import { Link, toHref } from '../router.jsx'
import { Words } from './Words.jsx'
import { about, contact, principles, projects, reels, services } from '../content.js'

export function Ticker() {
  const words = ['social media management', 'content creation', 'community management', 'reels', 'video production', 'event videography', 'video editing', 'instagram & facebook']
  return (
    <div className="ticker" aria-hidden="true">
      <div className="track">
        {[...words, ...words].map((w, i) => <span key={i}>{w}</span>)}
      </div>
    </div>
  )
}

export function Reels() {
  const strip = useRef(null)
  const dialog = useRef(null)
  const [open, setOpen] = useState(null)
  const step = d => {
    const r = strip.current.querySelector('.reel')
    strip.current.scrollBy({ left: d * (r ? r.getBoundingClientRect().width + 20 : 260), behavior: 'smooth' })
  }

  // Each reel plays silently while it is on screen and pauses when it scrolls away.
  // Nothing is downloaded until a reel comes into view.
  useEffect(() => {
    const vids = [...strip.current.querySelectorAll('video')]
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        const v = e.target
        if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}) } else v.pause()
      }
    }, { threshold: 0.5 })
    vids.forEach(v => io.observe(v))
    return () => io.disconnect()
  }, [])

  const show = r => { setOpen(r); dialog.current.showModal() }
  const hide = () => dialog.current.close()

  return (
    <section className="band reels" style={{ paddingBottom: 0 }} aria-labelledby="reels-h">
      <div className="wrap">
        <div className="head">
          <h2 id="reels-h">fresh off the camera.</h2>
          <div className="arrows">
            <button type="button" aria-label="Previous reel" onClick={() => step(-1)}>←</button>
            <button type="button" aria-label="Next reel" onClick={() => step(1)}>→</button>
          </div>
        </div>
        <div className="strip" ref={strip} tabIndex={0} aria-label="Reels"
          onKeyDown={e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}>
          {reels.map(r => (
            <button type="button" className={'reel ' + r.shape} key={r.src} onClick={() => show(r)} aria-label={'Play ' + r.cap + ' with sound'}>
              <video src={toHref('/' + r.src)} poster={toHref('/' + r.poster)} muted loop playsInline preload="none" />
              <span className="sound" aria-hidden="true">tap for sound</span>
              <span className="cap">{r.cap}</span>
            </button>
          ))}
        </div>
      </div>
      <dialog className="viewer" ref={dialog} onClose={() => setOpen(null)} onClick={e => { if (e.target === e.currentTarget) hide() }}>
        {open && <video className={open.shape} src={toHref('/' + open.src)} poster={toHref('/' + open.poster)} controls autoPlay playsInline />}
        <button type="button" className="x" onClick={hide} aria-label="Close video">×</button>
      </dialog>
    </section>
  )
}

// Shows the poster image and only loads the video when someone presses play.
export function ClickVideo({ src, poster, label = 'Play video' }) {
  const [on, setOn] = useState(false)
  if (on) return <video src={toHref('/' + src)} poster={poster && toHref('/' + poster)} controls autoPlay playsInline />
  return (
    <button type="button" className="vposter" onClick={() => setOn(true)} aria-label={label}>
      {poster && <img src={toHref('/' + poster)} alt="" loading="lazy" />}
      <span className="play" />
    </button>
  )
}

export function ServiceCards({ headingLevel = 'h3' }) {
  const H = headingLevel
  return (
    <div className="svc">
      {services.map(s => (
        <Link className="box" key={s.slug} to={'/services/' + s.slug}>
          <H>{s.name}</H>
          <p>{s.short}</p>
          <span className="tag">{s.tags.slice(0, 3).join(' · ')}</span>
          <span className="more">read more →</span>
        </Link>
      ))}
    </div>
  )
}

export function HowWeWork() {
  const [a, b, c] = principles
  return (
    <section className="band" id="how" aria-labelledby="how-h">
      <div className="chat">
        <h2 id="how-h">so… how do you work?</h2>
        <div className="msg them"><small>you</small>ok, but why aura?</div>
        <div className="msg us"><small>aura</small><b>{a.name}.</b> {a.body}</div>
        <div className="msg them"><small>you</small>and you actually get my brand?</div>
        <div className="msg us"><small>aura</small><b>{b.name}.</b> {b.body}</div>
        <div className="msg them"><small>you</small>what about deadlines?</div>
        <div className="msg us"><small>aura</small><b>{c.name}.</b> {c.body}</div>
        <div className="typing" aria-label="you are typing"><i /><i /><i /></div>
      </div>
    </section>
  )
}

export function ProjectGrid({ headingLevel = 'h3', showVideo = false }) {
  const H = headingLevel
  return (
    <div className="bento">
      {projects.map((p, i) => (
        <article className={'case w ' + (i % 2 ? 'c-gold' : 'c-wine')} key={p.slug}>
          <span className="sticker" style={{ background: 'var(--gold)', color: 'var(--ink)' }}>real events</span>
          {showVideo && (
            <div className="cvid">
              {p.video
                ? <ClickVideo {...p.video} label={'Play the ' + p.client + ' video'} />
                : <div className="vposter empty"><span className="play" /><small>video coming soon</small></div>}
            </div>
          )}
          <span className="what">{p.what}</span>
          <H>{p.name}</H>
          <p>{p.body}</p>
        </article>
      ))}
      <Link className="case c-line next" to="/contact">
        <span className="what">next up</span>
        <H>your brand?</H>
        <p>We take on a limited number of brands so each one gets proper attention. Tell us about yours.</p>
        <span className="more">talk to us →</span>
      </Link>
    </div>
  )
}

export function Team() {
  return (
    <div className="team">
      <div className="box"><span className="av">B</span><div><b>business</b><span>Plans, pricing and where your account is going.</span></div></div>
      <div className="box"><span className="av">S</span><div><b>sales</b><span>Your first call, and your main contact after it.</span></div></div>
      <div className="box"><span className="av">C</span><div><b>creative</b><span>Ideas, scripts, shoots and the look of your page.</span></div></div>
    </div>
  )
}

export function MissionVision() {
  return (
    <div className="mv">
      <div className="box"><h3>our mission</h3><p>{about.mission}</p></div>
      <div className="box"><h3>our vision</h3><p>{about.vision}</p></div>
    </div>
  )
}

export function Contact({ Heading = 'h2', title = 'slide into our dms.' }) {
  const [msg, setMsg] = useState(null)
  const onSubmit = e => {
    e.preventDefault()
    const f = e.currentTarget.elements
    const name = f.name.value.trim(), brand = f.brand.value.trim()
    if (!name || !brand) return setMsg({ err: true, text: 'add your name and your brand so we know who to hit up.' })
    const text = [
      `Hi Aura, I'm ${name} from ${brand}.`,
      `I need: ${f.service.value}.`,
      f.phone.value.trim() && `My number: ${f.phone.value.trim()}`,
      f.message.value.trim(),
    ].filter(Boolean).join('\n')
    const wa = `https://wa.me/${contact.phoneIntl}?text=${encodeURIComponent(text)}`
    const mail = `mailto:${contact.email}?subject=${encodeURIComponent('New brand: ' + brand)}&body=${encodeURIComponent(text)}`
    setMsg({ text: `thanks ${name}! pick how to send it:`, wa, mail })
    window.open(wa, '_blank', 'noopener')
  }
  return (
    <section className="band contact" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <Heading id="contact-h"><Words text={title} /></Heading>
        <div className="cgrid">
          <div>
            <p className="lead">Tell us about your brand and we'll get back to you.</p>
            <span className="who">email</span><a className="big" href={'mailto:' + contact.email}>{contact.email}</a>
            <span className="who">call or whatsapp {contact.whatsappName.toLowerCase()}</span>
            <a className="big" href={'https://wa.me/' + contact.phoneIntl}>{contact.phoneDisplay}</a>
            <span className="who">where</span><span className="big">{contact.location}</span>
            <span className="hand">{contact.reply}</span>
          </div>
          <form onSubmit={onSubmit} noValidate>
            <div className="two">
              <label>your name<input name="name" autoComplete="name" required /></label>
              <label>your brand<input name="brand" autoComplete="organization" required /></label>
            </div>
            <div className="two">
              <label>phone or whatsapp<input name="phone" type="tel" autoComplete="tel" /></label>
              <label>what do you need?
                <select name="service" defaultValue="not sure yet">
                  <option>not sure yet</option>
                  <option>everything</option>
                  {services.map(s => <option key={s.slug}>{s.name}</option>)}
                  <option>event videography</option>
                </select>
              </label>
            </div>
            <label>tell us about your brand<textarea name="message" /></label>
            <button className="btn" type="submit">send it</button>
            {msg && (
              <p className="ok" role="status">
                {msg.text}
                {msg.wa && <> <a href={msg.wa} target="_blank" rel="noopener">whatsapp</a> or <a href={msg.mail}>email</a>.</>}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
