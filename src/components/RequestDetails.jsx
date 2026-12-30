import StatusBadge from './StatusBadge'
import './ui.css'

export default function RequestDetails({ request: r }) {
  return (
    <div className="ui-card ui-stack">
      <h2>{r.title}</h2>
      <StatusBadge status={r.status} />
      <p>{r.details}</p>
      <p><b>Budget:</b> ETB {Number(r.budget).toLocaleString()}</p>
      <p><b>Deadline:</b> {r.deadline || 'Not set'}</p>
    </div>
  )
}
