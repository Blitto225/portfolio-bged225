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
        <ChatWidget />
      )}
      {showBackToTop && (
        <button
          className="back-to-top"
          type="button"
          onClick={scrollToTop}
          aria-label="Retour en haut"
        >
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="m5 9 5-5 5 5M10 4v12" />
          </svg>
        </button>
      )}
    </>
  )
}
