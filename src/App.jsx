import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider }        from './context/ThemeContext'
import { ToastProvider }        from './context/ToastContext'
import { SoundProvider }        from './context/SoundContext'
import { TransitionProvider }   from './components/PageTransition'
import Cursor                   from './components/Cursor'
import Particles                from './components/Particles'
import CommandPalette           from './components/CommandPalette'
import ReadingProgress          from './components/ReadingProgress'
import AIChatWidget             from './components/AIChatWidget'
import EasterEgg                from './components/EasterEgg'
import AmbientMode              from './components/AmbientMode'
import MusicPlayer              from './components/MusicPlayer'
import HomePage                 from './pages/HomePage'
import ProjectPage              from './pages/ProjectPage'

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <SoundProvider>
          <BrowserRouter>
            <TransitionProvider>
              <Cursor />
              <Particles />
              <CommandPalette />
              <ReadingProgress />
              <AIChatWidget />
              <EasterEgg />
              <AmbientMode />
              <MusicPlayer />
              <div className="orb orb1" />
              <div className="orb orb2" />
              <Routes>
                <Route path="/"               element={<HomePage />} />
                <Route path="/projects/:slug" element={<ProjectPage />} />
              </Routes>
            </TransitionProvider>
          </BrowserRouter>
        </SoundProvider>
      </ToastProvider>
    </ThemeProvider>
  )
}
