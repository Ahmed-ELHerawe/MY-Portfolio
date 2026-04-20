import { useState } from 'react'
import { useSound } from '../context/SoundContext'

const QUESTIONS = [
  {
    id: 'budget',
    q: "What's your budget range?",
    options: [
      { label: '< $500',      score: 40 },
      { label: '$500–$2k',    score: 70 },
      { label: '$2k–$5k',     score: 90 },
      { label: '$5k+',        score: 100 },
    ]
  },
  {
    id: 'timeline',
    q: "What's your timeline?",
    options: [
      { label: 'ASAP (< 1 week)', score: 60 },
      { label: '1–4 weeks',       score: 95 },
      { label: '1–3 months',      score: 100 },
      { label: 'Flexible',        score: 90 },
    ]
  },
  {
    id: 'stack',
    q: 'What tech stack do you need?',
    options: [
      { label: 'React / Next.js', score: 100 },
      { label: 'HTML/CSS/JS',     score: 95 },
      { label: 'Vue / Angular',   score: 60 },
      { label: 'Other',           score: 50 },
    ]
  },
  {
    id: 'type',
    q: 'What type of project?',
    options: [
      { label: 'Landing Page',     score: 100 },
      { label: 'Web App / SaaS',   score: 100 },
      { label: 'E-Commerce',       score: 95 },
      { label: 'Mobile App',       score: 55 },
    ]
  },
]

function getLabel(score) {
  if (score >= 90) return { text: 'Perfect Match! 🚀', color: '#00ff88' }
  if (score >= 75) return { text: 'Great Match! ✨',   color: '#00f5ff' }
  if (score >= 60) return { text: 'Good Match 👍',      color: '#bf00ff' }
  return             { text: 'Partial Match 🤔',        color: '#ff6600' }
}

export default function HireMeScore() {
  const [step,    setStep]    = useState(0) // 0=intro, 1-4=questions, 5=result
  const [answers, setAnswers] = useState({})
  const [score,   setScore]   = useState(0)
  const sound = useSound()

  const answer = (q, opt) => {
    sound?.click()
    const next = { ...answers, [q.id]: opt.score }
    setAnswers(next)
    if (step < QUESTIONS.length) {
      setStep(s => s + 1)
    }
    if (step === QUESTIONS.length) {
      const avg = Object.values(next).reduce((a, b) => a + b, 0) / QUESTIONS.length
      setScore(Math.round(avg))
      setStep(QUESTIONS.length + 1)
      sound?.success()
    }
  }

  const reset = () => { setStep(0); setAnswers({}); setScore(0) }

  const q = QUESTIONS[step - 1]
  const label = getLabel(score)

  return (
    <div className="hms-wrap">
      <div className="hms-card">
        {/* Intro */}
        {step === 0 && (
          <div className="hms-intro">
            <div className="hms-icon">🎯</div>
            <h3 className="hms-title">Are We a Good Match?</h3>
            <p className="hms-desc">Answer 4 quick questions to see your compatibility score with Ahmed.</p>
            <button className="btn-primary hms-start-btn" onClick={() => { setStep(1); sound?.click() }}>
              <span>Start →</span>
            </button>
          </div>
        )}

        {/* Questions */}
        {step >= 1 && step <= QUESTIONS.length && q && (
          <div className="hms-question">
            {/* Progress */}
            <div className="hms-progress">
              {QUESTIONS.map((_, i) => (
                <div key={i} className={`hms-progress-dot ${i < step ? 'done' : i === step - 1 ? 'active' : ''}`} />
              ))}
            </div>
            <p className="hms-q-num">Question {step} of {QUESTIONS.length}</p>
            <p className="hms-q-text">{q.q}</p>
            <div className="hms-options">
              {q.options.map((opt, i) => (
                <button
                  key={i}
                  className="hms-option"
                  onClick={() => answer(q, opt)}
                  onMouseEnter={() => sound?.hover()}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Result */}
        {step === QUESTIONS.length + 1 && (
          <div className="hms-result">
            <p className="hms-result-label">Match Score</p>

            {/* Circular score */}
            <div className="hms-score-ring">
              <svg width="130" height="130" viewBox="0 0 130 130">
                <circle cx="65" cy="65" r="55" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="10" />
                <circle cx="65" cy="65" r="55" fill="none"
                  stroke={label.color} strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 55}`}
                  strokeDashoffset={`${2 * Math.PI * 55 * (1 - score / 100)}`}
                  transform="rotate(-90 65 65)"
                  style={{ filter: `drop-shadow(0 0 8px ${label.color})`, transition: 'stroke-dashoffset 1s ease' }}
                />
                <text x="65" y="65" textAnchor="middle" dominantBaseline="central"
                  fill={label.color} fontSize="22" fontFamily="var(--font-orb)" fontWeight="900">
                  {score}%
                </text>
              </svg>
            </div>

            <p className="hms-result-title" style={{ color: label.color }}>{label.text}</p>

            {/* Breakdown */}
            <div className="hms-breakdown">
              {QUESTIONS.map((q, i) => (
                <div key={i} className="hms-breakdown-row">
                  <span className="hms-breakdown-q">{q.q.split('?')[0]}</span>
                  <div className="hms-breakdown-bar">
                    <div style={{ width: `${Object.values(answers)[i]}%`, background: label.color }} />
                  </div>
                  <span className="hms-breakdown-score">{Object.values(answers)[i]}%</span>
                </div>
              ))}
            </div>

            <div className="hms-result-ctas">
              {score >= 70 ? (
                <a href="#contact" className="btn-primary hms-cta">
                  <span>Let's Work Together →</span>
                </a>
              ) : (
                <p className="hms-no-match">Ahmed might not be the best fit, but feel free to reach out!</p>
              )}
              <button className="hms-retry" onClick={reset}>↺ Try Again</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
