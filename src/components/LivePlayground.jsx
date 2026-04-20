import { useState, useRef, useEffect } from 'react'

const EXAMPLES = [
  {
    label: 'Hello World',
    code: `function App() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      background: '#020408',
      fontFamily: 'monospace'
    }}>
      <h1 style={{ color: '#00f5ff', textShadow: '0 0 20px #00f5ff' }}>
        Hello, World! 👋
      </h1>
    </div>
  )
}`
  },
  {
    label: 'Counter',
    code: `function App() {
  const [count, setCount] = React.useState(0)
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center',
      justifyContent:'center', height:'100vh', background:'#020408', gap:'1rem' }}>
      <p style={{ color:'#00f5ff', fontFamily:'monospace', fontSize:'4rem',
        fontWeight:900, textShadow:'0 0 30px #00f5ff' }}>{count}</p>
      <div style={{ display:'flex', gap:'1rem' }}>
        <button onClick={() => setCount(c => c - 1)}
          style={{ padding:'.6rem 1.5rem', background:'transparent',
            border:'1px solid #00f5ff', color:'#00f5ff',
            fontFamily:'monospace', cursor:'pointer', fontSize:'1rem' }}>−</button>
        <button onClick={() => setCount(c => c + 1)}
          style={{ padding:'.6rem 1.5rem', background:'#00f5ff',
            border:'none', color:'#020408',
            fontFamily:'monospace', cursor:'pointer', fontSize:'1rem', fontWeight:900 }}>+</button>
      </div>
    </div>
  )
}`
  },
  {
    label: 'Color Picker',
    code: `function App() {
  const [color, setColor] = React.useState('#00f5ff')
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center',
      justifyContent:'center', height:'100vh', background:'#020408', gap:'2rem' }}>
      <div style={{ width:120, height:120, borderRadius:'50%', background:color,
        boxShadow:\`0 0 40px \${color}\`, transition:'all .3s' }} />
      <input type="color" value={color} onChange={e => setColor(e.target.value)}
        style={{ width:60, height:40, cursor:'pointer', background:'transparent', border:'none' }} />
      <p style={{ color:'#e8f4f8', fontFamily:'monospace', fontSize:'.9rem' }}>{color}</p>
    </div>
  )
}`
  },
  {
    label: 'Neon Clock',
    code: `function App() {
  const [time, setTime] = React.useState(new Date())
  React.useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  const pad = n => String(n).padStart(2,'0')
  return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center',
      height:'100vh', background:'#020408' }}>
      <div style={{ fontFamily:'monospace', fontSize:'4rem', fontWeight:900,
        color:'#00f5ff', textShadow:'0 0 30px #00f5ff, 0 0 60px rgba(0,245,255,.3)',
        letterSpacing:'.1em' }}>
        {pad(time.getHours())}:{pad(time.getMinutes())}:{pad(time.getSeconds())}
      </div>
    </div>
  )
}`
  },
]

export default function LivePlayground() {
  const [code, setCode]       = useState(EXAMPLES[0].code)
  const [output, setOutput]   = useState('')
  const [error, setError]     = useState('')
  const [active, setActive]   = useState(0)
  const [running, setRunning] = useState(false)
  const iframeRef = useRef(null)

  const run = () => {
    setRunning(true)
    setError('')
    try {
      const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>*{margin:0;padding:0;box-sizing:border-box;} body{overflow:hidden;}</style>
</head>
<body>
  <div id="root"></div>
  <script type="text/babel">
    ${code}
    ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App))
  </script>
</body>
</html>`
      if (iframeRef.current) {
        iframeRef.current.srcdoc = html
      }
    } catch (e) {
      setError(e.message)
    }
    setTimeout(() => setRunning(false), 500)
  }

  useEffect(() => { run() }, [])

  const loadExample = (i) => {
    setActive(i)
    setCode(EXAMPLES[i].code)
    setTimeout(run, 50)
  }

  return (
    <section id="playground" className="sec">
      <div className="wrap">
        <div className="stag reveal">08 / Playground</div>
        <h2 className="stitle reveal">Live Code Editor</h2>
        <p className="pg-subtitle reveal">
          Write React code and see it run instantly — no setup needed.
        </p>

        {/* Example buttons */}
        <div className="pg-examples reveal">
          {EXAMPLES.map((ex, i) => (
            <button key={i} className={`pg-example-btn ${i === active ? 'active' : ''}`}
              onClick={() => loadExample(i)}>
              {ex.label}
            </button>
          ))}
        </div>

        <div className="pg-grid reveal">
          {/* Editor */}
          <div className="pg-editor-wrap">
            <div className="pg-editor-header">
              <span className="pg-dot red" /><span className="pg-dot yellow" /><span className="pg-dot green" />
              <span className="pg-file">App.jsx</span>
              <button className="pg-run-btn" onClick={run} disabled={running}>
                {running ? '⟳ Running...' : '▶ Run'}
              </button>
            </div>
            <textarea
              className="pg-editor"
              value={code}
              onChange={e => setCode(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Tab') { e.preventDefault(); const s=e.target.selectionStart; const v=code; setCode(v.slice(0,s)+'  '+v.slice(s)); setTimeout(()=>{ e.target.selectionStart=e.target.selectionEnd=s+2 },0) }
                if ((e.ctrlKey||e.metaKey) && e.key==='Enter') run()
              }}
              spellCheck={false}
              autoComplete="off"
              autoCorrect="off"
            />
            <div className="pg-editor-footer">
              <span>Ctrl+Enter to run</span>
              <span>{code.split('\n').length} lines</span>
            </div>
            {error && <div className="pg-error">✕ {error}</div>}
          </div>

          {/* Preview */}
          <div className="pg-preview-wrap">
            <div className="pg-preview-header">
              <span className="pg-preview-label">// Preview</span>
              <div className="pg-preview-dots">
                <span /><span /><span />
              </div>
            </div>
            <iframe
              ref={iframeRef}
              className="pg-iframe"
              sandbox="allow-scripts"
              title="Live preview"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
