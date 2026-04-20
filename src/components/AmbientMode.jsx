import { useState, useEffect, useRef } from 'react'

const IDLE_MS = 30000 // 30 seconds

export function useAmbientMode() {
  const [ambient, setAmbient] = useState(false)
  const timerRef = useRef(null)

  const reset = () => {
    setAmbient(false)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setAmbient(true), IDLE_MS)
  }

  useEffect(() => {
    const events = ['mousemove', 'keydown', 'scroll', 'click', 'touchstart']
    events.forEach(e => window.addEventListener(e, reset, { passive: true }))
    timerRef.current = setTimeout(() => setAmbient(true), IDLE_MS)
    return () => {
      events.forEach(e => window.removeEventListener(e, reset))
      clearTimeout(timerRef.current)
    }
  }, [])

  return { ambient, exit: reset }
}

export default function AmbientMode() {
  const { ambient, exit } = useAmbientMode()

  if (!ambient) return null

  return (
    <div className="ambient-overlay" onClick={exit}>
      {/* Floating orbs */}
      {[...Array(6)].map((_, i) => (
        <div key={i} className={`ambient-orb ambient-orb-${i + 1}`} />
      ))}

      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="ambient-particle"
          style={{
            left:            `${Math.random() * 100}%`,
            animationDelay:  `${Math.random() * 8}s`,
            animationDuration:`${6 + Math.random() * 6}s`,
            width:           `${1 + Math.random() * 2}px`,
            height:          `${1 + Math.random() * 2}px`,
            opacity:         0.3 + Math.random() * 0.5,
          }}
        />
      ))}

      {/* Center message */}
      <div className="ambient-message">
        <div className="ambient-logo">AEH.DEV</div>
        <p className="ambient-sub">// Frontend Developer · Available for work</p>
        <p className="ambient-hint">Move mouse or press any key to continue</p>
      </div>

      {/* Animated name */}
      <div className="ambient-name-bg">AHMED</div>
    </div>
  )
}
