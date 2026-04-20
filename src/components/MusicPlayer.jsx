import { useState, useRef, useEffect } from 'react'

// ── Real device sounds via Web Audio API ──
// Each "track" uses a different instrument-like synthesis patch
const TRACKS = [
  { title: 'Lo-Fi Study',   artist: 'Ambient', color: '#00f5ff', src: '/sounds/lofi.mp3' },
  { title: 'Deep Focus',    artist: 'Chill',   color: '#00ff88', src: '/sounds/deepfocus.mp3' },
  { title: 'Night Coding',  artist: 'Lo-Fi',   color: '#bf00ff', src: '/sounds/nightcoding.mp3' },
]

// ── Drum machine using AudioBuffer (real percussive clicks/noise) ──
function createDrumBuffer(ctx, type) {
  const len = ctx.sampleRate * 0.15
  const buf = ctx.createBuffer(1, len, ctx.sampleRate)
  const data = buf.getChannelData(0)
  if (type === 'kick') {
    for (let i = 0; i < len; i++) {
      const t = i / ctx.sampleRate
      data[i] = Math.sin(2 * Math.PI * (120 * Math.exp(-t * 40)) * t) * Math.exp(-t * 20)
    }
  } else if (type === 'snare') {
    for (let i = 0; i < len; i++) {
      const t = i / ctx.sampleRate
      data[i] = (Math.random() * 2 - 1) * Math.exp(-t * 30) * 0.6
             + Math.sin(2 * Math.PI * 200 * t) * Math.exp(-t * 40) * 0.4
    }
  } else if (type === 'hihat') {
    for (let i = 0; i < len * 0.3; i++) {
      const t = i / ctx.sampleRate
      data[i] = (Math.random() * 2 - 1) * Math.exp(-t * 80) * 0.4
    }
  }
  return buf
}

// ── Piano-like note using AudioBuffer ──
function createNoteBuffer(ctx, freq, duration = 0.6) {
  const len = Math.floor(ctx.sampleRate * duration)
  const buf = ctx.createBuffer(1, len, ctx.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < len; i++) {
    const t = i / ctx.sampleRate
    const env = Math.exp(-t * 3.5)
    // Fundamental + harmonics = piano-like timbre
    data[i] = env * (
      Math.sin(2 * Math.PI * freq * t)         * 0.5  +
      Math.sin(2 * Math.PI * freq * 2 * t)     * 0.25 +
      Math.sin(2 * Math.PI * freq * 3 * t)     * 0.12 +
      Math.sin(2 * Math.PI * freq * 4 * t)     * 0.06 +
      (Math.random() * 2 - 1)                  * 0.015
    ) * 0.18
  }
  return buf
}

// ── Bass note using AudioBuffer ──
function createBassBuffer(ctx, freq, duration = 0.5) {
  const len = Math.floor(ctx.sampleRate * duration)
  const buf = ctx.createBuffer(1, len, ctx.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < len; i++) {
    const t = i / ctx.sampleRate
    const env = Math.exp(-t * 4)
    data[i] = env * (
      Math.sin(2 * Math.PI * freq * t)       * 0.6 +
      Math.sin(2 * Math.PI * freq * 2 * t)   * 0.3 +
      // Slight saturation/warmth
      Math.tanh(Math.sin(2 * Math.PI * freq * t) * 3) * 0.1
    ) * 0.22
  }
  return buf
}

function playBuffer(ctx, buf, when, dest, vol = 1) {
  const src = ctx.createBufferSource()
  const gain = ctx.createGain()
  gain.gain.value = vol
  src.buffer = buf
  src.connect(gain)
  gain.connect(dest)
  src.start(when)
}

// ── Track beat patterns ──
// Track 0: Lo-fi piano chord loop (C maj pentatonic)
// Track 1: Deep focus minimal bass + hihat
// Track 2: Night coding minor vibes (Am)

const PATTERNS = {
  0: { // Lo-fi — gentle piano + kick
    bpm: 72,
    notes:  [
      { step: 0,  freq: 261.63, dur: 0.8, vol: 0.9  }, // C4
      { step: 2,  freq: 329.63, dur: 0.6, vol: 0.7  }, // E4
      { step: 4,  freq: 392.00, dur: 0.6, vol: 0.8  }, // G4
      { step: 6,  freq: 523.25, dur: 0.9, vol: 0.7  }, // C5
      { step: 8,  freq: 392.00, dur: 0.6, vol: 0.6  }, // G4
      { step: 10, freq: 349.23, dur: 0.8, vol: 0.7  }, // F4
      { step: 12, freq: 293.66, dur: 0.6, vol: 0.8  }, // D4
      { step: 14, freq: 261.63, dur: 0.9, vol: 0.9  }, // C4
    ],
    bass:   [
      { step: 0,  freq: 65.41,  dur: 0.5 },
      { step: 8,  freq: 87.31,  dur: 0.5 },
    ],
    drums:  [
      { step: 0,  type: 'kick'  },
      { step: 4,  type: 'snare' },
      { step: 8,  type: 'kick'  },
      { step: 10, type: 'kick'  },
      { step: 12, type: 'snare' },
      { step: 1,  type: 'hihat' },
      { step: 3,  type: 'hihat' },
      { step: 5,  type: 'hihat' },
      { step: 7,  type: 'hihat' },
      { step: 9,  type: 'hihat' },
      { step: 11, type: 'hihat' },
      { step: 13, type: 'hihat' },
      { step: 15, type: 'hihat' },
    ],
    steps: 16,
  },
  1: { // Deep focus — minimal bass + sparse hihat
    bpm: 85,
    notes:  [
      { step: 0,  freq: 220.00, dur: 1.2, vol: 0.5  }, // A3 soft
      { step: 6,  freq: 246.94, dur: 0.8, vol: 0.4  }, // B3
      { step: 10, freq: 261.63, dur: 1.0, vol: 0.5  }, // C4
      { step: 14, freq: 220.00, dur: 0.8, vol: 0.4  }, // A3
    ],
    bass:   [
      { step: 0,  freq: 55.00,  dur: 0.6 },
      { step: 6,  freq: 61.74,  dur: 0.6 },
      { step: 10, freq: 65.41,  dur: 0.6 },
    ],
    drums: [
      { step: 0,  type: 'kick'  },
      { step: 8,  type: 'kick'  },
      { step: 4,  type: 'snare' },
      { step: 12, type: 'snare' },
      { step: 2,  type: 'hihat' },
      { step: 6,  type: 'hihat' },
      { step: 10, type: 'hihat' },
      { step: 14, type: 'hihat' },
    ],
    steps: 16,
  },
  2: { // Night coding — Am minor moody
    bpm: 65,
    notes:  [
      { step: 0,  freq: 220.00, dur: 0.9, vol: 0.8  }, // A3
      { step: 3,  freq: 261.63, dur: 0.7, vol: 0.6  }, // C4
      { step: 6,  freq: 293.66, dur: 0.7, vol: 0.7  }, // D4
      { step: 9,  freq: 329.63, dur: 0.8, vol: 0.7  }, // E4
      { step: 12, freq: 293.66, dur: 0.6, vol: 0.6  }, // D4
      { step: 15, freq: 261.63, dur: 0.9, vol: 0.7  }, // C4
    ],
    bass:   [
      { step: 0,  freq: 55.00,  dur: 0.7 },
      { step: 8,  freq: 73.42,  dur: 0.7 },
    ],
    drums:  [
      { step: 0,  type: 'kick'  },
      { step: 6,  type: 'kick'  },
      { step: 4,  type: 'snare' },
      { step: 12, type: 'snare' },
      { step: 2,  type: 'hihat' },
      { step: 8,  type: 'hihat' },
      { step: 14, type: 'hihat' },
    ],
    steps: 16,
  },
}

export default function MusicPlayer() {
  const [playing,  setPlaying]  = useState(false)
  const [track,    setTrack]    = useState(0)
  const [expanded, setExpanded] = useState(false)
  const [bars,     setBars]     = useState(Array(12).fill(4))

  const ctxRef      = useRef(null)
  const loopRef     = useRef(null)
  const animRef     = useRef(null)
  const stepRef     = useRef(0)
  const masterRef   = useRef(null)

  const getCtx = () => {
    if (!ctxRef.current) {
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)()
    }
    if (ctxRef.current.state === 'suspended') ctxRef.current.resume()
    return ctxRef.current
  }

  const startLoop = (trackIdx) => {
    const ctx = getCtx()
    const pat = PATTERNS[trackIdx]
    const stepDur = 60 / pat.bpm / 4  // 16th note duration in seconds

    // Master gain
    const master = ctx.createGain()
    master.gain.setValueAtTime(0.0, ctx.currentTime)
    master.gain.linearRampToValueAtTime(0.85, ctx.currentTime + 0.6)
    master.connect(ctx.destination)
    masterRef.current = master

    // Light reverb via convolver simulation (delay feedback)
    const delay = ctx.createDelay(0.4)
    const delayGain = ctx.createGain()
    delay.delayTime.value = 0.18
    delayGain.gain.value  = 0.18
    delay.connect(delayGain)
    delayGain.connect(delay)
    delayGain.connect(master)

    // Low-pass filter for warmth
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 3200
    lp.connect(master)
    lp.connect(delay)

    stepRef.current = 0
    let nextNoteTime = ctx.currentTime + 0.05

    const tick = () => {
      const step = stepRef.current
      const now  = ctx.currentTime

      if (nextNoteTime < now + 0.1) {
        const when = nextNoteTime

        // Notes (piano)
        pat.notes.filter(n => n.step === step % pat.steps).forEach(n => {
          const buf = createNoteBuffer(ctx, n.freq, n.dur)
          playBuffer(ctx, buf, when, lp, n.vol)
        })

        // Bass
        pat.bass.filter(b => b.step === step % pat.steps).forEach(b => {
          const buf = createBassBuffer(ctx, b.freq, b.dur)
          playBuffer(ctx, buf, when, lp, 1.0)
        })

        // Drums
        pat.drums.filter(d => d.step === step % pat.steps).forEach(d => {
          const buf = createDrumBuffer(ctx, d.type)
          const vol = d.type === 'kick' ? 1.1 : d.type === 'snare' ? 0.85 : 0.45
          playBuffer(ctx, buf, when, master, vol)
        })

        stepRef.current = (step + 1) % (pat.steps * 4)
        nextNoteTime += stepDur
      }
      loopRef.current = setTimeout(tick, 10)
    }
    tick()

    // Animate bars
    const animateBars = () => {
      setBars(prev => prev.map((v, i) =>
        Math.max(2, Math.min(22, v + (Math.random() * 7 - 3.2)))
      ))
      animRef.current = requestAnimationFrame(animateBars)
    }
    animateBars()
  }

  const stopLoop = () => {
    clearTimeout(loopRef.current)
    cancelAnimationFrame(animRef.current)
    if (masterRef.current) {
      try {
        masterRef.current.gain.linearRampToValueAtTime(0, ctxRef.current.currentTime + 0.3)
      } catch {}
    }
    setBars(Array(12).fill(4))
  }

  const toggle = () => {
    if (playing) { stopLoop(); setPlaying(false) }
    else         { startLoop(track); setPlaying(true) }
  }

  const nextTrack = () => {
    const next = (track + 1) % TRACKS.length
    setTrack(next)
    if (playing) { stopLoop(); setTimeout(() => startLoop(next), 350) }
  }

  useEffect(() => () => stopLoop(), [])

  const t = TRACKS[track]

  return (
    <div className={`music-player ${expanded ? 'expanded' : ''}`}>
      <div className="mp-bar">
        <button className="mp-expand" onClick={() => setExpanded(p => !p)} title="Music player">
          🎵
        </button>

        {expanded && (
          <>
            <div className="mp-visualizer">
              {bars.map((h, i) => (
                <div
                  key={i}
                  className="mp-bar-viz"
                  style={{
                    height: `${playing ? h : 3}px`,
                    background: playing ? t.color : 'rgba(255,255,255,.2)',
                    boxShadow: playing ? `0 0 4px ${t.color}` : 'none',
                    transition: playing ? 'height .08s ease' : 'height .3s ease',
                  }}
                />
              ))}
            </div>

            <div className="mp-info">
              <p className="mp-title" style={{ color: t.color }}>{t.title}</p>
              <p className="mp-artist">{t.artist}</p>
            </div>

            <div className="mp-controls">
              <button className="mp-btn" onClick={nextTrack} title="Next">⟩</button>
              <button
                className={`mp-play ${playing ? 'playing' : ''}`}
                onClick={toggle}
                style={{
                  borderColor: t.color,
                  color:       playing ? '#020408' : t.color,
                  background:  playing ? t.color   : 'transparent',
                  boxShadow:   playing ? `0 0 12px ${t.color}` : 'none',
                }}
              >
                {playing ? '⏸' : '▶'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
