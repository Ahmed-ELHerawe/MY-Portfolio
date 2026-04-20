import { useState, useEffect, useRef } from 'react'
import { personal } from '../data/portfolioData'

const COMMANDS = [
  { id: 'about',    label: 'Go to About',          icon: '◈', type: 'nav',    action: () => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }) },
  { id: 'projects', label: 'Go to Projects',        icon: '⬡', type: 'nav',    action: () => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) },
  { id: 'exp',      label: 'Go to Experience',      icon: '◎', type: 'nav',    action: () => document.querySelector('#experience')?.scrollIntoView({ behavior: 'smooth' }) },
  { id: 'certs',    label: 'Go to Certifications',  icon: '✦', type: 'nav',    action: () => document.querySelector('#certifications')?.scrollIntoView({ behavior: 'smooth' }) },
  { id: 'contact',  label: 'Go to Contact',         icon: '⊕', type: 'nav',    action: () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) },
  { id: 'email',    label: `Email ${personal.email}`,icon: '✉', type: 'link',   action: () => window.open(`mailto:${personal.email}`) },
  { id: 'github',   label: 'Open GitHub',           icon: '⌥', type: 'link',   action: () => window.open(personal.github, '_blank') },
  { id: 'linkedin', label: 'Open LinkedIn',         icon: '⌘', type: 'link',   action: () => window.open(personal.linkedin, '_blank') },
  { id: 'top',      label: 'Scroll to Top',         icon: '↑', type: 'action', action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
  { id: 'cv',       label: 'Download CV',           icon: '↓', type: 'action', action: () => { const a = document.createElement('a'); a.href='/cv.pdf'; a.download='Ahmed-EL-Herawe-CV.pdf'; a.click() } },
]

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef = useRef(null)

  const filtered = query
    ? COMMANDS.filter(c => c.label.toLowerCase().includes(query.toLowerCase()))
    : COMMANDS

  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setOpen(p => !p)
        setQuery('')
        setSelected(0)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50)
  }, [open])

  const handleKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelected(p => Math.min(p + 1, filtered.length - 1)) }
    if (e.key === 'ArrowUp')   { e.preventDefault(); setSelected(p => Math.max(p - 1, 0)) }
    if (e.key === 'Enter' && filtered[selected]) { filtered[selected].action(); setOpen(false) }
  }

  const typeColor = { nav: 'var(--neon-cyan)', link: 'var(--neon-green)', action: 'var(--neon-purple)' }

  if (!open) return (
    <div className="cmd-hint" onClick={() => setOpen(true)} title="Open command palette">
      <span className="cmd-hint-key">CTRL</span>
      <span className="cmd-hint-plus">+</span>
      <span className="cmd-hint-key">K</span>
    </div>
  )

  return (
    <div className="cmd-overlay" onClick={() => setOpen(false)}>
      <div className="cmd-modal" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="cmd-header">
          <span className="cmd-search-icon">⌕</span>
          <input
            ref={inputRef}
            className="cmd-input"
            placeholder="Type a command..."
            value={query}
            onChange={e => { setQuery(e.target.value); setSelected(0) }}
            onKeyDown={handleKey}
          />
          <span className="cmd-esc" onClick={() => setOpen(false)}>ESC</span>
        </div>

        {/* Results */}
        <div className="cmd-results">
          {filtered.length === 0 ? (
            <div className="cmd-empty">No commands found</div>
          ) : filtered.map((cmd, i) => (
            <div
              key={cmd.id}
              className={`cmd-item ${i === selected ? 'cmd-item-active' : ''}`}
              onClick={() => { cmd.action(); setOpen(false) }}
              onMouseEnter={() => setSelected(i)}
            >
              <span className="cmd-item-icon" style={{ color: typeColor[cmd.type] }}>{cmd.icon}</span>
              <span className="cmd-item-label">{cmd.label}</span>
              <span className="cmd-item-type" style={{ color: typeColor[cmd.type] }}>{cmd.type}</span>
              {i === selected && <span className="cmd-item-enter">↵</span>}
            </div>
          ))}
        </div>

        <div className="cmd-footer">
          <span>↑↓ navigate</span>
          <span>↵ select</span>
          <span>ESC close</span>
        </div>
      </div>
    </div>
  )
}
