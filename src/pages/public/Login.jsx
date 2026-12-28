import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import './Login.css'

export default function Login() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [role, setRole] = useState(params.get('role') === 'freelancer' ? 'freelancer' : 'client')
  const [creating, setCreating] = useState(params.get('mode') === 'up')
  const [errors, setErrors] = useState({})

  function submit(e) {
    e.preventDefault()
    const { email, password } = Object.fromEntries(new FormData(e.target))
    const next = {}
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter a valid email address.'
    if (password.length < 6) next.password = 'Use at least 6 characters.'
    setErrors(next)
    if (Object.keys(next).length) return
    localStorage.setItem('gigbridge_role', role) // the password is never stored
    const requestedNext = params.get('next')
    const safeNext = requestedNext && requestedNext.startsWith('/') && !requestedNext.startsWith('//') ? requestedNext : ''
    navigate(safeNext || (role === 'client' ? '/client/home' : '/freelancer/projects'))
  }

  const field = (id, label, type, placeholder) => (
    <label className="login-field">{label}
      <input name={id} type={type} placeholder={placeholder} aria-invalid={!!errors[id]} />
      {errors[id] && <span role="alert">{errors[id]}</span>}
    </label>
  )

  return (
    <>
      <header className="header">
        <Link className="logo" to="/">Gig<span>Bridge</span></Link>
        <p className="tagline">Ethiopian creative marketplace</p>
      </header>
      <main className="login">
        <h1>{creating ? 'Create an account' : 'Sign in'}</h1>
        <p className="login-sub">{creating ? 'Join GigBridge' : 'Welcome back — access your GigBridge account'}</p>
        <div className="login-grid">
          <form className="login-card" onSubmit={submit} noValidate>
            <h2>Welcome to GigBridge</h2>
            <p className="login-sub">Demo access only. No real account is checked or created.</p>
            <fieldset>
              <legend>Continue as</legend>
              {['client', 'freelancer'].map((r) => (
                <label key={r}><input type="radio" name="role" checked={role === r} onChange={() => setRole(r)} /> {r === 'client' ? 'Client' : 'Freelancer'}</label>
              ))}
            </fieldset>
            {field('email', 'Email address', 'email', 'you@example.com')}
            {field('password', 'Password', 'password', 'Enter your password')}
            <button className="login-main">{creating ? 'Create account' : 'Sign in'}</button>
            <p className="login-or">OR</p>
            <button type="button" className="login-alt" onClick={() => setCreating(!creating)}>{creating ? 'I already have an account' : 'Create an account'}</button>
          </form>
          <section className="login-promo">
            <h2>Your next great<br /><span>collaboration starts here.</span></h2>
            <p>A trusted space for clients and creative talent.</p>
          </section>
        </div>
      </main>
    </>
  )
}
