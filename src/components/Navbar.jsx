import { useState, useEffect } from 'react'
import { site, navLinks, contact } from '../data/content'
import logo from '../assets/images/logo.webp'
import './Navbar.css'

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#home')

  const close = () => setOpen(false)

  // Add a shadow once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the link of the section currently in view
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  // Close the mobile menu with the Escape key
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand" onClick={close}>
          <img src={logo} alt="" className="navbar__logo" />
          {/* {site.shortName} */}
        </a>

        <button
          className={`navbar__toggle ${open ? 'is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="main-nav" className={`navbar__links ${open ? 'is-open' : ''}`}>
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className={`navbar__link ${active === link.href ? 'is-active' : ''}`}
              style={{ '--i': i }}
              onClick={close}
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${contact.phone}`}
            className="btn btn--primary navbar__cta"
            style={{ '--i': navLinks.length }}
            onClick={close}
          >
            Call us
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Navbar