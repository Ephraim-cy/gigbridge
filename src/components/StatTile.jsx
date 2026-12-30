import './ui.css'

export default function StatTile({ label, value }) {
  return <div className="ui-card ui-stat"><span>{label}</span><b>{value}</b></div>
}
