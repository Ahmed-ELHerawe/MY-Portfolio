import { useState } from 'react'
import { personal } from '../data/portfolioData'
import MagneticButton from './MagneticButton'

export default function CVPreview() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <MagneticButton
        className="btn-cv"
        onClick={() => setOpen(true)}
      >
        <span>↓ Download CV</span>
      </MagneticButton>

      {open && (
        <div className="cv-overlay" onClick={() => setOpen(false)}>
          <div className="cv-modal" onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div className="cv-modal-header">
              <span className="cv-modal-title">// CV Preview</span>
              <div className="cv-modal-actions">
                <a
                  href="/cv.pdf"
                  download="Ahmed-EL-Herawe-CV.pdf"
                  className="btn-primary cv-download-btn"
                  onClick={() => setOpen(false)}
                >
                  <span>↓ Download PDF</span>
                </a>
                <button className="cv-close" onClick={() => setOpen(false)}>✕</button>
              </div>
            </div>

            {/* CV Preview content */}
            <div className="cv-body">
              <div className="cv-paper">
                {/* CV Header */}
                <div className="cv-head">
                  <h1 className="cv-name">{personal.name.first} {personal.name.last}</h1>
                  <p className="cv-role">{personal.title}</p>
                  <div className="cv-contacts">
                    <span>✉ {personal.email}</span>
                    <span>⌥ GitHub</span>
                    <span>⌘ LinkedIn</span>
                  </div>
                </div>

                <div className="cv-divider" />

                {/* Summary */}
                <div className="cv-section">
                  <h3 className="cv-sec-title">SUMMARY</h3>
                  <p className="cv-text">{personal.bio}</p>
                </div>

                {/* Skills */}
                <div className="cv-section">
                  <h3 className="cv-sec-title">TECHNICAL SKILLS</h3>
                  <div className="cv-skills-list">
                    {['React / Next.js', 'JavaScript / TypeScript', 'Tailwind CSS', 'Redux / Zustand', 'Git / GitHub', 'Figma / UI-UX'].map(s => (
                      <span key={s} className="cv-skill-tag">{s}</span>
                    ))}
                  </div>
                </div>

                {/* Experience */}
                <div className="cv-section">
                  <h3 className="cv-sec-title">EXPERIENCE</h3>
                  <div className="cv-exp-item">
                    <div className="cv-exp-header">
                      <span className="cv-exp-role">Frontend Developer</span>
                      <span className="cv-exp-date">2024 – Present</span>
                    </div>
                    <p className="cv-exp-company">Freelance / Personal Projects — Egypt</p>
                    <p className="cv-text">Building production-ready web applications with React, Next.js, and Tailwind CSS.</p>
                  </div>
                  <div className="cv-exp-item">
                    <div className="cv-exp-header">
                      <span className="cv-exp-role">Frontend Trainee</span>
                      <span className="cv-exp-date">2023 – 2024</span>
                    </div>
                    <p className="cv-exp-company">Eraa Soft · Zero Web School · Metec</p>
                    <p className="cv-text">Completed intensive frontend & full-stack programs. Built 10+ projects.</p>
                  </div>
                </div>

                {/* Stats */}
                <div className="cv-section">
                  <h3 className="cv-sec-title">HIGHLIGHTS</h3>
                  <div className="cv-stats-row">
                    {personal.stats.map(s => (
                      <div key={s.label} className="cv-stat">
                        <span className="cv-stat-n">{s.number}</span>
                        <span className="cv-stat-l">{s.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
