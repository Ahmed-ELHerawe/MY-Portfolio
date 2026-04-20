import { useState, useEffect } from 'react'

const testimonials = [
  {
    name: 'Sarah M.',
    role: 'Product Manager',
    company: 'TechCorp',
    avatar: 'SM',
    text: 'Ahmed delivered an exceptional e-commerce platform ahead of schedule. His attention to detail in UI/UX and performance optimization was impressive. The animations he crafted were smooth and the code was clean.',
    rating: 5,
  },
  {
    name: 'Omar K.',
    role: 'CTO',
    company: 'StartupXYZ',
    avatar: 'OK',
    text: "Working with Ahmed was a pleasure. He translated our Figma designs into pixel-perfect React components with great performance. Highly recommended for any frontend project.",
    rating: 5,
  },
  {
    name: 'Lena H.',
    role: 'UI Designer',
    company: 'DesignStudio',
    avatar: 'LH',
    text: 'Ahmed is the rare developer who truly understands design. He preserved every detail from my mockups and even suggested improvements that made the final product better than what I envisioned.',
    rating: 5,
  },
  {
    name: 'Karim T.',
    role: 'Freelance Client',
    company: 'E-Commerce Business',
    avatar: 'KT',
    text: 'Our online store went from zero to launch in 3 weeks. Ahmed handled everything — architecture, responsive design, cart logic, and deployment. Sales increased by 40% after launch.',
    rating: 5,
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)

  const go = (idx) => {
    if (animating) return
    setAnimating(true)
    setTimeout(() => {
      setCurrent(idx)
      setAnimating(false)
    }, 300)
  }

  useEffect(() => {
    const timer = setInterval(() => go((current + 1) % testimonials.length), 5000)
    return () => clearInterval(timer)
  }, [current])

  const t = testimonials[current]

  return (
    <section id="testimonials" className="sec">
      <div className="wrap">
        <div className="stag reveal">05 / Testimonials</div>
        <h2 className="stitle reveal">What Clients Say</h2>

        <div className="testi-wrap reveal">
          {/* Main card */}
          <div className={`testi-card ${animating ? 'testi-fade' : ''}`}>
            <div className="testi-quote">"</div>
            <p className="testi-text">{t.text}</p>
            <div className="testi-stars">
              {'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}
            </div>
            <div className="testi-author">
              <div className="testi-avatar">{t.avatar}</div>
              <div>
                <p className="testi-name">{t.name}</p>
                <p className="testi-role">{t.role} · {t.company}</p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="testi-controls">
            <button
              className="testi-arrow"
              onClick={() => go((current - 1 + testimonials.length) % testimonials.length)}
            >←</button>

            <div className="testi-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`testi-dot ${i === current ? 'active' : ''}`}
                  onClick={() => go(i)}
                />
              ))}
            </div>

            <button
              className="testi-arrow"
              onClick={() => go((current + 1) % testimonials.length)}
            >→</button>
          </div>

          {/* Thumbnails */}
          <div className="testi-thumbs">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`testi-thumb ${i === current ? 'active' : ''}`}
                onClick={() => go(i)}
              >
                <div className="testi-thumb-avatar">{t.avatar}</div>
                <div>
                  <p className="testi-thumb-name">{t.name}</p>
                  <p className="testi-thumb-company">{t.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
