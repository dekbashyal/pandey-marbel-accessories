import heroImg from '../assets/images/hero-curtains.webp'
import { site } from '../data/content'
import './Hero.css'

function Hero() {
  return (
    <section
      id="home"
      className="hero"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="hero__overlay" />
      <div className="container">
        <div className="hero__text">
          <p className="hero__eyebrow">{site.location}</p>
          <h1>{site.name}</h1>
          <p className="hero__tagline">{site.tagline}</p>
          <div className="hero__actions">
            <a href="#location" className="btn btn--primary">
              Visit our store
            </a>
            <a href="#gallery" className="btn btn--ghost">
              See the gallery
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero