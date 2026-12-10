import SectionHeading from './SectionHeading'
import { about } from '../data/content'
import './About.css'

function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionHeading eyebrow="About us" title="Who we are" />
        <div className="about__grid">
          <img src={about.image} alt={about.imageAlt} loading="lazy" className="about__image" />
          <div>
            {about.paragraphs.map((text) => (
              <p className="about__paragraph" key={text}>{text}</p>
            ))}
            <ul className="about__highlights">
              {about.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About