import './ui.css'

export default function FilterTabs({ options, value, onChange }) {
  return <div className="ui-tags">{options.map((o) => <button key={o} type="button" className="ui-tab" aria-pressed={o === value} onClick={() => onChange(o)}>{o}</button>)}</div>
}
