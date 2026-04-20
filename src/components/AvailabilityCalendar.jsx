import { useState } from 'react'

const AVAILABILITY = {
  // Format: 'YYYY-MM-DD': 'available' | 'busy' | 'partial'
  '2025-04-21': 'available', '2025-04-22': 'available', '2025-04-23': 'busy',
  '2025-04-24': 'available', '2025-04-25': 'partial',   '2025-04-26': 'available',
  '2025-04-27': 'available', '2025-04-28': 'available', '2025-04-29': 'available',
  '2025-04-30': 'busy',
  '2025-05-01': 'available', '2025-05-02': 'available', '2025-05-03': 'partial',
  '2025-05-04': 'available', '2025-05-05': 'available', '2025-05-06': 'busy',
  '2025-05-07': 'available', '2025-05-08': 'available', '2025-05-09': 'available',
  '2025-05-10': 'available', '2025-05-11': 'partial',   '2025-05-12': 'available',
  '2025-05-13': 'available', '2025-05-14': 'available', '2025-05-15': 'available',
  '2025-05-16': 'busy',      '2025-05-17': 'available', '2025-05-18': 'available',
  '2025-05-19': 'available', '2025-05-20': 'partial',
}

const MONTHS_EN = ['January','February','March','April','May','June','July','August','September','October','November','December']
const DAYS_EN   = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

export default function AvailabilityCalendar() {
  const today = new Date(2025, 3, 20)
  const [viewing, setViewing] = useState({ year: 2025, month: 3 })

  const { year, month } = viewing
  const firstDay    = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const dateStr = (d) =>
    `${year}-${String(month + 1).padStart(2,'0')}-${String(d).padStart(2,'0')}`

  const statusColor = { available: '#00ff88', busy: '#ff2244', partial: '#f97316' }
  const statusLabel = { available: 'Available', busy: 'Busy', partial: 'Partially Available' }

  const prev = () => setViewing(v => v.month === 0 ? { year: v.year - 1, month: 11 } : { ...v, month: v.month - 1 })
  const next = () => setViewing(v => v.month === 11 ? { year: v.year + 1, month: 0 } : { ...v, month: v.month + 1 })

  const availableCount = Object.entries(AVAILABILITY)
    .filter(([k, v]) => k.startsWith(`${year}-${String(month+1).padStart(2,'0')}`) && v === 'available')
    .length

  return (
    <div className="avail-cal">
      {/* Header */}
      <div className="avail-header">
        <button className="avail-nav" onClick={prev}>←</button>
        <div className="avail-month-info">
          <p className="avail-month-name">{MONTHS_EN[month]} {year}</p>
          <p className="avail-month-sub">{availableCount} days available this month</p>
        </div>
        <button className="avail-nav" onClick={next}>→</button>
      </div>

      {/* Day labels */}
      <div className="avail-days-header">
        {DAYS_EN.map(d => <span key={d} className="avail-day-label">{d}</span>)}
      </div>

      {/* Grid */}
      <div className="avail-grid">
        {Array.from({ length: firstDay }).map((_, i) => <div key={`e${i}`} />)}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const d    = i + 1
          const key  = dateStr(d)
          const stat = AVAILABILITY[key]
          const isPast = new Date(year, month, d) < today
          return (
            <div
              key={d}
              className={`avail-day ${stat || ''} ${isPast ? 'past' : ''}`}
              title={stat ? statusLabel[stat] : 'No data'}
              style={stat && !isPast ? { boxShadow: `0 0 6px ${statusColor[stat]}22` } : {}}
            >
              <span className="avail-day-num">{d}</span>
              {stat && !isPast && (
                <span className="avail-day-dot" style={{ background: statusColor[stat] }} />
              )}
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="avail-legend">
        {Object.entries(statusLabel).map(([k, v]) => (
          <span key={k} className="avail-legend-item">
            <span className="avail-legend-dot" style={{ background: statusColor[k] }} />
            {v}
          </span>
        ))}
      </div>

      {/* CTA */}
      <a href="#contact" className="avail-cta">
        Book a slot →
      </a>
    </div>
  )
}
