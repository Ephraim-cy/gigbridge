import { useState } from 'react'
import { Link } from 'react-router-dom'
import TarigGallery from '../portfolio/TarigGallery'
import './CreativeCard.css'

export default function CreativeCard({ person }) {
  const [galleryOpen, setGalleryOpen] = useState(false)
  const { first, last, category, role, intro, details, photo, caption, gallery, hire } = person
  return (
    <>
      <article className="creative-card">
        <div className="cc-photo">
          {photo ? <img src={photo} alt={`${first} ${last}`} /> : <span className="cc-initials" aria-hidden="true">{first[0]}{last[0]}</span>}
          {caption && <span className="cc-caption">{caption}</span>}
        </div>
        <div className="cc-copy">
          <span className="cc-category">{category}</span>
          <h2>{first} <em>{last}</em></h2>
          <h3>{role}</h3>
          <p className="cc-intro">{intro}</p>
          <ul>{details.map(d => <li key={d}>{d}</li>)}</ul>
          <div className="cc-actions">
            {gallery && <button type="button" className="cc-primary" onClick={() => setGalleryOpen(true)}>Explore portfolio</button>}
            <Link className={gallery ? 'cc-secondary' : 'cc-primary'} to={hire}>Hire {first}</Link>
          </div>
        </div>
      </article>
      {galleryOpen && <TarigGallery onClose={() => setGalleryOpen(false)} />}
    </>
  )
}
