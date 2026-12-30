import './ui.css'

export default function SkillTags({ skills = [] }) {
  return <div className="ui-tags">{skills.map((s) => <span key={s} className="ui-badge">{s}</span>)}</div>
}
