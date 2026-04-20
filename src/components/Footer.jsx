import VisitorCounter from './VisitorCounter'
import ShareButton from './ShareButton'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">AEH.DEV</div>
      <div className="footer-center">Ahmed EL-Herawe · Frontend Developer · 2025</div>
      <div className="footer-right">
        <VisitorCounter />
        <ShareButton />
      </div>
    </footer>
  )
}
