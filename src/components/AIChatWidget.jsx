import { useState, useRef, useEffect } from 'react'
import { personal, skills, projects, experience, certifications } from '../data/portfolioData'
import { useSound } from '../context/SoundContext'

const SYSTEM = `You are an AI assistant representing ${personal.name.first} ${personal.name.last}, a ${personal.title}.
Answer questions about Ahmed naturally, as if you are his personal assistant. Be friendly, professional, and concise (max 3 sentences).

Key facts:
- Bio: ${personal.bio}
- Skills: ${skills.map(s => s.name).join(', ')}
- Projects: ${projects.map(p => p.title).join(', ')}
- Experience: ${experience.map(e => `${e.role} at ${e.company}`).join('; ')}
- Certifications: ${certifications.map(c => c.name).join(', ')}
- Email: ${personal.email}
- GitHub: ${personal.github}
- LinkedIn: ${personal.linkedin}
- Status: ${personal.status}

If asked about hiring, always express enthusiasm and direct them to the Contact section.
If asked something you don't know about Ahmed, say you're not sure but suggest contacting Ahmed directly.`

const SUGGESTIONS = [
  "What are Ahmed's main skills?",
  "Tell me about his projects",
  "Is he available for work?",
  "What's his experience?",
  "How can I contact him?",
]

export default function AIChatWidget() {
  const [open,     setOpen]     = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: `Hi! 👋 I'm Ahmed's AI assistant. Ask me anything about his skills, projects, or availability!` }
  ])
  const [input,   setInput]   = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)
  const sound = useSound()

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = async (text) => {
    const msg = text || input.trim()
    if (!msg || loading) return
    setInput('')
    sound?.click()
    const next = [...messages, { role: 'user', content: msg }]
    setMessages(next)
    setLoading(true)

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 300,
          system: SYSTEM,
          messages: next.map(m => ({ role: m.role, content: m.content }))
        })
      })
      const data = await res.json()
      const reply = data.content?.[0]?.text || "I couldn't fetch a response right now. Please contact Ahmed directly!"
      setMessages(p => [...p, { role: 'assistant', content: reply }])
      sound?.success()
    } catch {
      setMessages(p => [...p, { role: 'assistant', content: `I'm having trouble connecting right now. You can reach Ahmed at ${personal.email} 📧` }])
    }
    setLoading(false)
  }

  return (
    <>
      {/* Floating button */}
      <button
        className={`chat-fab ${open ? 'chat-fab-open' : ''}`}
        onClick={() => { setOpen(p => !p); sound?.click() }}
        title="Chat with Ahmed's AI"
      >
        {open ? '✕' : '◉'}
        {!open && <span className="chat-fab-pulse" />}
      </button>

      {/* Chat window */}
      {open && (
        <div className="chat-window">
          {/* Header */}
          <div className="chat-header">
            <div className="chat-header-avatar">AEH</div>
            <div>
              <p className="chat-header-name">Ahmed's AI Assistant</p>
              <p className="chat-header-status">
                <span className="chat-online-dot" /> Online
              </p>
            </div>
            <button className="chat-close" onClick={() => setOpen(false)}>✕</button>
          </div>

          {/* Messages */}
          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.role === 'user' ? 'chat-msg-user' : 'chat-msg-bot'}`}>
                {m.role === 'assistant' && <div className="chat-bot-avatar">AI</div>}
                <div className="chat-bubble">{m.content}</div>
              </div>
            ))}
            {loading && (
              <div className="chat-msg chat-msg-bot">
                <div className="chat-bot-avatar">AI</div>
                <div className="chat-bubble chat-typing">
                  <span /><span /><span />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Suggestions */}
          {messages.length <= 1 && (
            <div className="chat-suggestions">
              {SUGGESTIONS.map((s, i) => (
                <button key={i} className="chat-suggestion" onClick={() => send(s)}>
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="chat-input-row">
            <input
              className="chat-input"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Ask me anything..."
              disabled={loading}
            />
            <button
              className="chat-send"
              onClick={() => send()}
              disabled={loading || !input.trim()}
            >→</button>
          </div>
        </div>
      )}
    </>
  )
}
