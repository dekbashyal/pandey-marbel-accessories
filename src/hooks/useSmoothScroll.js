import { useEffect } from 'react'
import Lenis from 'lenis'

const HEADER_HEIGHT = 72 // keep in sync with --header-h in index.css

export function useSmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      anchors: { offset: -HEADER_HEIGHT },
    })

    return () => lenis.destroy()
  }, [])
}