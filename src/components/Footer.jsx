import { site, navLinks, contact, map } from '../data/content'
import './Footer.css'



function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a href="#home" className="footer__logo">{site.name}</a>
          <p>{site.tagline}</p>
        </div>

        <div>
          <h3>Quick links</h3>
          <ul className="footer__list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Contact</h3>
          <ul className="footer__list">
            <li><a href={`tel:${contact.phone}`}>{contact.phone}</a></li>
            <li><a href={`tel:${contact.mobile}`}>{contact.mobile}</a></li>
            <li>{map.address}</li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <a href="#home" className="footer__top" aria-label="Back to top">↑</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer