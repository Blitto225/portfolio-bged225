import { useEffect, useState } from 'react'
import ChatWidget from './ChatWidget'
import './FloatingControls.css'

const BACK_TO_TOP_SCROLL_THRESHOLD = 600

export default function FloatingControls() {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const updateVisibility = () => {
      setShowBackToTop(window.scrollY > BACK_TO_TOP_SCROLL_THRESHOLD)
    }

    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  function scrollToTop() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <>
      {import.meta.env.VITE_ENABLE_CHAT === 'true' && (
        <ChatWidget hasBackToTop={showBackToTop} />
      )}
      {showBackToTop && (
        <button className="back-to-top" type="button" onClick={scrollToTop}>
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m4 12 6-6 6 6M10 6v10" />
          </svg>
          <span>Retour en haut</span>
        </button>
      )}
    </>
  )
}
