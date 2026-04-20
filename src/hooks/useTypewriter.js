import { useState, useEffect } from 'react'

export function useTypewriter(texts, { speed = 80, deleteSpeed = 40, pause = 2000 } = {}) {
  const [displayed, setDisplayed] = useState('')
  const [textIdx, setTextIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [waiting, setWaiting] = useState(false)

  useEffect(() => {
    if (waiting) return
    const current = texts[textIdx]

    if (!deleting && charIdx < current.length) {
      const t = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx + 1))
        setCharIdx(p => p + 1)
      }, speed + Math.random() * 30)
      return () => clearTimeout(t)
    }

    if (!deleting && charIdx === current.length) {
      setWaiting(true)
      const t = setTimeout(() => {
        setWaiting(false)
        setDeleting(true)
      }, pause)
      return () => clearTimeout(t)
    }

    if (deleting && charIdx > 0) {
      const t = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx - 1))
        setCharIdx(p => p - 1)
      }, deleteSpeed)
      return () => clearTimeout(t)
    }

    if (deleting && charIdx === 0) {
      setDeleting(false)
      setTextIdx(p => (p + 1) % texts.length)
    }
  }, [charIdx, deleting, textIdx, waiting, texts, speed, deleteSpeed, pause])

  return { displayed, isDeleting: deleting }
}
