import { Link, NavLink } from 'react-router-dom'
import { logout } from '../services/authService'
const links = {
  client: [['home', 'Overview'], ['browse', 'Find Freelancers'], ['requests', 'My Requests'], ['settings', 'My Profile']],
  freelancer: [['projects', 'My Projects'], ['profile', 'My Profile'], ['notifications', 'Notifications'], ['settings', 'Account Settings']],
}
export default function Sidebar({ role }) {
  return (
    <aside className="sidebar">
      <nav aria-label="Main">{links[role].map(([path, label]) => <NavLink key={path} to={`/${role}/${path}`}>{label}</NavLink>)}</nav>
      <div className="extra"><h2>Workspace</h2><span className="soon">Help &amp; support</span><Link to="/login" onClick={logout}>Log out</Link></div>
    </aside>
  )
}
