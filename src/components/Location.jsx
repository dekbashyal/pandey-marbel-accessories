import SectionHeading from './SectionHeading'
import { map } from '../data/content'
import './Location.css'

function Location() {
  return (
    <section id="location" className="section">
      <div className="container">
        <SectionHeading eyebrow="Find us" title="Visit our store" />
        <div className="location__grid">
          <div className="location__info">
            <h3>Address</h3>
            <p>{map.address}</p>
            <h3>Opening hours</h3>
            <ul>
              {map.hours.map((h) => (
                <li key={h.days}>
                  <span>{h.days}</span>
                  <span>{h.time}</span>
                </li>
              ))}
            </ul>
            <a href={map.directionsUrl} target="_blank" rel="noreferrer" className="btn btn--primary">
              Get directions
            </a>
          </div>
          <iframe
            title="Zoom The Furnishing Center on Google Maps"
            src={map.embedUrl}
            className="location__map"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </section>
  )
}

export default Location