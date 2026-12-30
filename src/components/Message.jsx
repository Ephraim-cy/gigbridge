import './ui.css'

export default function Message({ type = 'success', text }) {
  return <p className={`ui-message ${type}`} role={type === 'error' ? 'alert' : 'status'}>{text}</p>
}
