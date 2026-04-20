import { useCallback, useRef, useEffect } from 'react'

// ── Tiny Web Audio synth — no external files needed ──
function createAudioCtx() {
  if (typeof window === 'undefined') return null
  return new (window.AudioContext || window.webkitAudioContext)()
}

function playTone(ctx, { freq = 440, type = 'sine', duration = 0.08, volume = 0.12, attack = 0.005, decay = 0.07 } = {}) {
  if (!ctx) return
  try {
    const osc   = ctx.createOscillator()
    const gain  = ctx.createGain()
    const now   = ctx.currentTime
    osc.type    = type
    osc.frequency.setValueAtTime(freq, now)
    osc.frequency.exponentialRampToValueAtTime(freq * 0.8, now + duration)
    gain.gain.setValueAtTime(0, now)
    gain.gain.linearRampToValueAtTime(volume, now + attack)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + attack + decay)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + attack + decay + 0.01)
  } catch (_) {}
}

export function useSounds() {
  const ctxRef  = useRef(null)
  const enabled = useRef(true)

  // Lazy-init AudioContext on first user gesture
  const init = useCallback(() => {
    if (!ctxRef.current) ctxRef.current = createAudioCtx()
    if (ctxRef.current?.state === 'suspended') ctxRef.current.resume()
  }, [])

  useEffect(() => {
    window.addEventListener('click', init, { once: true })
    return () => window.removeEventListener('click', init)
  }, [init])

  const hover = useCallback(() => {
    if (!enabled.current) return
    playTone(ctxRef.current, { freq: 880, type: 'sine', duration: 0.06, volume: 0.06, attack: 0.002, decay: 0.05 })
  }, [])

  const click = useCallback(() => {
    if (!enabled.current) return
    playTone(ctxRef.current, { freq: 1200, type: 'triangle', duration: 0.1, volume: 0.1, attack: 0.002, decay: 0.09 })
  }, [])

  const success = useCallback(() => {
    if (!enabled.current) return
    const ctx = ctxRef.current
    if (!ctx) return
    // Play a little success chord sequence
    setTimeout(() => playTone(ctx, { freq: 523, type: 'sine', volume: 0.08, decay: 0.15 }), 0)
    setTimeout(() => playTone(ctx, { freq: 659, type: 'sine', volume: 0.08, decay: 0.15 }), 80)
    setTimeout(() => playTone(ctx, { freq: 784, type: 'sine', volume: 0.1,  decay: 0.25 }), 160)
  }, [])

  const error = useCallback(() => {
    if (!enabled.current) return
    playTone(ctxRef.current, { freq: 200, type: 'sawtooth', volume: 0.08, decay: 0.15 })
  }, [])

  const pageEnter = useCallback(() => {
    if (!enabled.current) return
    const ctx = ctxRef.current
    if (!ctx) return
    playTone(ctx, { freq: 440, type: 'sine', volume: 0.05, decay: 0.3 })
  }, [])

  const toggle = useCallback(() => {
    enabled.current = !enabled.current
    return enabled.current
  }, [])

  return { hover, click, success, error, pageEnter, toggle, isEnabled: () => enabled.current }
}
