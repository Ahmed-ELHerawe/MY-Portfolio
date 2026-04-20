import { useState } from 'react'
import { useSound } from '../context/SoundContext'

export default function ShareButton() {
  const [copied, setCopied] = useState(false)
  const [open,   setOpen]   = useState(false)
  const sound = useSound()

  const url   = typeof window !== 'undefined' ? window.location.href : ''
  const title = "Ahmed EL-Herawe — Frontend Developer Portfolio"

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      sound?.success()
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback
      const el = document.createElement('input')
      el.value = url
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
    setOpen(false)
  }

  const shareOn = (platform) => {
    sound?.click()
    const encodedUrl   = encodeURIComponent(url)
    const encodedTitle = encodeURIComponent(title)
    const links = {
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      twitter:  `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    }
    window.open(links[platform], '_blank', 'width=600,height=400')
    setOpen(false)
  }

  return (
    <div className="share-wrap">
      <button
        className="share-btn"
        onClick={() => { setOpen(p => !p); sound?.click() }}
        title="Share portfolio"
      >
        ⤴ SHARE
      </button>

      {open && (
        <div className="share-dropdown">
          <p className="share-title">// Share Portfolio</p>
          <button className="share-item" onClick={copyLink}>
            <span>{copied ? '✓' : '⎘'}</span>
            <span>{copied ? 'Copied!' : 'Copy Link'}</span>
          </button>
          <button className="share-item share-linkedin" onClick={() => shareOn('linkedin')}>
            <span>in</span><span>LinkedIn</span>
          </button>
          <button className="share-item share-twitter" onClick={() => shareOn('twitter')}>
            <span>𝕏</span><span>Twitter / X</span>
          </button>
          <button className="share-item share-whatsapp" onClick={() => shareOn('whatsapp')}>
            <span>✆</span><span>WhatsApp</span>
          </button>
        </div>
      )}

      {/* Backdrop */}
      {open && <div className="share-backdrop" onClick={() => setOpen(false)} />}
    </div>
  )
}
