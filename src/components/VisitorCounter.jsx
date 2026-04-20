import { useState, useEffect } from 'react'

export default function VisitorCounter() {
  const [count, setCount] = useState(null)

  useEffect(() => {
    // Simulate a real visitor counter using localStorage as persistence
    // In production, replace with a real API call (e.g. countapi.xyz or your own backend)
    const STORAGE_KEY = 'aeh-portfolio-visits'
    const SESSION_KEY = 'aeh-portfolio-session'

    // Only count once per session
    const hasVisited = sessionStorage.getItem(SESSION_KEY)
    let stored = parseInt(localStorage.getItem(STORAGE_KEY) || '1247', 10)

    if (!hasVisited) {
      stored += 1
      localStorage.setItem(STORAGE_KEY, stored.toString())
      sessionStorage.setItem(SESSION_KEY, '1')
    }

    // Animate count up
    const target = stored
    let current  = Math.max(target - 30, 1200)
    setCount(current)
    const step = () => {
      current = Math.min(current + Math.ceil((target - current) / 8 + 1), target)
      setCount(current)
      if (current < target) requestAnimationFrame(step)
    }
    const timer = setTimeout(() => requestAnimationFrame(step), 400)
    return () => clearTimeout(timer)
  }, [])

  if (count === null) return null

  return (
    <div className="visitor-counter">
      <span className="vc-dot" />
      <span className="vc-label">
        <span className="vc-num">{count.toLocaleString()}</span> visitors
      </span>
    </div>
  )
}
