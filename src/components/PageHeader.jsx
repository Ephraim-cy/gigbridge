import './ui.css'

export default function PageHeader({ title, subtitle }) {
  return <div className="ui-head"><h1>{title}</h1><p>{subtitle}</p></div>
}
