import './ui.css'

export default function SettingsRow({ label, onClick }) {
  return <button type="button" className="ui-setting" onClick={onClick}><b>{label}</b><span>Manage →</span></button>
}
