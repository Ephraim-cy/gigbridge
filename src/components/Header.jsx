import { Link } from 'react-router-dom'
export default function Header({ role }) {
  const name = role === 'client' ? 'Ephrem' : 'Sara Mekonnen'
  return (
    <header className="header">
      <Link className="logo" to={role === 'client' ? '/client/home' : '/freelancer/projects'}>Gig<span>Bridge</span></Link>
      <p className="tagline">Ethiopian creative marketplace</p>
      <div className="user"><span className="avatar">{name[0]}</span><div><b>{name}</b><small>{role === 'client' ? 'Client' : 'Freelancer'} account</small></div></div>
    </header>
  )
}
