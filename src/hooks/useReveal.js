import { useEffect } from 'react'

export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('visible')
              // animate skill bars
              entry.target.querySelectorAll('.sk-fill').forEach((bar) => {
                bar.style.transform = `scaleX(${bar.dataset.w})`
              })
            }, i * 80)
          }
        })
      },
      { threshold: 0.15 }
    )

    const elements = document.querySelectorAll('.reveal, .t-item')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}
