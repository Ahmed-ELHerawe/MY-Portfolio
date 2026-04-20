import { personal } from '../data/portfolioData'
import { useTypewriter } from '../hooks/useTypewriter'
import MagneticButton from './MagneticButton'
import CVPreview from './CVPreview'
import { useSound } from '../context/SoundContext'

const ROLES = [
  'Frontend Developer',
  'UI/UX Enthusiast',
  'React Specialist',
  'Performance Optimizer',
  'Pixel-Perfect Builder',
]

export default function Hero() {
  const { name, title, bio, stats, photo } = personal
  const { displayed, isDeleting } = useTypewriter(ROLES, { speed: 75, pause: 2200 })
  const sound = useSound()

  return (
    <section className="hero">
      {/* ── LEFT CONTENT ── */}
      <div className="hero-content">
        <p className="hero-eyebrow">
          // <span className="typewriter-role">{displayed}<span className={`typewriter-cursor${isDeleting ? ' blink' : ''}`}>|</span></span>
        </p>

        <h1 className="hero-name">
          <span className="line1">{name.first}</span>
          <span className="line2">{name.last}</span>
        </h1>

        <p className="hero-role">
          Crafting <span className="hl">pixel-perfect</span> digital experiences
        </p>

        <p className="hero-desc">{bio}</p>

        <div className="hero-cta">
          <MagneticButton href="#projects" className="btn-primary"
            onMouseEnter={() => sound?.hover()} onClick={() => sound?.click()}>
            <span>View Projects</span>
          </MagneticButton>
          <MagneticButton href="#contact" className="btn-secondary" strength={0.25}
            onMouseEnter={() => sound?.hover()} onClick={() => sound?.click()}>
            Let's talk →
          </MagneticButton>
          <CVPreview />
        </div>

        <div className="hero-stats">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="stat-n">{s.number}</div>
              <div className="stat-l">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── PHOTO — نفس شكل V2 بالظبط ── */}
      <div className="photo-wrap">
        <div className="photo-frame">
          <div className="corner-tl" />
          <div className="corner-br" />
          <div className="photo-inner">
            {photo ? (
              <img src={photo} alt={`${name.first} ${name.last}`} />
            ) : (
              <>
                <div className="ph-icon">◉</div>
                <div className="ph-txt">
                  {name.first.toUpperCase()} {name.last.toUpperCase()}<br />
                  {title.toUpperCase()}<br />
                  <br />
                  [ ADD YOUR PHOTO ]<br />
                  Set photo path in portfolioData.js
                </div>
              </>
            )}
            <div className="ph-scan" />
            <div className="ph-glow" />
          </div>
          <div className="photo-label">
            {name.first} {name.last} · {title}
          </div>
        </div>
      </div>
    </section>
  )
}
