import './ui.css'

export default function Button({ text, onClick, variant = 'primary', type = 'button', disabled }) {
  return <button type={type} className={`ui-btn ${variant}`} onClick={onClick} disabled={disabled}>{text}</button>
}
