import './ui.css'

export default function Avatar({ name = '', image }) {
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map((word) => word[0]).join('')
  return image ? <img className="ui-avatar" src={image} alt={name} /> : <span className="ui-avatar" aria-hidden="true">{initials}</span>
}
