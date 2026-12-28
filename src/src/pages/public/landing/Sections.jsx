import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { getFreelancers } from '../../../services/freelancerService'
import { cv, land, P } from './painters'
import { mountStage, MODELS } from './studios'
import TarigPortfolioCard from '../portfolio/TarigPortfolioCard'

export const JOIN = '/login?mode=up'
const tilt = {
  onPointerMove(e) {
    const c = e.currentTarget, r = c.getBoundingClientRect()
    c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 12 + 'deg')
    c.style.setProperty('--rx', ((e.clientY - r.top) / r.height - 0.5) * -12 + 'deg')
  },
  onPointerLeave(e) { e.currentTarget.style.setProperty('--ry', '0deg'); e.currentTarget.style.setProperty('--rx', '0deg') },
}

function Studio({ type, index }) {
  if (type === 'photographer') return <TarigPortfolioCard />
  return <StageStudio type={type} index={index} />
}

function StageStudio({ type, index }) {
  const host = useRef(null)
  const m = MODELS[type]
  useEffect(() => {
    const el = host.current
    el.innerHTML = `<div class="tag">${m.tag}</div><div class="ctl"><label>Layers <input type="range" min="0" max="100" value="0" aria-label="Pull apart layers: ${m.tag}"></label><button class="zi" aria-label="Zoom in">+</button><button class="zo" aria-label="Zoom out">−</button></div>`
    const stop = mountStage(type, el, index)
    return () => { stop(); el.innerHTML = '' }
  }, [type, index, m.tag])
  return (
    <article className="studio">
      <div className="st" ref={host} />
      <div className="info"><div><div className="nm">{m.w}</div><div className="sm">{m.by} · {m.cr} · {m.pr}</div></div><Link className="btn p" to={JOIN}>Hire {m.first}</Link></div>
    </article>
  )
}

export function Studios() {
  return (
    <div className="studios" aria-label="Interactive 3D creative studios">
      {['designer', 'photographer', 'video', 'web', 'social'].map((type, i) => <Studio key={type} type={type} index={i} />)}
      <article className="studio cta6"><h3>Your work could be here</h3><p>Add your project and let clients turn it around in 3D before they book you.</p><Link className="btn" to={JOIN}>Get hired</Link></article>
    </div>
  )
}

const WORK = [['logo', 0, 'Coffee brand identity', 'Sara Mekonnen', 'Branding'], ['social', 0, 'Social media package', 'Rahel Tesfaye', 'Social media'], ['land', 0, 'Highland wedding series', 'Dawit Kebede', 'Photography'], ['frame', 0, 'Product launch video', 'Hailu Bekele', 'Video'], ['ui', 0, 'Boutique online shop', 'Mimi Alemu', 'Web design'], ['land', 2, 'Lake Tana travel set', 'Dawit Kebede', 'Photography']]

function Art({ kind, variant, label }) {
  const host = useRef(null)
  useEffect(() => {
    const canvas = cv(480, 320, (x, w, h) => (kind === 'land' ? land(x, w, h, variant) : P[kind](x, w, h)))
    host.current.replaceChildren(canvas)
  }, [kind, variant])
  return <div ref={host} role="img" aria-label={label} />
}

export function Work() {
  return (
    <div className="grid3">
      {WORK.map(([kind, variant, title, by, tag]) => (
        <article className="tilt" key={title} {...tilt}>
          <Art kind={kind} variant={variant} label={title} />
          <div className="in"><div className="nm">{title}</div><div className="sm">{by} · {tag}</div><Link className="btn s" to={JOIN}>Explore concept</Link></div>
          <div className="glare" />
        </article>
      ))}
    </div>
  )
}

export function Featured() {
  const [state, setState] = useState({ list: [], status: 'loading' })
  useEffect(() => {
    getFreelancers()
      .then((list) => setState({ list: list.slice(0, 6), status: 'ready' }))
      .catch(() => setState({ list: [], status: 'error' }))
  }, [])
  if (state.status === 'loading') return <p className="sm">Loading freelancers…</p>
  if (state.status === 'error') return <p className="sm">Freelancers could not be loaded. Please reload the page.</p>
  if (!state.list.length) return <p className="sm">No freelancers yet.</p>
  return (
    <div className="grid3">
      {state.list.map((f) => (
        <article className="tilt fl" key={f.id} {...tilt}>
          <div className="row"><div className="av">{f.name[0]}</div><div><div className="nm">{f.name}</div><div className="sm">{f.title} · {f.location}</div></div></div>
          <div className="tags">{f.tags.map((t) => <span key={t}>{t}</span>)}</div>
          <div className="foot"><span>From <b>{f.startingPrice.toLocaleString()} ETB</b></span><Link className="btn s" to={JOIN}>View profile</Link></div>
          <div className="glare" />
        </article>
      ))}
    </div>
  )
}
