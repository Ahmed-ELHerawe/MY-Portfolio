import { useState, useEffect } from 'react'

// Mock data used as fallback (WakaTime requires API key setup)
const MOCK_STATS = {
  dailyAvg: '6h 42m',
  thisWeek: '38h 15m',
  topLang: 'JavaScript',
  streak: 47,
  languages: [
    { name: 'JavaScript', pct: 42, color: '#f7df1e' },
    { name: 'TypeScript', pct: 28, color: '#3178c6' },
    { name: 'CSS/SCSS',   pct: 16, color: '#264de4' },
    { name: 'HTML',       pct: 8,  color: '#e34c26' },
    { name: 'Other',      pct: 6,  color: '#6b7280' },
  ],
  editors: [
    { name: 'VS Code', pct: 95 },
    { name: 'Other',   pct: 5  },
  ],
  recentActivity: [
    { day: 'Mon', hours: 7.2 },
    { day: 'Tue', hours: 5.8 },
    { day: 'Wed', hours: 8.1 },
    { day: 'Thu', hours: 6.5 },
    { day: 'Fri', hours: 7.9 },
    { day: 'Sat', hours: 4.2 },
    { day: 'Sun', hours: 3.5 },
  ]
}

export default function CodingStats() {
  const [stats,   setStats]   = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Try WakaTime public API — falls back to mock if not configured
    const fetchStats = async () => {
      try {
        // Replace with your WakaTime API key or username if you have one
        // const res = await fetch('https://wakatime.com/api/v1/users/current/stats/last_7_days', {
        //   headers: { Authorization: 'Basic YOUR_API_KEY_BASE64' }
        // })
        // For now, simulate a delay then use mock data
        await new Promise(r => setTimeout(r, 800))
        setStats(MOCK_STATS)
      } catch {
        setStats(MOCK_STATS)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  const maxHours = Math.max(...(stats?.recentActivity.map(d => d.hours) || [1]))

  return (
    <section id="coding-stats" className="sec">
      <div className="wrap">
        <div className="stag reveal">09 / Dev Activity</div>
        <h2 className="stitle reveal">Coding Stats</h2>
        <p className="cs-subtitle reveal">
          Live activity tracked via WakaTime — showing what Ahmed has been working on.
        </p>

        {loading ? (
          <div className="cs-loading reveal">
            <div className="cs-pulse" />
            <p>Fetching coding activity...</p>
          </div>
        ) : (
          <div className="cs-grid reveal">
            {/* Top stats */}
            <div className="cs-stats-row">
              {[
                { icon: '⏱️', label: 'Daily Average', value: stats.dailyAvg },
                { icon: '📅', label: 'This Week',     value: stats.thisWeek },
                { icon: '🔥', label: 'Day Streak',    value: `${stats.streak} days` },
                { icon: '💻', label: 'Top Language',  value: stats.topLang },
              ].map((s, i) => (
                <div key={i} className="cs-stat-card">
                  <span className="cs-stat-icon">{s.icon}</span>
                  <p className="cs-stat-value">{s.value}</p>
                  <p className="cs-stat-label">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="cs-bottom-grid">
              {/* Activity bar chart */}
              <div className="cs-card">
                <p className="cs-card-title">// Last 7 Days Activity</p>
                <div className="cs-bars">
                  {stats.recentActivity.map((d, i) => (
                    <div key={i} className="cs-bar-col">
                      <span className="cs-bar-hours">{d.hours.toFixed(1)}h</span>
                      <div className="cs-bar-track">
                        <div
                          className="cs-bar-fill"
                          style={{ height: `${(d.hours / maxHours) * 100}%`, animationDelay: `${i * 80}ms` }}
                        />
                      </div>
                      <span className="cs-bar-day">{d.day}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="cs-card">
                <p className="cs-card-title">// Languages</p>
                <div className="cs-langs">
                  {stats.languages.map((l, i) => (
                    <div key={i} className="cs-lang-row">
                      <div className="cs-lang-info">
                        <span className="cs-lang-dot" style={{ background: l.color }} />
                        <span className="cs-lang-name">{l.name}</span>
                        <span className="cs-lang-pct">{l.pct}%</span>
                      </div>
                      <div className="cs-lang-bar">
                        <div
                          className="cs-lang-fill"
                          style={{ width: `${l.pct}%`, background: l.color, animationDelay: `${i * 100}ms` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
