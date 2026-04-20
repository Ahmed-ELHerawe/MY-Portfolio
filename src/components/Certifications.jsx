import { certifications } from '../data/portfolioData'

export default function Certifications() {
  return (
    <section id="certifications" className="sec">
      <div className="wrap">
        <div className="stag reveal">05 / Certifications</div>
        <h2 className="stitle reveal">Education</h2>

        <div className="certs-grid">
          {certifications.map((c, i) => (
            <div className="cert-card reveal" key={i}>
              <div className="cert-ico">{c.icon}</div>
              <div>
                <div className="cert-name">{c.name}</div>
                <div className="cert-iss">{c.issuer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
