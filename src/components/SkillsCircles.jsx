import { useEffect, useRef, useState } from 'react'
import { skills } from '../data/portfolioData'

function CircleSkill({ name, pct, delay }) {
  const [animated, setAnimated] = useState(false)
  const ref = useRef(null)
  const r = 42
  const circ = 2 * Math.PI * r
  const offset = animated ? circ * (1 - pct / 100) : circ

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setTimeout(() => setAnimated(true), delay) },
      { threshold: 0.3 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [delay])

  const hue = pct >= 90 ? 'var(--neon-cyan)' : pct >= 80 ? 'var(--neon-green)' : 'var(--neon-purple)'

  return (
    <div className="circle-skill" ref={ref}>
      <svg width="100" height="100" viewBox="0 0 100 100">
        {/* Track */}
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="5" />
        {/* Progress */}
        <circle
          cx="50" cy="50" r={r} fill="none"
          stroke={hue} strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          transform="rotate(-90 50 50)"
          style={{ transition: `stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1) ${delay}ms`, filter: `drop-shadow(0 0 6px ${hue})` }}
        />
        {/* Pct text */}
        <text x="50" y="50" textAnchor="middle" dominantBaseline="central"
          fill={hue} fontSize="13" fontFamily="var(--font-orb)" fontWeight="900">
          {animated ? pct : 0}%
        </text>
      </svg>
      <p className="circle-skill-name">{name}</p>
    </div>
  )
}

export default function SkillsCircles() {
  return (
    <div className="skills-circles">
      {skills.map((s, i) => (
        <CircleSkill key={s.name} name={s.name} pct={s.pct} delay={i * 120} />
      ))}
    </div>
  )
}
