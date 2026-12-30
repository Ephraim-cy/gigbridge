import { Link } from 'react-router-dom'
import Avatar from './Avatar'
import SkillTags from './SkillTags'
import './ui.css'

export default function FreelancerCard({ freelancer: f }) {
  const price = !f.startingPrice ? 'Price on request' : `ETB ${f.startingPrice.toLocaleString()}${f.priceUnit === 'hour' ? ' / hour' : '+'}`
  return (
    <div className="ui-card ui-stack">
      <Avatar name={f.name} image={f.avatar} />
      <b>{f.name}</b><span className="ui-muted">{f.title}</span>
      <SkillTags skills={f.skills} />
      <b>{price}</b>
      <Link className="ui-btn secondary" to={`/client/freelancer/${f.id}`}>View profile</Link>
    </div>
  )
}
