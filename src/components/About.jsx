import { personal, techChips } from '../data/portfolioData'
import SkillsCircles from './SkillsCircles'
import GitHubStats from './GitHubStats'

export default function About() {
  return (
    <section id="about" className="sec">
      <div className="wrap">
        <div className="stag reveal">02 / About</div>
        <h2 className="stitle reveal">The Developer</h2>

        <div className="about-grid">
          {/* TEXT + CHIPS */}
          <div className="about-text reveal">
            {personal.about.map((para, i) => (
              <p key={i} dangerouslySetInnerHTML={{ __html: para }} />
            ))}

            <div className="chips">
              {techChips.map((t) => (
                <span key={t.label} className={`chip ${t.color}`}>
                  {t.label}
                </span>
              ))}
            </div>
          </div>

          {/* ANIMATED CIRCLE SKILLS */}
          <div className="reveal">
            <SkillsCircles />
          </div>
        </div>

        {/* GITHUB STATS */}
        <div className="gh-section reveal">
          <div className="stag" style={{ marginBottom: '1.5rem' }}>// GitHub Activity</div>
          <GitHubStats />
        </div>
      </div>
    </section>
  )
}
