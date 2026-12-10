import SectionHeading from './SectionHeading'
import SocialIcon from './SocialIcon'
import { contact } from '../data/content'
import './Contact.css'

function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Get in touch"
          subtitle="Call or message us to ask about availability or visit the store."
        />

        <div className="contact__card">
          <div className="contact__actions">
            <a href={`tel:${contact.phone}`} className="btn btn--primary">
              Call {contact.phone}
            </a>
            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn--whatsapp"
            >
              WhatsApp
            </a>
            <a href={`mailto:${contact.email}`} className="btn btn--outline">
              Email us
            </a>
          </div>

          <div className="contact__divider">
            <span>Follow us</span>
          </div>

          <ul className="contact__social">
            {contact.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => s.href === '#' && e.preventDefault()}
                >
                  <SocialIcon name={s.icon} />
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Contact