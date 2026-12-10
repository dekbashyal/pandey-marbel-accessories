import SectionHeading from './SectionHeading'
import { offerings } from '../data/content'
import './Offer.css'

function Offer() {
  return (
    <section id="offer" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="What we offer"
          title="Everything to furnish your home"
          subtitle="Visit the store to see the full range and choose in person."
        />
        <div className="offer__grid">
          {offerings.map((item) => (
            <article key={item.title} className="offer__card">
              {item.image ? (
                <img src={item.image} alt={item.title} loading="lazy" className="offer__img" />
              ) : (
                <div className="offer__fallback" aria-hidden="true">{item.icon}</div>
              )}
              <div className="offer__overlay" />
              <div className="offer__body">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Offer