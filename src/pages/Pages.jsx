import { Link } from '../router.jsx'
import { Words } from '../components/Words.jsx'
import { about, principles, projects, services } from '../content.js'
import { Contact, HowWeWork, MissionVision, ProjectGrid, Reels, ServiceCards, Team, Ticker } from '../components/Sections.jsx'

export function Home() {
  return (
    <>
      <header className="band hero">
        <div className="wrap">
          <h1>
            <span className="kicker">social media management and content creation agency in egypt</span>
            <Words text="your brand, but make it" /> <span className="mark"><Words text="human." start={5} /></span>
          </h1>
          <div className="heroin">
            <div className="intro">
              <p className="sub">Your brand gets our <span className="wiggle">full attention</span>, on time, every time.</p>
              <p>We're <b>Aura</b>, a digital marketing agency in Egypt. We plan your page, film and edit your content, and reply to your followers in your brand's voice.</p>
              <div className="btns"><Link className="btn" to="/contact">talk to us</Link><Link className="btn alt" to="/projects">see the work</Link></div>
              <span className="scribble hand">every client is our first client.</span>
            </div>
            <div className="notes box" role="img" aria-label="A notes-app shoot list for a sample shoot day, three of five shots done">
              <span className="sticker s1">reels &gt; posts</span>
              <span className="sticker s3">real faces only</span>
              <span className="sticker s2">made in egypt</span>
              <div className="bar"><span>Notes</span><span>Thu 9:41</span></div>
              <h3>shoot day: café</h3>
              <p className="nsub">reels + photos for the whole month</p>
              <ul>
                <li className="done"><i className="chk" /><b>9:00</b><span>owner intro, why he opened it</span></li>
                <li className="done"><i className="chk" /><b>10:30</b><span>barista, latte pour close-ups</span></li>
                <li className="done"><i className="chk" /><b>12:00</b><span>regulars: "why i come here"</span></li>
                <li><i className="chk" /><b>14:00</b><span>study corner, slow pan + timer</span></li>
                <li><i className="chk" /><b>16:00</b><span>group offer: 3 friends, 1 table</span></li>
              </ul>
            </div>
          </div>
        </div>
      </header>

      <Ticker />
      <Reels />

      <section className="band" aria-labelledby="svc-h">
        <div className="wrap">
          <div className="head">
            <h2 id="svc-h">everything your page needs.</h2>
            <p>Social media management, content creation and community management, from one small team that knows your brand.</p>
          </div>
          <ServiceCards />
        </div>
      </section>

      <section className="band dark" aria-labelledby="work-h">
        <div className="wrap">
          <div className="head">
            <h2 id="work-h">stuff we've worked on.</h2>
            <p>Real events, real people, edited into videos worth watching.</p>
          </div>
          <ProjectGrid />
        </div>
      </section>

      <HowWeWork />

      <section className="band" style={{ paddingTop: 0 }} aria-labelledby="about-h">
        <div className="wrap about">
          <div>
            <h2 id="about-h">about us.</h2>
            {about.intro.map((t, i) => <p key={i}>{t}</p>)}
            <div className="btns"><Link className="btn alt" to="/about">more about aura</Link></div>
          </div>
          <Team />
        </div>
      </section>

      <Contact />
    </>
  )
}

function PageHead({ crumbs, title, children }) {
  return (
    <header className="band phero">
      <div className="wrap">
        {crumbs && (
          <ol className="crumbs" aria-label="Breadcrumb">
            <li><Link to="/">home</Link></li>
            {crumbs.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
          </ol>
        )}
        <h1><Words text={title} /></h1>
        {children && <div className="plead">{children}</div>}
      </div>
    </header>
  )
}

export function About() {
  return (
    <>
      <PageHead title="about aura.">
        <p>A digital marketing agency in Egypt for social media management, content creation and community management.</p>
      </PageHead>
      <section className="band" style={{ paddingTop: 0 }} aria-labelledby="story-h">
        <div className="wrap about">
          <div>
            <h2 id="story-h">a page that looks like you, every day.</h2>
            {about.intro.map((t, i) => <p key={i}>{t}</p>)}
          </div>
          <Team />
        </div>
      </section>
      <section className="band dark" aria-labelledby="mv-h">
        <div className="wrap">
          <div className="head"><h2 id="mv-h">mission and vision.</h2></div>
          <MissionVision />
        </div>
      </section>
      <section className="band" aria-labelledby="pr-h">
        <div className="wrap">
          <div className="head"><h2 id="pr-h">how we work.</h2></div>
          <div className="svc">
            {principles.map(p => <div className="box" key={p.name}><h3>{p.name}</h3><p>{p.body}</p></div>)}
          </div>
        </div>
      </section>
      <Contact title="let's work together." />
    </>
  )
}

export function Services() {
  return (
    <>
      <PageHead title="our services.">
        <p>Social media management, content creation and community management for brands in Egypt. Grab one service or all three.</p>
      </PageHead>
      <section className="band" style={{ paddingTop: 0 }} aria-label="Services">
        <div className="wrap"><ServiceCards headingLevel="h2" /></div>
      </section>
      <HowWeWork />
      <Contact title="tell us what you need." />
    </>
  )
}

export function Service({ slug }) {
  const s = services.find(x => x.slug === slug)
  const others = services.filter(x => x.slug !== slug)
  return (
    <>
      <PageHead crumbs={[['/services', 'services'], ['/services/' + s.slug, s.name]]} title={s.name + (s.slug === 'content-creation' ? ' agency in egypt' : ' in egypt')}>
        {s.body.map((t, i) => <p key={i}>{t}</p>)}
        <div className="btns"><Link className="btn" to="/contact">talk to us</Link></div>
      </PageHead>
      <section className="band" style={{ paddingTop: 0 }} aria-labelledby="inc-h">
        <div className="wrap">
          <div className="head"><h2 id="inc-h">what's included.</h2></div>
          <ul className="pills">{s.tags.map(t => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>
      <section className="band dark" aria-labelledby="also-h">
        <div className="wrap">
          <div className="head"><h2 id="also-h">pairs well with.</h2></div>
          <div className="svc two-up">
            {others.map(o => (
              <Link className="box" key={o.slug} to={'/services/' + o.slug}>
                <h3>{o.name}</h3><p>{o.short}</p><span className="more">read more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Contact title="let's talk." />
    </>
  )
}

export function Projects() {
  return (
    <>
      <PageHead title="our projects.">
        <p>Event videography, video editing and content for brands in Egypt.</p>
      </PageHead>
      <section className="band dark" aria-label="Projects">
        <div className="wrap">
          <ProjectGrid headingLevel="h2" showVideo />
          {projects.length < 3 && <p className="note">More case studies with photos and results are on the way.</p>}
        </div>
      </section>
      <Contact title="want to be next?" />
    </>
  )
}

export function ContactPage() {
  return <Contact Heading="h1" title="contact us." />
}

export function NotFound() {
  return (
    <PageHead title="page not found.">
      <p>This page doesn't exist, but your brand's next page could.</p>
      <div className="btns"><Link className="btn" to="/">go home</Link><Link className="btn alt" to="/contact">talk to us</Link></div>
    </PageHead>
  )
}
