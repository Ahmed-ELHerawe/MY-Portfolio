import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export const NEON_COLORS = [
  { label: 'Cyan',    value: '#00f5ff', glow: 'rgba(0,245,255,'   },
  { label: 'Green',   value: '#00ff88', glow: 'rgba(0,255,136,'   },
  { label: 'Purple',  value: '#bf00ff', glow: 'rgba(191,0,255,'   },
  { label: 'Pink',    value: '#ff00aa', glow: 'rgba(255,0,170,'   },
  { label: 'Orange',  value: '#ff6600', glow: 'rgba(255,102,0,'   },
  { label: 'Yellow',  value: '#ffe600', glow: 'rgba(255,230,0,'   },
  { label: 'Red',     value: '#ff2244', glow: 'rgba(255,34,68,'   },
  { label: 'White',   value: '#e8f4f8', glow: 'rgba(232,244,248,' },
]

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(true)
  const [neonColor, setNeonColor] = useState(NEON_COLORS[0])

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-theme')
    const savedNeon = localStorage.getItem('portfolio-neon')
    if (saved) setIsDark(saved === 'dark')
    if (savedNeon) {
      const found = NEON_COLORS.find(c => c.value === savedNeon)
      if (found) setNeonColor(found)
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light')

    if (isDark) {
      root.style.setProperty('--dark-bg',   '#020408')
      root.style.setProperty('--dark-card', '#0d1520')
      root.style.setProperty('--text-primary', '#e8f4f8')
      root.style.setProperty('--text-muted',   '#5a7a8a')
      root.style.setProperty('--grid-color', 'rgba(0, 245, 255, 0.04)')
      root.setAttribute('data-theme', 'dark')
    } else {
      root.style.setProperty('--dark-bg',   '#f0f4f8')
      root.style.setProperty('--dark-card', '#ffffff')
      root.style.setProperty('--text-primary', '#0d1520')
      root.style.setProperty('--text-muted',   '#5a7080')
      root.style.setProperty('--grid-color', 'rgba(0, 100, 180, 0.05)')
      root.setAttribute('data-theme', 'light')
    }
  }, [isDark])

  useEffect(() => {
    const root = document.documentElement
    localStorage.setItem('portfolio-neon', neonColor.value)
    root.style.setProperty('--neon-cyan', neonColor.value)
    root.style.setProperty('--neon-primary', neonColor.value)
    // update grid color glow
    root.style.setProperty('--grid-color', `${neonColor.glow}0.04)`)
    // dots stay fixed cyan color for visibility
  }, [neonColor])

  const toggleTheme = () => setIsDark(p => !p)

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, neonColor, setNeonColor, NEON_COLORS }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
