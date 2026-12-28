import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Studios, Work, Featured, JOIN } from './landing/Sections'
import './Landing.css'

const WORDS = ['Graphic design', 'Photography', 'Video editing', 'Web design', 'Social media', 'Copywriting', 'Illustration', 'Branding']
const STATS = [['05', 'Interactive 3D studios'], ['06', 'Creative disciplines'], ['02', 'Ways to get started'], ['01', 'Creative marketplace']]
const STEPS = [['Browse and compare', 'Filter by skill and price, then open a profile and turn their work around.'], ['Send a booking request', 'Describe the project and budget. The freelancer accepts or declines.'], ['Track it in My Requests', 'See every request’s status, from pending to completed, in one place.']]
const QUOTES = [['Explore creative work from every angle before you decide who to work with.', 'For clients', 'Discover and compare creative work'], ['Give your portfolio a richer presentation and make your skills easier to discover.', 'For freelancers', 'Showcase your skills and projects'], ['Keep project requests and communication organized from the first conversation.', 'For every project', 'A clearer path from brief to delivery']]
const NAV = [['work', 'Work'], ['freelancers', 'Freelancers'], ['how', 'How it works'], ['voices', 'Reviews']]

export default function Landing() {
  const [open, setOpen] = useState(false)
  return (
    <div className="landing">
      <header className="top"><div className="wrap">
        <a className="logo" href="#top">Gig<b>Bridge</b></a>
        <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>Menu</button>
        <nav id="nav" aria-label="Main" className={open ? 'open' : ''} onClick={() => setOpen(false)}>{NAV.map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}</nav>
        <div className="cta-row"><Link className="btn o" to="/login">Sign in</Link><Link className="btn y" to={JOIN}>Sign up free</Link></div>
      </div></header>
      <main id="top">
        <section className="hero"><div className="wrap">
          <div className="htext">
            <h1>Hire Ethiopia’s creatives.<span>See their work come alive.</span></h1>
            <p className="lead">Explore selected creative disciplines through interactive 3D showcases. Rotate the work, move closer and reveal how each concept is built.</p>
            <div className="btns"><Link className="btn y" to={JOIN + '&role=client'}>Hire a freelancer</Link><Link className="btn o" to={JOIN + '&role=freelancer'}>Get hired</Link></div>
            <p className="trust">A marketplace for clients and independent creatives across Ethiopia.</p>
          </div>
          <Studios />
        </div></section>
        <p className="demo-note"><strong>Concept preview:</strong> portfolio scenes, profiles, prices and sample content are illustrative placeholders. Live marketplace data will appear after backend integration.</p>
        <div className="mq" aria-hidden="true"><div>{[...WORDS, ...WORDS, ...WORDS, ...WORDS].map((w, i) => <span key={i}>{w}</span>)}</div></div>
        <section className="s stats"><div className="wrap">{STATS.map(([n, label]) => <div key={label}><b>{n}</b><span>{label}</span></div>)}</div></section>
        <section className="s alt" id="work"><div className="wrap">
          <div className="head"><div><h2>A closer look at creative possibilities</h2><p>Explore sample portfolio directions. Tilt a card to look closer; real work will be added by verified members.</p></div><Link className="btn s" to={JOIN}>See more work</Link></div>
          <Work />
        </div></section>
        <section className="s" id="freelancers"><div className="wrap">
          <div className="head"><div><h2>Meet the talent behind the work</h2><p>Example profiles show how skills, location and starting prices will appear.</p></div></div>
          <Featured />
        </div></section>
        <section className="s alt" id="how"><div className="wrap">
          <div className="head"><div><h2>Hire in three steps</h2></div></div>
          <div className="steps">{STEPS.map(([title, text]) => <div className="step" key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
        </div></section>
        <section className="s" id="voices"><div className="wrap">
          <div className="head"><div><h2>Designed for better creative connections</h2></div></div>
          <div className="grid3" style={{ perspective: 'none' }}>{QUOTES.map(([q, who, sub]) => <div className="quote" key={who}><p>“{q}”</p><div className="nm">{who}</div><div className="sm">{sub}</div></div>)}</div>
        </div></section>
        <section className="s alt"><div className="wrap two">
          <div className="cta l"><h2>Need creative work done?</h2><p>Create a client account and send your first booking request in minutes.</p><Link className="btn p" to={JOIN + '&role=client'}>Sign up as a client</Link></div>
          <div className="cta"><h2>Ready to get hired?</h2><p>Build your profile, show your portfolio in 3D and receive requests from clients.</p><Link className="btn y" to={JOIN + '&role=freelancer'}>Sign up as a freelancer</Link></div>
        </div></section>
      </main>
      <footer><div className="wrap">
        <div><a className="logo" href="#top">Gig<b>Bridge</b></a><p><small>Ethiopian creative marketplace</small></p></div>
        <div className="links">{NAV.slice(0, 3).map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}</div>
        <small>© 2026 GigBridge</small>
      </div></footer>
    </div>
  )
}
