import { useState } from 'react'
import { Link } from 'react-router-dom'
import TarigGallery from './TarigGallery'
import './TarigPortfolioCard.css'

const PROFILE = new URL('./assets/tarig-profile.jpg', import.meta.url).href
// The client is returned to the client area with Tarig selected and the booking
// request action highlighted. The client area can use these query parameters.
const HIRE_URL = '/login?mode=up&role=client&next=%2Fclient%2Fhome%3Ffreelancer%3Dtarig-abdullah%26booking%3D1'

export default function TarigPortfolioCard() {
  const [galleryOpen, setGalleryOpen] = useState(false)
  return (
    <>
      <article className="studio tarig-portfolio-card">
        <div className="tarig-portfolio-photo-wrap">
          <img className="tarig-portfolio-photo" src={PROFILE} alt="Tarig Abdullah" />
          <span className="tarig-photo-caption">THE PERSON BEHIND THE LENS</span>
        </div>
        <div className="tarig-portfolio-copy">
          <span className="tarig-portfolio-kicker">FEATURED CREATIVE · PHOTOGRAPHY & FILM</span>
          <h2>TARIG <em>ABDULLAH</em></h2>
          <h3>Photographer &amp; Video Editor</h3>
          <p className="tarig-portfolio-intro">Every moment has a story worth remembering. Tarig captures meaningful moments and shapes them into lasting visual experiences through photography and video editing. From special occasions to creative assignments, his focus is on bringing each story to life through the lens.</p>
          <div className="tarig-portfolio-meta"><span>01 YEAR EXPERIENCE</span><span>AVAILABLE FOR DIFFERENT ASSIGNMENTS</span></div>
          <div className="tarig-portfolio-actions">
            <button type="button" className="tarig-explore-btn" onClick={() => setGalleryOpen(true)}>EXPLORE PORTFOLIO <span aria-hidden="true">↗</span></button>
            <Link className="tarig-hire-btn" to={HIRE_URL}>HIRE TARIG <span aria-hidden="true">→</span></Link>
          </div>
          <p className="tarig-portfolio-note">Explore the gallery freely, then connect through GigBridge when you're ready to book.</p>
        </div>
      </article>
      {galleryOpen && <TarigGallery onClose={() => setGalleryOpen(false)} />}
    </>
  )
}
