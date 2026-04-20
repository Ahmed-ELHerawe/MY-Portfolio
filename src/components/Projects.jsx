import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { projects } from '../data/portfolioData'
import QRCode from './QRCode'

const ALL_TAGS = ['All', 'React', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind', 'Framer Motion']

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const navigate = useNavigate()

  const filtered = filter === 'All'
    ? projects
    : projects.filter(p => p.tags.some(t => t.label === filter))

  return (
    <section id="projects" className="sec">
      <div className="wrap">
        <div className="stag reveal">03 / Projects</div>
        <h2 className="stitle reveal">Selected Work</h2>

        {/* Filter tabs */}
        <div className="proj-filters reveal">
          {ALL_TAGS.map(tag => (
            <button
              key={tag}
              className={`proj-filter-btn ${filter === tag ? 'active' : ''}`}
              onClick={() => setFilter(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="proj-grid">
          {filtered.map((p) => (
            <div
              key={p.id}
              className={`proj-card reveal${p.featured ? ' feat' : ''} proj-card-animated`}
              onClick={() => navigate(`/projects/${p.slug}`)}
              style={{ cursor: 'pointer' }}
            >
              {/* QR — stop propagation so it doesn't navigate */}
              <div className="proj-qr-wrap" onClick={e => e.stopPropagation()}>
                <QRCode url={p.liveUrl} title={p.title} />
              </div>

              <div className="pnum">{p.id}</div>
              <div className="ptags">
                {p.tags.map((t) => (
                  <span key={t.label} className={`ptag ${t.color}`}>{t.label}</span>
                ))}
              </div>
              <div className="ptitle">{p.title}</div>
              <div className="pdesc">{p.shortDesc}</div>
              <span className="plink">View Case Study →</span>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="proj-empty">No projects match this filter yet.</div>
          )}
        </div>
      </div>
    </section>
  )
}
