import { useParams, Link, useNavigate } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { projects } from '../data/portfolioData'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

/* ── Placeholder ── */
function PlaceholderImg({ label = 'Screenshot' }) {
  return (
    <div style={{
      width: '100%', height: '100%',
      background: 'linear-gradient(135deg, #0d1520, #08111a)',
      border: '1px dashed rgba(0,245,255,.12)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: '.6rem',
    }}>
      <div style={{ fontSize: '1.6rem', color: 'rgba(0,245,255,.15)' }}>◈</div>
      <div style={{ fontFamily: 'Space Mono,monospace', fontSize: '.55rem', color: 'rgba(0,245,255,.2)', letterSpacing: '.15em', textTransform: 'uppercase' }}>{label}</div>
    </div>
  )
}

/* ── Lightbox ── */
function Lightbox({ images, active, onClose, onPrev, onNext }) {
  useEffect(() => {
    const h = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft')  onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [active])

  return (
    <div className="pp-lightbox" onClick={onClose}>
      <img src={images[active]} alt="Lightbox" onClick={e => e.stopPropagation()} />
      <button className="pp-lightbox-close" onClick={onClose}>✕</button>
      {images.length > 1 && (
        <>
          <button className="pp-lightbox-nav prev" onClick={e => { e.stopPropagation(); onPrev() }}>‹</button>
          <button className="pp-lightbox-nav next" onClick={e => { e.stopPropagation(); onNext() }}>›</button>
        </>
      )}
      <div style={{ position:'absolute', bottom:'1.5rem', left:'50%', transform:'translateX(-50%)', fontFamily:'Space Mono,monospace', fontSize:'.6rem', color:'rgba(0,245,255,.4)', letterSpacing:'.15em' }}>
        {active + 1} / {images.length} &nbsp;·&nbsp; ESC to close
      </div>
    </div>
  )
}

/* ── Gallery ── */
function Gallery({ images }) {
  const [active, setActive]   = useState(0)
  const [lightbox, setLightbox] = useState(false)
  const valid = images.filter(Boolean)
  const total = images.length

  return (
    <div className="pp-gallery">
      {/* MAIN */}
      <div
        className="pp-gallery-main"
        onClick={() => valid.length && setLightbox(true)}
        style={{ aspectRatio: '16/9', cursor: valid.length ? 'zoom-in' : 'default' }}
      >
        {images[active]
          ? <img src={images[active]} alt={`Screenshot ${active + 1}`} />
          : <PlaceholderImg label={`Screenshot ${active + 1}`} />
        }
        {valid.length > 0 && <div className="pp-gallery-zoom">⊕ Click to expand</div>}
        {/* slide counter */}
        {total > 1 && (
          <div style={{ position:'absolute', top:'.8rem', left:'.8rem', fontFamily:'Space Mono,monospace', fontSize:'.55rem', color:'var(--neon-cyan)', background:'rgba(2,4,8,.8)', padding:'.25rem .6rem', border:'1px solid rgba(0,245,255,.15)', letterSpacing:'.1em' }}>
            {active + 1} / {total}
          </div>
        )}
      </div>

      {/* THUMBS */}
      {total > 1 && (
        <div className="pp-thumbs" style={{ marginTop: '.7rem' }}>
          {images.map((img, i) => (
            <div
              key={i}
              className={`pp-thumb${active === i ? ' active' : ''}`}
              onClick={() => setActive(i)}
            >
              {img ? <img src={img} alt={`Thumb ${i + 1}`} /> : <PlaceholderImg label={`${i + 1}`} />}
            </div>
          ))}
        </div>
      )}

      {/* LIGHTBOX */}
      {lightbox && valid.length > 0 && (
        <Lightbox
          images={valid}
          active={Math.min(active, valid.length - 1)}
          onClose={() => setLightbox(false)}
          onPrev={() => setActive(a => (a - 1 + valid.length) % valid.length)}
          onNext={() => setActive(a => (a + 1) % valid.length)}
        />
      )}
    </div>
  )
}

/* ── Video Player ── */
function VideoPlayer({ src }) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [muted, setMuted] = useState(false)

  const toggle = () => {
    if (!videoRef.current) return
    if (playing) { videoRef.current.pause(); setPlaying(false) }
    else         { videoRef.current.play();  setPlaying(true) }
  }

  const handleTimeUpdate = () => {
    if (!videoRef.current) return
    setProgress(videoRef.current.currentTime / videoRef.current.duration * 100)
  }

  const handleSeek = (e) => {
    if (!videoRef.current || !duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = (e.clientX - rect.left) / rect.width
    videoRef.current.currentTime = pct * duration
  }

  const fmt = (s) => {
    const m = Math.floor(s / 60), sec = Math.floor(s % 60)
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  if (!src) {
    return (
      <div className="pp-video-placeholder">
        <div className="pp-video-icon">▶</div>
        <div className="pp-video-hint">
          Add video path in <code>portfolioData.js</code><br />
          e.g. <code>video: '/projects/demo.mp4'</code>
        </div>
      </div>
    )
  }

  return (
    <div className="pp-video-wrap" style={{ position:'relative', background:'#000', border:'1px solid rgba(0,245,255,.1)', overflow:'hidden' }}>
      <video
        ref={videoRef}
        src={src}
        loop
        playsInline
        preload="metadata"
        muted={muted}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={() => setDuration(videoRef.current?.duration || 0)}
        style={{ width:'100%', display:'block', aspectRatio:'16/9', objectFit:'cover' }}
        onClick={toggle}
      />

      {/* overlay play */}
      {!playing && (
        <div className="pp-play-btn" onClick={toggle} style={{ cursor:'pointer' }}>
          <div className="pp-play-icon">▶</div>
        </div>
      )}

      {/* custom controls bar */}
      <div style={{
        position:'absolute', bottom:0, left:0, right:0,
        background:'linear-gradient(to top, rgba(0,0,0,.85), transparent)',
        padding:'.6rem 1rem .8rem',
        opacity: playing ? 1 : 0,
        transition: 'opacity .3s',
      }}
        className="pp-video-controls"
      >
        {/* progress bar */}
        <div
          onClick={handleSeek}
          style={{ height:'3px', background:'rgba(255,255,255,.15)', cursor:'pointer', marginBottom:'.5rem', position:'relative', borderRadius:'2px' }}
        >
          <div style={{ height:'100%', width:`${progress}%`, background:'var(--neon-cyan)', borderRadius:'2px', boxShadow:'0 0 6px var(--neon-cyan)', transition:'width .1s linear' }} />
        </div>
        {/* bottom row */}
        <div style={{ display:'flex', alignItems:'center', gap:'1rem' }}>
          <button onClick={toggle} style={{ background:'none', border:'none', color:'var(--neon-cyan)', cursor:'pointer', fontSize:'1rem', lineHeight:1 }}>
            {playing ? '⏸' : '▶'}
          </button>
          <span style={{ fontFamily:'Space Mono,monospace', fontSize:'.6rem', color:'rgba(255,255,255,.5)' }}>
            {fmt(videoRef.current?.currentTime || 0)} / {fmt(duration)}
          </span>
          <button
            onClick={() => { setMuted(m => !m); if (videoRef.current) videoRef.current.muted = !muted }}
            style={{ background:'none', border:'none', color:'rgba(255,255,255,.5)', cursor:'pointer', marginLeft:'auto', fontSize:'.8rem' }}
          >
            {muted ? '🔇' : '🔊'}
          </button>
        </div>
      </div>

      {/* show controls on hover */}
      <style>{`.pp-video-wrap:hover .pp-video-controls { opacity: 1 !important; }`}</style>
    </div>
  )
}

/* ── Stat Card ── */
function StatCard({ value, label, color = 'var(--neon-cyan)' }) {
  return (
    <div style={{
      background: 'var(--dark-card)', border: '1px solid rgba(0,245,255,.07)',
      padding: '1.2rem 1rem', textAlign: 'center', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position:'absolute', top:0, left:0, right:0, height:'2px', background:`linear-gradient(90deg, ${color}, transparent)` }} />
      <div style={{ fontFamily:'Orbitron,monospace', fontSize:'1.6rem', fontWeight:900, color, marginBottom:'.3rem', lineHeight:1 }}>{value}</div>
      <div style={{ fontFamily:'Space Mono,monospace', fontSize:'.6rem', color:'var(--text-muted)', letterSpacing:'.12em', textTransform:'uppercase' }}>{label}</div>
    </div>
  )
}

/* ── Timeline Step ── */
function TimelineStep({ num, title, desc, last }) {
  return (
    <div style={{ display:'flex', gap:'1.2rem', paddingBottom: last ? 0 : '1.8rem', position:'relative' }}>
      {!last && (
        <div style={{ position:'absolute', left:'15px', top:'32px', bottom:0, width:'1px', background:'linear-gradient(to bottom, rgba(0,245,255,.25), transparent)' }} />
      )}
      <div style={{
        flexShrink:0, width:'32px', height:'32px', borderRadius:'50%',
        border:'1px solid var(--neon-cyan)', background:'rgba(0,245,255,.08)',
        display:'flex', alignItems:'center', justifyContent:'center',
        fontFamily:'Space Mono,monospace', fontSize:'.6rem', color:'var(--neon-cyan)', fontWeight:700,
      }}>{num}</div>
      <div>
        <div style={{ fontFamily:'Space Mono,monospace', fontSize:'.75rem', color:'var(--text-primary)', marginBottom:'.3rem', letterSpacing:'.05em' }}>{title}</div>
        <div style={{ fontSize:'.82rem', color:'var(--text-muted)', lineHeight:1.7 }}>{desc}</div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════
   MAIN PAGE
══════════════════════════════════ */
export default function ProjectPage() {
  const { slug } = useParams()
  const navigate  = useNavigate()
  const project   = projects.find(p => p.slug === slug)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => { window.scrollTo(0, 0) }, [slug])

  if (!project) {
    return (
      <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'1rem' }}>
        <h2 style={{ fontFamily:'Orbitron,monospace', color:'var(--neon-cyan)' }}>404 — Project Not Found</h2>
        <Link to="/" style={{ fontFamily:'Space Mono,monospace', fontSize:'.8rem', color:'var(--text-muted)', textDecoration:'none' }}>← Back to Portfolio</Link>
      </div>
    )
  }

  const currentIndex = projects.findIndex(p => p.slug === slug)
  const prev = projects[currentIndex - 1]
  const next = projects[currentIndex + 1]

  const stats = project.stats || [
    { value: project.tools?.length || '6+', label: 'Technologies' },
    { value: project.features?.length || '5+', label: 'Features' },
    { value: '100%', label: 'Responsive' },
    { value: project.featured ? 'YES' : 'NO', label: 'Featured' },
  ]

  const timeline = project.timeline || [
    { title: 'Planning & Design',   desc: 'Defined scope, wireframes, and architecture decisions.' },
    { title: 'Core Development',    desc: 'Built the main features and component structure.' },
    { title: 'Integration & API',   desc: 'Connected services, APIs, and third-party tools.' },
    { title: 'Testing & Polish',    desc: 'Cross-browser testing, performance optimization, and UI refinements.' },
    { title: 'Deployment',          desc: 'CI/CD pipeline setup and production launch.' },
  ]

  const TABS = ['overview', 'features', 'timeline']

  return (
    <>
      <Navbar />

      <main className="pp-main">

        {/* ── BACK ── */}
        <div className="pp-back-row">
          <Link to="/" className="pp-back">← Back to Portfolio</Link>
        </div>

        {/* ════════════════════════════════
            HERO BANNER
        ════════════════════════════════ */}
        <div className="pp-banner" style={{ marginBottom:'2.5rem' }}>
          <div className="pp-banner-id">{project.id}</div>
          <div className="pp-banner-content">
            <div className="pp-banner-tags">
              {project.tags.map(t => (
                <span key={t.label} className={`ptag ${t.color}`}>{t.label}</span>
              ))}
            </div>

            <h1 className="pp-title">{project.title}</h1>
            <p className="pp-short">{project.shortDesc}</p>

            <div className="pp-banner-cta">
              {project.liveUrl && project.liveUrl !== '#' ? (
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
                  <span>View Live Site ↗</span>
                </a>
              ) : (
                <span className="pp-soon">// Live URL — add in portfolioData.js</span>
              )}
              {project.githubUrl && project.githubUrl !== '#' && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-secondary">
                  GitHub →
                </a>
              )}
            </div>
          </div>
          <div className="pp-banner-glow" />
        </div>

        {/* ════════════════════════════════
            STATS ROW
        ════════════════════════════════ */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'.8rem', marginBottom:'2.5rem' }}>
          {stats.map((s, i) => (
            <StatCard
              key={i} value={s.value} label={s.label}
              color={['var(--neon-cyan)','var(--neon-green)','var(--neon-cyan)','var(--neon-green)'][i % 4]}
            />
          ))}
        </div>

        {/* ════════════════════════════════
            BODY GRID
        ════════════════════════════════ */}
        <div className="pp-body">

          {/* ── LEFT ── */}
          <div className="pp-left">

            {/* VIDEO */}
            <div className="pp-section">
              <div className="pp-section-label">// Demo Video</div>
              <VideoPlayer src={project.video} />
            </div>

            {/* GALLERY */}
            <div className="pp-section">
              <div className="pp-section-label">// Screenshots</div>
              <Gallery images={project.images} />
            </div>

            {/* TABS: Overview / Features / Timeline */}
            <div className="pp-section">
              {/* Tab bar */}
              <div style={{ display:'flex', gap:0, borderBottom:'1px solid rgba(0,245,255,.08)', marginBottom:'1.8rem' }}>
                {TABS.map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      fontFamily: 'Space Mono,monospace', fontSize: '.65rem',
                      letterSpacing: '.18em', textTransform: 'uppercase',
                      padding: '.7rem 1.4rem',
                      color: activeTab === tab ? 'var(--neon-cyan)' : 'var(--text-muted)',
                      borderBottom: activeTab === tab ? '2px solid var(--neon-cyan)' : '2px solid transparent',
                      transition: 'color .2s',
                    }}
                  >
                    // {tab}
                  </button>
                ))}
              </div>

              {/* Overview */}
              {activeTab === 'overview' && (
                <p className="pp-overview" style={{ lineHeight:2 }}>
                  {project.overview}
                </p>
              )}

              {/* Features */}
              {activeTab === 'features' && (
                <ul className="pp-features">
                  {project.features.map((f, i) => (
                    <li key={i} style={{ display:'flex', gap:'.8rem', alignItems:'flex-start', padding:'.75rem 0', borderBottom:'1px solid rgba(0,245,255,.04)' }}>
                      <span style={{ color:'var(--neon-green)', fontFamily:'Space Mono,monospace', fontSize:'.65rem', marginTop:'.1rem', flexShrink:0 }}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span style={{ fontSize:'.88rem', color:'var(--text-muted)', lineHeight:1.6 }}>{f}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Timeline */}
              {activeTab === 'timeline' && (
                <div style={{ paddingTop:'.5rem' }}>
                  {timeline.map((step, i) => (
                    <TimelineStep
                      key={i}
                      num={String(i + 1).padStart(2, '0')}
                      title={step.title}
                      desc={step.desc}
                      last={i === timeline.length - 1}
                    />
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* ── RIGHT SIDEBAR ── */}
          <div className="pp-right">

            {/* Key Features card */}
            <div className="pp-card">
              <div className="pp-card-title">Key Features</div>
              <ul className="pp-features">
                {project.features.map((f, i) => (
                  <li key={i}>
                    <span className="pp-feat-dot">▸</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tools */}
            <div className="pp-card">
              <div className="pp-card-title">Tools & Technologies</div>
              <div className="pp-tools">
                {project.tools.map(t => (
                  <span key={t} className="pp-tool">{t}</span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="pp-card">
              <div className="pp-card-title">Links</div>
              <div className="pp-links-list">
                <a
                  href={project.liveUrl !== '#' ? project.liveUrl : undefined}
                  target="_blank" rel="noreferrer"
                  className={`pp-link-item${!project.liveUrl || project.liveUrl === '#' ? ' disabled' : ''}`}
                >
                  <span className="pp-link-icon">🌐</span>
                  <span>Live Website</span>
                  <span className="pp-link-arrow">→</span>
                </a>
                <a
                  href={project.githubUrl !== '#' ? project.githubUrl : undefined}
                  target="_blank" rel="noreferrer"
                  className={`pp-link-item${!project.githubUrl || project.githubUrl === '#' ? ' disabled' : ''}`}
                >
                  <span className="pp-link-icon">⌥</span>
                  <span>GitHub Repo</span>
                  <span className="pp-link-arrow">→</span>
                </a>
              </div>
            </div>

            {/* Status card */}
            <div className="pp-card" style={{ textAlign:'center' }}>
              <div className="pp-card-title">Project Status</div>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'.6rem', padding:'.6rem 0' }}>
                <span style={{ width:'8px', height:'8px', borderRadius:'50%', background:'var(--neon-green)', boxShadow:'0 0 8px var(--neon-green)', animation:'pulseDot 2s infinite', display:'inline-block' }} />
                <span style={{ fontFamily:'Space Mono,monospace', fontSize:'.7rem', color:'var(--neon-green)', letterSpacing:'.15em', textTransform:'uppercase' }}>
                  {project.status || 'Completed'}
                </span>
              </div>
            </div>

          </div>

        </div>

        {/* ════════════════════════════════
            PREV / NEXT NAV
        ════════════════════════════════ */}
        <div className="pp-nav">
          {prev ? (
            <Link to={`/projects/${prev.slug}`} className="pp-nav-item prev">
              <span className="pp-nav-dir">← Previous</span>
              <span className="pp-nav-name">{prev.title}</span>
            </Link>
          ) : <div />}
          {next ? (
            <Link to={`/projects/${next.slug}`} className="pp-nav-item next">
              <span className="pp-nav-dir">Next →</span>
              <span className="pp-nav-name">{next.title}</span>
            </Link>
          ) : <div />}
        </div>

      </main>

      <Footer />
    </>
  )
}
