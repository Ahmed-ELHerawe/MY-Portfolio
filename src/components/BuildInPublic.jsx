import { useState, useEffect } from 'react'
import { personal } from '../data/portfolioData'

const CURRENT_PROJECT = {
  name:        'EduSmart Platform',
  description: 'A full-stack school management system with React, Node.js, and real-time features.',
  progress:    72,
  stack:       ['React', 'Node.js', 'PostgreSQL', 'Socket.io'],
  startedAt:   '2025-03-01',
}

const GOALS = [
  { text: 'Launch portfolio v4',          done: true  },
  { text: 'Ship EduSmart MVP',            done: false },
  { text: 'Get first SaaS customer',      done: false },
  { text: 'Reach 100 GitHub stars',       done: false },
  { text: 'Write first dev blog post',    done: false },
]

const RECENT_COMMITS = [
  { hash: 'a3f9b2c', msg: 'feat: add AI grading system with Claude API',   time: '2h ago',   repo: 'school-system'       },
  { hash: 'c82de1a', msg: 'fix: responsive layout on mobile nav',          time: '5h ago',   repo: 'portfolio-v4'        },
  { hash: '9f1b3e7', msg: 'feat: add command palette with Ctrl+K shortcut',time: 'yesterday',repo: 'portfolio-v4'        },
  { hash: 'd4a8c91', msg: 'refactor: extract custom hooks to /hooks dir',  time: '2 days ago',repo: 'ecommerce-platform' },
  { hash: 'b7e2f0d', msg: 'docs: update README with setup instructions',   time: '3 days ago',repo: 'task-manager'       },
]

export default function BuildInPublic() {
  const [liveTime, setLiveTime] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setLiveTime(new Date()), 60000)
    return () => clearInterval(t)
  }, [])

  const daysWorking = Math.floor((liveTime - new Date(CURRENT_PROJECT.startedAt)) / 86400000)

  return (
    <section id="building" className="sec">
      <div className="wrap">
        <div className="stag reveal">10 / Build in Public</div>
        <h2 className="stitle reveal">What I'm Building</h2>
        <p className="bip-subtitle reveal">
          Transparency is a core value — here's exactly what Ahmed is working on right now.
        </p>

        <div className="bip-grid reveal">
          {/* Current Project */}
          <div className="bip-card bip-main-project">
            <div className="bip-card-header">
              <span className="bip-live-badge">
                <span className="bip-live-dot" /> LIVE PROJECT
              </span>
              <span className="bip-days">{daysWorking} days in</span>
            </div>
            <h3 className="bip-project-name">{CURRENT_PROJECT.name}</h3>
            <p className="bip-project-desc">{CURRENT_PROJECT.description}</p>

            {/* Stack */}
            <div className="bip-stack">
              {CURRENT_PROJECT.stack.map(s => (
                <span key={s} className="chip">{s}</span>
              ))}
            </div>

            {/* Progress */}
            <div className="bip-progress-wrap">
              <div className="bip-progress-info">
                <span className="bip-progress-label">// Progress</span>
                <span className="bip-progress-pct">{CURRENT_PROJECT.progress}%</span>
              </div>
              <div className="bip-progress-track">
                <div
                  className="bip-progress-fill"
                  style={{ width: `${CURRENT_PROJECT.progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Goals */}
          <div className="bip-card">
            <p className="bip-section-label">// 2025 Goals</p>
            <div className="bip-goals">
              {GOALS.map((g, i) => (
                <div key={i} className={`bip-goal ${g.done ? 'done' : ''}`}>
                  <span className="bip-goal-check">{g.done ? '✓' : '○'}</span>
                  <span className="bip-goal-text">{g.text}</span>
                </div>
              ))}
            </div>
            <p className="bip-goals-meta">
              {GOALS.filter(g => g.done).length}/{GOALS.length} completed
            </p>
          </div>

          {/* Recent Commits */}
          <div className="bip-card bip-commits-card">
            <div className="bip-commits-header">
              <p className="bip-section-label">// Recent Commits</p>
              <a href={personal.github} target="_blank" rel="noreferrer" className="bip-gh-link">
                View GitHub →
              </a>
            </div>
            <div className="bip-commits">
              {RECENT_COMMITS.map((c, i) => (
                <div key={i} className="bip-commit">
                  <div className="bip-commit-left">
                    <span className="bip-commit-hash">{c.hash}</span>
                    <span className="bip-commit-repo">{c.repo}</span>
                  </div>
                  <div className="bip-commit-right">
                    <p className="bip-commit-msg">{c.msg}</p>
                    <p className="bip-commit-time">{c.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Availability widget */}
          <div className="bip-card bip-avail-card">
            <p className="bip-section-label">// Availability</p>
            <div className="bip-avail-status">
              <div className="bip-avail-dot" />
              <div>
                <p className="bip-avail-title">Open for new projects</p>
                <p className="bip-avail-sub">Available from May 2025 · Part-time & Full-time</p>
              </div>
            </div>
            <a href="#contact" className="btn-primary bip-contact-btn">
              <span>Let's Talk →</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
