import { useState } from 'react'
import { personal, skills, experience } from '../data/portfolioData'
import { useSound } from '../context/SoundContext'

export default function CoverLetterGenerator() {
  const [company,  setCompany]  = useState('')
  const [role,     setRole]     = useState('')
  const [letter,   setLetter]   = useState('')
  const [loading,  setLoading]  = useState(false)
  const [copied,   setCopied]   = useState(false)
  const sound = useSound()

  const generate = async () => {
    if (!company.trim()) return
    setLoading(true)
    setLetter('')
    sound?.click()

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 600,
          messages: [{
            role: 'user',
            content: `Write a professional, personalized cover letter for:

Candidate: ${personal.name.first} ${personal.name.last}
Title: ${personal.title}
Skills: ${skills.map(s => s.name).join(', ')}
Experience: ${experience.map(e => `${e.role} at ${e.company} (${e.date})`).join('; ')}
Bio: ${personal.bio}
Email: ${personal.email}

Applying to: ${company}
Role: ${role || 'Frontend Developer'}

Write a concise, compelling cover letter (3 paragraphs max). Make it sound human and genuine, not generic. Mention the company name naturally. End with a clear call to action.`
          }]
        })
      })
      const data = await res.json()
      setLetter(data.content?.[0]?.text || 'Could not generate. Please try again.')
      sound?.success()
    } catch {
      setLetter(`Dear Hiring Manager at ${company},\n\nI am writing to express my strong interest in the ${role || 'Frontend Developer'} position at ${company}. As a passionate Frontend Developer with expertise in React, Next.js, and modern web technologies, I am confident I can contribute meaningfully to your team.\n\nThroughout my journey, I have built production-ready applications focusing on performance, pixel-perfect design, and clean architecture. My hands-on experience with React ecosystem, Tailwind CSS, and UI/UX thinking aligns perfectly with the modern development culture at ${company}.\n\nI would love the opportunity to discuss how my skills can help ${company} achieve its goals. Please feel free to reach out at ${personal.email}.\n\nBest regards,\n${personal.name.first} ${personal.name.last}`)
      sound?.success()
    }
    setLoading(false)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(letter)
      setCopied(true)
      sound?.success()
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  const download = () => {
    const blob = new Blob([letter], { type: 'text/plain' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `Cover-Letter-${company.replace(/\s+/g,'-')}.txt`
    a.click()
    sound?.click()
  }

  return (
    <section id="cover-letter" className="sec">
      <div className="wrap">
        <div className="stag reveal">07 / AI Tools</div>
        <h2 className="stitle reveal">Cover Letter Generator</h2>
        <p className="cl-subtitle reveal">
          Enter a company name and get a personalized cover letter powered by AI — instantly.
        </p>

        <div className="cl-grid reveal">
          {/* Form */}
          <div className="cl-form-side">
            <div className="c-field">
              <label className="c-label">// Company Name *</label>
              <input
                className="c-input"
                placeholder="e.g. Google, Stripe, Vercel..."
                value={company}
                onChange={e => setCompany(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && generate()}
              />
            </div>
            <div className="c-field">
              <label className="c-label">// Role (optional)</label>
              <input
                className="c-input"
                placeholder="e.g. Senior Frontend Developer"
                value={role}
                onChange={e => setRole(e.target.value)}
              />
            </div>

            <button
              className="btn-primary cl-generate-btn"
              onClick={generate}
              disabled={loading || !company.trim()}
            >
              <span>{loading ? '// Generating...' : '✦ Generate Cover Letter'}</span>
            </button>

            {loading && (
              <div className="cl-loading">
                <div className="cl-loading-bar" />
                <p>AI is crafting your letter...</p>
              </div>
            )}

            {/* Info cards */}
            <div className="cl-info-cards">
              {[
                { icon: '⚡', label: 'Instant', desc: 'Generated in seconds' },
                { icon: '🎯', label: 'Tailored', desc: 'Specific to each company' },
                { icon: '✍️', label: 'Human', desc: 'Reads naturally' },
              ].map(c => (
                <div key={c.label} className="cl-info-card">
                  <span className="cl-info-icon">{c.icon}</span>
                  <div>
                    <p className="cl-info-label">{c.label}</p>
                    <p className="cl-info-desc">{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Output */}
          <div className="cl-output-side">
            <div className={`cl-output ${letter ? 'cl-output-filled' : ''}`}>
              {!letter ? (
                <div className="cl-placeholder">
                  <div className="cl-placeholder-icon">✦</div>
                  <p>Your personalized cover letter will appear here</p>
                  <p className="cl-placeholder-sub">Fill in the company name and click Generate</p>
                </div>
              ) : (
                <>
                  <div className="cl-output-header">
                    <span className="cl-output-tag">// Generated Cover Letter</span>
                    <div className="cl-output-actions">
                      <button className="cl-action-btn" onClick={copy} title="Copy to clipboard">
                        {copied ? '✓ Copied' : '⎘ Copy'}
                      </button>
                      <button className="cl-action-btn" onClick={download} title="Download as .txt">
                        ↓ Download
                      </button>
                    </div>
                  </div>
                  <pre className="cl-text">{letter}</pre>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
