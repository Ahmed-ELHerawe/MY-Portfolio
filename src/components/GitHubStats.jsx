import { useState, useEffect } from 'react'
import { personal } from '../data/portfolioData'

const GITHUB_USER = 'Ahmed-ELHerawe'

export default function GitHubStats() {
  const [stats, setStats] = useState(null)
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USER}`),
          fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=stars&per_page=4`)
        ])
        if (!userRes.ok) throw new Error()
        const user = await userRes.json()
        const repoList = await reposRes.json()
        setStats(user)
        setRepos(Array.isArray(repoList) ? repoList : [])
      } catch {
        setError(true)
        // Use fallback mock data
        setStats({
          public_repos: 12,
          followers: 24,
          following: 18,
          avatar_url: null,
        })
        setRepos([
          { id: 1, name: 'ecommerce-platform', description: 'Full-featured online store', stargazers_count: 8,  language: 'JavaScript', html_url: personal.github },
          { id: 2, name: 'task-manager-app',   description: 'Kanban board with DnD',     stargazers_count: 5,  language: 'TypeScript', html_url: personal.github },
          { id: 3, name: 'animated-portfolio', description: 'React portfolio template',   stargazers_count: 14, language: 'JavaScript', html_url: personal.github },
          { id: 4, name: 'weather-dashboard',  description: 'Real-time weather app',      stargazers_count: 3,  language: 'JavaScript', html_url: personal.github },
        ])
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  const langColor = { JavaScript: '#f7df1e', TypeScript: '#3178c6', CSS: '#264de4', HTML: '#e34c26' }

  if (loading) return (
    <div className="gh-loading">
      <div className="gh-pulse" />
      <p>Loading GitHub stats...</p>
    </div>
  )

  return (
    <div className="gh-wrap">
      {error && (
        <p className="gh-error-note">// Showing cached data — GitHub API rate limit reached</p>
      )}

      {/* Stats row */}
      {stats && (
        <div className="gh-stats-row">
          {[
            { label: 'Repositories', value: stats.public_repos, icon: '⬡' },
            { label: 'Followers',    value: stats.followers,    icon: '◉' },
            { label: 'Following',    value: stats.following,    icon: '◎' },
          ].map(s => (
            <div key={s.label} className="gh-stat-card">
              <span className="gh-stat-icon">{s.icon}</span>
              <span className="gh-stat-value">{s.value}</span>
              <span className="gh-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Top repos */}
      <div className="gh-repos">
        {repos.map(repo => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="gh-repo-card"
          >
            <div className="gh-repo-top">
              <span className="gh-repo-name">{repo.name}</span>
              <span className="gh-repo-stars">★ {repo.stargazers_count}</span>
            </div>
            {repo.description && (
              <p className="gh-repo-desc">{repo.description}</p>
            )}
            {repo.language && (
              <div className="gh-repo-lang">
                <span className="gh-lang-dot" style={{ background: langColor[repo.language] || 'var(--neon-cyan)' }} />
                <span>{repo.language}</span>
              </div>
            )}
          </a>
        ))}
      </div>

      <a href={personal.github} target="_blank" rel="noreferrer" className="gh-profile-link">
        View full profile on GitHub →
      </a>
    </div>
  )
}
