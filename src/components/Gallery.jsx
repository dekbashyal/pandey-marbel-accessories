import { useState, useEffect, useCallback } from 'react'
import SectionHeading from './SectionHeading'
import { gallery } from '../data/content'
import './Gallery.css'

function Gallery() {
  const [active, setActive] = useState(null)
  const isOpen = active !== null

  const close = () => setActive(null)
  const step = useCallback(
    (dir) => setActive((i) => (i + dir + gallery.length) % gallery.length),
    [],
  )

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, step])

  return (
    <section id="gallery" className="section">
      <div className="container">
        <SectionHeading eyebrow="Gallery" title="A look inside our store" />
        <div className="gallery__grid">
          {gallery.map((img, i) => (
            <button key={img.src} className="gallery__item" onClick={() => setActive(i)}>
              <img src={img.src} alt={img.alt} loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      {isOpen && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={close}>
          <button className="lightbox__close" aria-label="Close" onClick={close}>×</button>
          <button
            className="lightbox__nav lightbox__nav--prev"
            aria-label="Previous"
            onClick={(e) => { e.stopPropagation(); step(-1) }}
          >
            ‹
          </button>
          <img
            src={gallery[active].src}
            alt={gallery[active].alt}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="lightbox__nav lightbox__nav--next"
            aria-label="Next"
            onClick={(e) => { e.stopPropagation(); step(1) }}
          >
            ›
          </button>
        </div>
      )}
    </section>
  )
}

export default Gallery