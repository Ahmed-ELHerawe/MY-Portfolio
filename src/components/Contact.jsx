import { useState } from 'react'
import { personal } from '../data/portfolioData'
import { useToast } from '../context/ToastContext'
import MagneticButton from './MagneticButton'

export default function Contact() {
  const { addToast } = useToast()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      addToast({ message: 'Please fill in all fields.', type: 'error' })
      return
    }
    setSending(true)
    // Simulate sending
    await new Promise(r => setTimeout(r, 1500))
    setSending(false)
    setForm({ name: '', email: '', message: '' })
    addToast({ message: `Message sent! I'll get back to you soon ✓`, type: 'success' })
  }

  return (
    <section id="contact" className="sec contact-section">
      <div className="wrap">
        <div className="contact-inner">
          <h2 className="c-title reveal">
            Let's Build<br />
            <span className="glow">Together</span>
          </h2>

          <p className="c-desc reveal">
            Open to frontend roles, freelance projects, and collaborations.
            If you're building something great — I want to be part of it.
          </p>

          {/* Contact Form */}
          <form className="c-form reveal" onSubmit={handleSubmit}>
            <div className="c-form-row">
              <div className="c-field">
                <label className="c-label">// Name</label>
                <input
                  className="c-input"
                  placeholder="Your name"
                  value={form.name}
                  onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                />
              </div>
              <div className="c-field">
                <label className="c-label">// Email</label>
                <input
                  className="c-input"
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                />
              </div>
            </div>
            <div className="c-field">
              <label className="c-label">// Message</label>
              <textarea
                className="c-input c-textarea"
                placeholder="Tell me about your project..."
                rows={4}
                value={form.message}
                onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
              />
            </div>
            <MagneticButton className="btn-primary c-submit" onClick={handleSubmit}>
              <span>{sending ? '// Sending...' : '// Send Message →'}</span>
            </MagneticButton>
          </form>

          <div className="c-links reveal">
            <a href={`mailto:${personal.email}`} className="c-link pri">
              {personal.email}
            </a>
            <a href={personal.github} target="_blank" rel="noreferrer" className="c-link">
              GitHub
            </a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="c-link">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
