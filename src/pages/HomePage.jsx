import Navbar               from '../components/Navbar'
import Hero                 from '../components/Hero'
import About                from '../components/About'
import Projects             from '../components/Projects'
import Experience           from '../components/Experience'
import Certifications       from '../components/Certifications'
import Testimonials         from '../components/Testimonials'
import BuildInPublic        from '../components/BuildInPublic'
import CodingStats          from '../components/CodingStats'
import HireMeScore          from '../components/HireMeScore'
import AvailabilityCalendar from '../components/AvailabilityCalendar'
import LivePlayground       from '../components/LivePlayground'
import CoverLetterGenerator from '../components/CoverLetterGenerator'
import Contact              from '../components/Contact'
import Footer               from '../components/Footer'
import { useReveal }        from '../hooks/useReveal'
import { useEffect }        from 'react'
import { useSound }         from '../context/SoundContext'

export default function HomePage() {
  useReveal()
  const sound = useSound()
  useEffect(() => { sound?.pageEnter() }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Certifications />
        <Testimonials />
        <BuildInPublic />
        <CodingStats />

        {/* Hire Me Score + Availability side by side */}
        <section className="sec">
          <div className="wrap">
            <div className="stag reveal">11 / Let's Work Together</div>
            <h2 className="stitle reveal">Find Your Match</h2>
            <div className="hire-grid reveal">
              <HireMeScore />
              <AvailabilityCalendar />
            </div>
          </div>
        </section>

        <LivePlayground />
        <CoverLetterGenerator />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
