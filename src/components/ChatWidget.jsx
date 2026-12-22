import { useEffect, useRef, useState } from 'react'
import assistantBot from '../assets/bots-Nova.svg'
import './ChatWidget.css'

const API_BASE_URL = import.meta.env.VITE_CHAT_API_URL?.replace(/\/$/, '') || '/api'
const SUGGESTIONS = [
  'Quels sont vos projets ?',
  'Quelles compétences maîtrisez-vous ?',
]

function AssistantIcon({ size = 42 }) {
  return (
    <img src={assistantBot} width={size} height={size} alt="" aria-hidden="true" />
  )
}

function SendIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m21 3-7.2 18-3.7-7.1L3 10.2 21 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M10.1 13.9 15 9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m7 7 10 10M17 7 7 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMobileScreen, setIsMobileScreen] = useState(
    () => window.matchMedia('(max-width: 520px)').matches,
  )
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [messages, setMessages] = useState([])
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false)
  const widgetRef = useRef(null)
  const toggleRef = useRef(null)
  const inputRef = useRef(null)
  const inputViewportHeightRef = useRef(0)
  const messageListRef = useRef(null)

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 520px)')
    const updateMobileScreen = () => setIsMobileScreen(mobileQuery.matches)

    mobileQuery.addEventListener('change', updateMobileScreen)
    return () => mobileQuery.removeEventListener('change', updateMobileScreen)
  }, [])

  useEffect(() => {
    if (!isOpen || !isMobileScreen) return undefined

    const scrollY = window.scrollY
    const html = document.documentElement
    const body = document.body
    const root = widgetRef.current?.parentElement
    const backgroundElements = root
      ? Array.from(root.children)
        .filter((element) => element !== widgetRef.current)
        .map((element) => ({ element, wasInert: element.inert }))
      : []
    const previousStyles = {
      htmlOverflow: html.style.overflow,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width,
      bodyOverflow: body.style.overflow,
    }

    html.style.overflow = 'hidden'
    body.style.position = 'fixed'
    body.style.top = `-${scrollY}px`
    body.style.left = '0'
    body.style.right = '0'
    body.style.width = '100%'
    body.style.overflow = 'hidden'
    backgroundElements.forEach(({ element }) => {
      element.inert = true
    })

    return () => {
      html.style.overflow = previousStyles.htmlOverflow
      body.style.position = previousStyles.bodyPosition
      body.style.top = previousStyles.bodyTop
      body.style.left = previousStyles.bodyLeft
      body.style.right = previousStyles.bodyRight
      body.style.width = previousStyles.bodyWidth
      body.style.overflow = previousStyles.bodyOverflow
      backgroundElements.forEach(({ element, wasInert }) => {
        element.inert = wasInert
      })
      window.scrollTo(0, scrollY)
      toggleRef.current?.focus({ preventScroll: true })
    }
  }, [isOpen, isMobileScreen])

  useEffect(() => {
    if (!isOpen) {
      setIsKeyboardOpen(false)
      widgetRef.current?.style.removeProperty('--chat-keyboard-inset')
      widgetRef.current?.style.removeProperty('--chat-visual-height')
      widgetRef.current?.style.removeProperty('--chat-visual-offset-top')
      return undefined
    }

    inputRef.current?.focus()
    const visualViewport = window.visualViewport
    const updateKeyboardLayout = () => {
      if (!visualViewport) return

      const inputFocused = document.activeElement === inputRef.current
      const keyboardOpen = inputFocused
        && inputViewportHeightRef.current - visualViewport.height > 120
      const keyboardInset = Math.max(
        0,
        window.innerHeight - visualViewport.offsetTop - visualViewport.height,
      )

      widgetRef.current?.style.setProperty('--chat-keyboard-inset', `${keyboardInset}px`)
      widgetRef.current?.style.setProperty('--chat-visual-height', `${visualViewport.height}px`)
      widgetRef.current?.style.setProperty('--chat-visual-offset-top', `${visualViewport.offsetTop}px`)
      setIsKeyboardOpen(keyboardOpen)
    }

    if (visualViewport) {
      updateKeyboardLayout()
      visualViewport.addEventListener('resize', updateKeyboardLayout)
      visualViewport.addEventListener('scroll', updateKeyboardLayout)
      window.addEventListener('resize', updateKeyboardLayout)
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        return
      }

      if (event.key !== 'Tab' || !window.matchMedia('(max-width: 520px)').matches) return

      const focusableElements = widgetRef.current?.querySelectorAll(
        '.chat-panel button:not(:disabled), .chat-panel input:not(:disabled)',
      )
      if (!focusableElements?.length) return

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]
      const focusIsInsidePanel = widgetRef.current?.querySelector('.chat-panel')
        ?.contains(document.activeElement)

      if (event.shiftKey && (document.activeElement === firstElement || !focusIsInsidePanel)) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && (document.activeElement === lastElement || !focusIsInsidePanel)) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      visualViewport?.removeEventListener('resize', updateKeyboardLayout)
      visualViewport?.removeEventListener('scroll', updateKeyboardLayout)
      if (visualViewport) window.removeEventListener('resize', updateKeyboardLayout)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    messageListRef.current?.scrollTo({
      top: messageListRef.current.scrollHeight,
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
  }, [messages, isLoading])

  async function sendMessage(value) {
    const content = value.trim()
    if (!content || isLoading) return

    const nextMessages = [...messages, { role: 'user', content }]
    setMessages(nextMessages)
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch(`${API_BASE_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages.slice(-8) }),
      })
      const payload = await response.json().catch(() => null)

      if (!payload) {
        throw new Error('Réponse serveur illisible. Vérifie que le backend Node est lancé.')
      }
      if (!response.ok) {
        throw new Error(payload.error || 'Le serveur n’a pas pu traiter ce message.')
      }
      if (typeof payload.reply !== 'string' || !payload.reply.trim()) {
        throw new Error('Le serveur a renvoyé une réponse invalide.')
      }

      setMessages([...nextMessages, { role: 'assistant', content: payload.reply.trim() }])
    } catch (error) {
      const message = error instanceof TypeError
        ? 'Serveur Node inaccessible. Lance-le avec « npm run server » dans un autre terminal.'
        : error instanceof Error
          ? error.message
          : 'Une erreur inattendue est survenue.'

      setMessages([...nextMessages, { role: 'assistant', content: message, isError: true }])
    } finally {
      setIsLoading(false)
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    sendMessage(input)
  }

  function handleInputFocus() {
    inputViewportHeightRef.current = window.visualViewport?.height || window.innerHeight
  }

  const showWelcome = messages.length === 0

  return (
    <div
      ref={widgetRef}
      className={`chat-widget${isOpen ? ' chat-open' : ''}${isKeyboardOpen ? ' keyboard-open' : ''}`}
    >
      {isOpen && (
        <div className="chat-backdrop" aria-hidden="true" />
      )}
      {isOpen && (
        <section
          className="chat-panel"
          role="dialog"
          aria-modal={isMobileScreen ? 'true' : undefined}
          aria-labelledby="chat-widget-title"
        >
          <header className="chat-panel-header">
            <button
              className="chat-header-back"
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fermer l’assistant"
            >
              <CloseIcon />
            </button>
            <div className="chat-brand-pill">
              <div className="chat-brand-copy">
                <h2 id="chat-widget-title">Assistant BGED</h2>
                <p><span /> En ligne</p>
              </div>
            </div>
            <span className="chat-header-bot" aria-hidden="true">
              <AssistantIcon size={30} />
            </span>
          </header>

          <div className="chat-messages">
            <div className="chat-message-list" ref={messageListRef} role="log" aria-live="polite">
              {showWelcome && (
                <div className="chat-welcome">
                  <span className="chat-welcome-icon" aria-hidden="true">
                    <AssistantIcon size={34} />
                  </span>
                  <div>
                    <p className="chat-welcome-copy">Salut, je suis l’assistant BGED.</p>
                    <p className="chat-welcome-detail">Je réponds à vos questions sur le portfolio BGED.</p>
                  </div>
                </div>
              )}

              {messages.map((message, index) => (
                <div
                  className={`chat-message-row chat-message-row-${message.role}`}
                  key={`${index}-${message.role}`}
                >
                  {message.role === 'assistant' && (
                    <span className="chat-message-avatar" aria-hidden="true">
                      <AssistantIcon size={24} />
                    </span>
                  )}
                  <div className={`chat-message chat-message-${message.role}${message.isError ? ' is-error' : ''}`}>
                    {message.content}
                  </div>
                </div>
              ))}

              {showWelcome && (
                <div className="chat-suggestions" aria-label="Questions suggérées">
                  <p className="chat-suggestions-label">Suggestions</p>
                  {SUGGESTIONS.map((suggestion) => (
                    <button
                      type="button"
                      key={suggestion}
                      onClick={() => sendMessage(suggestion)}
                      disabled={isLoading}
                    >
                      <span>{suggestion}</span>
                    </button>
                  ))}
                </div>
              )}

              {isLoading && (
                <div className="chat-message-row chat-message-row-assistant">
                  <span className="chat-message-avatar" aria-hidden="true"><AssistantIcon size={24} /></span>
                  <div className="chat-message chat-message-assistant chat-loading" role="status">
                    <span /><span /><span />
                    <span className="chat-loading-label">Réponse en cours…</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="chat-panel-footer">
            <form className="chat-form" onSubmit={handleSubmit}>
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onFocus={handleInputFocus}
                placeholder="Écris ta question…"
                aria-label="Écris ta question"
                maxLength={600}
                disabled={isLoading}
              />
              <button type="submit" disabled={!input.trim() || isLoading} aria-label="Envoyer le message">
                <SendIcon />
              </button>
            </form>
            <p className="chat-privacy-note">
              Évite les informations sensibles. Les messages peuvent être traités par le fournisseur IA.
            </p>
          </div>
        </section>
      )}

      <button
        ref={toggleRef}
        className={`chat-toggle${isOpen ? ' is-open' : ''}`}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Fermer l’assistant BGED' : 'Ouvrir l’assistant BGED'}
      >
        {isOpen ? <span className="chat-toggle-close">×</span> : <AssistantIcon />}
        <span>{isOpen ? 'Fermer' : 'Une question ?'}</span>
      </button>
    </div>
  )
}
