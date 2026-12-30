import './ui.css'

export default function StatusBadge({ status }) {
  return <span className={`ui-badge ${status.toLowerCase()}`}>{status}</span>
}
