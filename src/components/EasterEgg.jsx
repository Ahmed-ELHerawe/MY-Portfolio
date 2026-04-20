import { useState, useEffect } from 'react'
import { useSound } from '../context/SoundContext'

const SECRET = 'hire'

export default function EasterEgg() {
  const [buffer,  setBuffer]  = useState('')
  const [visible, setVisible] = useState(false)
  const [stage,   setStage]   = useState(0) // 0=hidden 1=show 2=fade
  const sound = useSound()

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return
      const next = (buffer + e.key.toLowerCase()).slice(-SECRET.length)
      setBuffer(next)
      if (next === SECRET) {
        sound?.success()
        setStage(1)
        setVisible(true)
        setTimeout(() => setStage(2), 3500)
        setTimeout(() => { setVisible(false); setStage(0); setBuffer('') }, 4500)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [buffer, sound])

  if (!visible) return null

  return (
    <div className={`easter-overlay ${stage === 2 ? 'easter-fade' : ''}`}>
      <div className="easter-content">
        <div className="easter-glitch" data-text="YOU FOUND IT!">YOU FOUND IT!</div>
        <div className="easter-msg">
          <span className="easter-emoji">🚀</span>
          <div>
            <p className="easter-title">Let's build something amazing!</p>
            <p className="easter-sub">Ahmed is ready to join your team.</p>
          </div>
          <span className="easter-emoji">💻</span>
        </div>
        <div className="easter-cta">
          <a href="#contact" className="btn-primary" onClick={() => setVisible(false)}>
            <span>→ Hire Me Now</span>
          </a>
        </div>
        <p className="easter-hint">// You typed "hire" — great taste! 😄</p>
      </div>

      {/* Confetti dots */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="easter-particle"
          style={{
            left:            `${Math.random() * 100}%`,
            animationDelay:  `${Math.random() * 0.5}s`,
            background:      ['var(--neon-cyan)', 'var(--neon-green)', 'var(--neon-purple)', '#ff00aa'][i % 4],
            width:           `${4 + Math.random() * 6}px`,
            height:          `${4 + Math.random() * 6}px`,
          }}
        />
      ))}
    </div>
  )
}
