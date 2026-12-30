import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { login, register } from '../../services/authService'
import './Login.css'

const CATEGORIES = ['Graphic design', 'Photography', 'Video editing', 'Web development', 'Social media', 'Copywriting', 'Illustration', 'Branding', 'Other']
const SKILLS = ['Logo design', 'Branding', 'UI design', 'Illustration', 'Figma', 'HTML & CSS', 'Event photography', 'Portrait photography', 'Video editing', 'Animation', 'Content writing', 'Amharic copy', 'Social campaigns', 'Translation']
const EXPERIENCE = ['Under 1 year', '1–3 years', '3–5 years', '5+ years']

function RolePicker({ form, role, onChange }) {
  return (
    <fieldset className="auth-roles">
      <legend>Continue as</legend>
      {['client', 'freelancer'].map((r) => (
        <label key={r}><input type="radio" name="role" value={r} id={`${form}-${r}`} checked={role === r} onChange={() => onChange(r)} /> {r === 'client' ? 'Client' : 'Freelancer'}</label>
      ))}
    </fieldset>
  )
}

const Field = ({ label, ...props }) => <label className="auth-field">{label}<input required {...props} /></label>

const Select = ({ label, name, placeholder, options }) => (
  <label className="auth-field">{label}
    <select name={name} required defaultValue="">
      <option value="" disabled>{placeholder}</option>
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  </label>
)

// Click or type to see suggestions; each chosen skill becomes a removable tag
function SkillPicker() {
  const [chosen, setChosen] = useState([])
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const input = useRef(null)
  const matches = SKILLS.filter((s) => !chosen.includes(s) && s.toLowerCase().includes(query.trim().toLowerCase()))

  const add = (skill) => { setChosen([...chosen, skill]); setQuery(''); input.current.focus() }
  const remove = (skill) => setChosen(chosen.filter((s) => s !== skill))

  function keyDown(e) {
    if (e.key === 'Enter') { e.preventDefault(); if (open && matches.length) add(matches[0]) }
    else if (e.key === 'Escape') setOpen(false)
    else if (e.key === 'Backspace' && !query && chosen.length) remove(chosen[chosen.length - 1])
    else setOpen(true)
  }

  return (
    <div className="auth-skills" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
      <label htmlFor="skill-search">Skills</label>
      <div className="auth-chips" onClick={() => { input.current.focus(); setOpen(true) }}>
        {chosen.map((s) => (
          <span key={s}>{s}<input type="hidden" name="skills" value={s} />
            <button type="button" aria-label={`Remove ${s}`} onClick={(e) => { e.stopPropagation(); remove(s) }}>×</button>
          </span>
        ))}
        <input id="skill-search" ref={input} value={query} autoComplete="off" placeholder={chosen.length ? 'Add more' : 'Search and select your skills'}
          onFocus={() => setOpen(true)} onChange={(e) => { setQuery(e.target.value); setOpen(true) }} onKeyDown={keyDown} />
      </div>
      {open && (
        <ul className="auth-options">
          {matches.map((s) => <li key={s}><button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => add(s)}>{s}</button></li>)}
          {!matches.length && <li className="auth-muted">No matching skill</li>}
        </ul>
      )}
    </div>
  )
}

export default function Login() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const startRole = params.get('role') === 'freelancer' ? 'freelancer' : 'client'
  const [signup, setSignup] = useState(params.get('mode') === 'up')
  const [loginRole, setLoginRole] = useState(startRole)
  const [signupRole, setSignupRole] = useState(startRole)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const stage = useRef(null), card = useRef(null)
  const freelancer = signupRole === 'freelancer'

  // Narrow screens: tells the green panel how far to travel
  useEffect(() => {
    const el = stage.current, box = card.current
    const observer = new ResizeObserver(() => el.style.setProperty('--ratio', box.offsetHeight / 260))
    observer.observe(box)
    return () => observer.disconnect()
  }, [])

  const swap = () => { setError(''); setSignup(!signup) }

  async function submit(e) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const data = Object.fromEntries(form)
    const creating = signup
    if (creating && data.role === 'freelancer') {
      data.skills = form.getAll('skills')
      if (!data.skills.length) return setError('Choose at least one skill.')
      data.rate = Number(data.rate)
    }
    setError('')
    setBusy(true)
    try {
      await (creating ? register(data) : login(data))
      const next = params.get('next')
      navigate(next?.startsWith(`/${data.role}/`) ? next : data.role === 'client' ? '/client/home' : '/freelancer/projects')
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
      setBusy(false)
    }
  }

  const message = error && <p className="auth-error" role="alert">{error}</p>

  return (
    <>
      <header className="header">
        <Link className="logo" to="/">Gig<span>Bridge</span></Link>
        <p className="tagline">Ethiopian creative marketplace</p>
      </header>
      <main className="auth">
        <h1>{signup ? 'Create an account' : 'Sign in'}</h1>
        <p className="auth-muted">{signup ? 'Join GigBridge' : 'Welcome back — access your GigBridge account'}</p>
        <div ref={stage} className={signup ? 'auth-stage signup' : 'auth-stage'}>
          <section className="auth-card" ref={card}>
            <form className="auth-form" onSubmit={submit} inert={signup}>
              <h2>Welcome to GigBridge</h2>
              <p className="auth-muted">Demo only. Accounts are saved in this browser.</p>
              <RolePicker form="login" role={loginRole} onChange={setLoginRole} />
              <Field label="Email address" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
              <Field label="Password" name="password" type="password" placeholder="Enter your password" autoComplete="current-password" />
              {!signup && message}
              <button className="auth-main" disabled={busy}>Sign in</button>
              <button type="button" className="auth-alt" onClick={swap}>Create an account</button>
            </form>

            <form className="auth-form" onSubmit={submit} inert={!signup}>
              <h2>Join GigBridge</h2>
             {/* <p className="auth-muted">Demo only. Accounts are saved in this browser.</p>/*/}
              <RolePicker form="signup" role={signupRole} onChange={setSignupRole} />
              <Field label="Full name" name="name" placeholder="Your name" autoComplete="name" pattern=".*\S.*" />
              <Field label="Email address" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
              <Field label="Phone number" name="phone" type="tel" placeholder="+251 9XX XXX XXX" autoComplete="tel" pattern="\+?[0-9 ]{9,16}" />
              <Field label="Password" name="password" type="password" placeholder="At least 8 characters" autoComplete="new-password" minLength={8} />
              <div className={signup && freelancer ? 'auth-extra open' : 'auth-extra'}>
                <fieldset disabled={!freelancer}>
                  <legend>About your work</legend>
                  <Select label="Service category" name="category" placeholder="Choose a category" options={CATEGORIES} />
                  <Field label="What’s your profession?" name="profession" placeholder="e.g. Graphic designer" />
                  <SkillPicker />
                  <div className="auth-row">
                    <Select label="Experience" name="experience" placeholder="Select" options={EXPERIENCE} />
                    <Field label="Rate per hour (ETB)" name="rate" type="number" min="1" placeholder="500" />
                  </div>
                  <Field label="Portfolio link (optional)" name="portfolio" type="url" placeholder="https://" required={false} />
                  <p className="auth-note">You can add or edit your profile after you create your account.</p>
                </fieldset>
              </div>
              {signup && message}
              <button className="auth-main" disabled={busy}>{busy && signup ? 'Creating…' : 'Create account'}</button>
              <button type="button" className="auth-alt" onClick={swap}>I already have an account</button>
            </form>
          </section>

          <aside className="auth-promo">
            <div className="auth-msg" inert={signup}>
              <h2>Your next great<br /><span>collaboration starts here.</span></h2>
              <p>New to GigBridge? Join clients and creative talent.</p>
              <button type="button" onClick={swap}>Create an account</button>
            </div>
            <div className="auth-msg back" inert={!signup}>
              <h2>Welcome <span>back!</span></h2>
              <p>Already have an account? Sign in and pick up where you left off.</p>
              <button type="button" onClick={swap}>Sign in</button>
            </div>
          </aside>
        </div>
      </main>
    </>
  )
}
