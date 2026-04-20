import { useState, useEffect, createContext, useContext } from 'react'
import { useLocation } from 'react-router-dom'

const TransitionContext = createContext()

export function TransitionProvider({ children }) {
  const [phase,    setPhase]    = useState('idle') // idle | enter | exit
  const [visible,  setVisible]  = useState(false)
  const location = useLocation()

  useEffect(() => {
    // On every route change: show curtain, then hide
    setVisible(true)
    setPhase('enter')
    const t1 = setTimeout(() => setPhase('exit'), 400)
    const t2 = setTimeout(() => { setVisible(false); setPhase('idle') }, 900)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [location.pathname])

  return (
    <TransitionContext.Provider value={{ phase }}>
      {children}
      {visible && (
        <div className={`page-transition ${phase}`}>
          <div className="pt-curtain pt-curtain-1" />
          <div className="pt-curtain pt-curtain-2" />
          <div className="pt-logo">AEH.DEV</div>
        </div>
      )}
    </TransitionContext.Provider>
  )
}

export const useTransition = () => useContext(TransitionContext)
