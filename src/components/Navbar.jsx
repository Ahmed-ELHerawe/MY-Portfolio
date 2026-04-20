import { useState, useEffect } from 'react'
import { personal } from '../data/portfolioData'
import ThemeControls from './ThemeControls'

const links = [
  { href: '#about',          label: 'About',      icon: '◈' },
  { href: '#projects',       label: 'Projects',   icon: '⬡' },
  { href: '#experience',     label: 'Experience', icon: '◎' },
  { href: '#certifications', label: 'Certs',      icon: '✦' },
  { href: '#testimonials',   label: 'Reviews',    icon: '★' },
  { href: '#contact',        label: 'Contact',    icon: '⊕' },
]

export default function Navbar() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      const sections = links.map(l => document.querySelector(l.href))
      const scrollY = window.scrollY + window.innerHeight / 2
      sections.forEach((sec, i) => {
        if (sec && sec.offsetTop <= scrollY) setActive(links[i].href)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav className="navbar">
        <div className="nav-logo">AEH.DEV</div>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={active === l.href ? 'nav-active' : ''}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-right">
          <ThemeControls />
          <div className="nav-status">
            <div className="status-dot" />
            {personal.status}
          </div>
        </div>
      </nav>

      <nav className="bottom-bar">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className={`bottom-bar-item${active === l.href ? ' active' : ''}`}
            onClick={() => setActive(l.href)}
          >
            <span className="bottom-bar-icon">{l.icon}</span>
            <span className="bottom-bar-label">{l.label}</span>
            {active === l.href && <span className="bottom-bar-dot" />}
          </a>
        ))}
      </nav>
    </>
  )
}
