import { Link } from 'react-router-dom'
import Avatar from './Avatar'
import StatusBadge from './StatusBadge'
import './ui.css'

export default function RequestCard({ request: r, link }) {
  const name = link.startsWith('/client') ? r.freelancerName : r.clientName
  return (
    <div className="ui-card ui-row">
      <Avatar name={name} />
      <div className="ui-grow"><b>{name}</b><div className="ui-muted">{r.title}</div></div>
      <StatusBadge status={r.status} />
      <b>ETB {Number(r.budget).toLocaleString()}</b>
      <Link to={link}>View details →</Link>
    </div>
  )
}
