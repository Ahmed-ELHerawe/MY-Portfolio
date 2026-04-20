import { experience } from '../data/portfolioData'

export default function Experience() {
  return (
    <section id="experience" className="sec">
      <div className="wrap">
        <div className="stag reveal">04 / Experience</div>
        <h2 className="stitle reveal">Journey</h2>

        <div className="timeline">
          {experience.map((item, i) => (
            <div className="t-item" key={i}>
              <div className="t-dot" />
              <div className="t-date">{item.date}</div>
              <div className="t-role">{item.role}</div>
              <div className="t-co">{item.company}</div>
              <div className="t-desc">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
