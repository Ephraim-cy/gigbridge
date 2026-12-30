import './ui.css'

// items: [{ title, image }]. An item without an image shows its title.
export default function PortfolioGrid({ items = [] }) {
  return <div className="ui-portfolio">{items.map((i) => i.image ? <img key={i.title} src={i.image} alt={i.title} /> : <div key={i.title}>{i.title}</div>)}</div>
}
