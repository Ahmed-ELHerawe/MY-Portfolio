import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

export default function ThemeControls() {
  const { isDark, toggleTheme, neonColor, setNeonColor, NEON_COLORS } = useTheme()
  const [showPicker, setShowPicker] = useState(false)

  return (
    <div className="theme-controls">
      {/* Dark/Light Toggle */}
      <button
        className="theme-toggle"
        onClick={toggleTheme}
        title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        aria-label="Toggle theme"
      >
        <span className="theme-toggle-track">
          <span className="theme-toggle-thumb">
            {isDark ? '◐' : '○'}
          </span>
        </span>
        <span className="theme-toggle-label">
          {isDark ? 'DARK' : 'LIGHT'}
        </span>
      </button>

      {/* Color Picker */}
      <div className="color-picker-wrap">
        <button
          className="color-picker-btn"
          onClick={() => setShowPicker(p => !p)}
          title="Change neon color"
          style={{ '--btn-color': neonColor.value }}
        >
          <span className="cp-dot" style={{ background: neonColor.value, boxShadow: `0 0 8px ${neonColor.value}` }} />
          <span className="cp-label">COLOR</span>
        </button>

        {showPicker && (
          <div className="color-palette">
            <p className="cp-title">NEON COLOR</p>
            <div className="cp-swatches">
              {NEON_COLORS.map(c => (
                <button
                  key={c.value}
                  className={`cp-swatch ${neonColor.value === c.value ? 'active' : ''}`}
                  style={{ background: c.value, boxShadow: neonColor.value === c.value ? `0 0 12px ${c.value}` : 'none' }}
                  onClick={() => { setNeonColor(c); setShowPicker(false) }}
                  title={c.label}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
