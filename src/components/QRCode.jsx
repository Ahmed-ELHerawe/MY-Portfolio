import { useState, useEffect, useRef } from 'react'

// Pure JS QR code generator (no external lib needed for simple URLs)
function generateQRDataURL(text, size = 200) {
  // We'll use a public QR API as fallback since implementing full QR from scratch is complex
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}&bgcolor=0d1520&color=00f5ff&qzone=2&format=png`
}

export default function QRCode({ url, title }) {
  const [show, setShow] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const qrUrl = generateQRDataURL(url === '#' ? window.location.origin : url)

  return (
    <div className="qr-wrap">
      <button
        className="qr-btn"
        onClick={() => setShow(p => !p)}
        title="Open on mobile"
      >
        <QRIcon />
        <span>QR</span>
      </button>

      {show && (
        <div className="qr-popup">
          <p className="qr-popup-title">Scan to open on mobile</p>
          <div className="qr-img-wrap">
            {!loaded && <div className="qr-loading">Loading QR...</div>}
            <img
              src={qrUrl}
              alt={`QR code for ${title}`}
              className={`qr-img ${loaded ? 'loaded' : ''}`}
              onLoad={() => setLoaded(true)}
              onError={() => setLoaded(true)}
            />
          </div>
          <p className="qr-popup-url">{url === '#' ? 'Demo URL' : url}</p>
          <button className="qr-close-btn" onClick={() => setShow(false)}>✕ Close</button>
        </div>
      )}
      {show && <div className="qr-backdrop" onClick={() => setShow(false)} />}
    </div>
  )
}

function QRIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
      <rect x="3" y="14" width="7" height="7"/>
      <rect x="14" y="14" width="3" height="3"/><rect x="18" y="14" width="3" height="3"/>
      <rect x="14" y="18" width="3" height="3"/><rect x="18" y="18" width="3" height="3"/>
    </svg>
  )
}
