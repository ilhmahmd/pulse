import { useState } from 'react'
import { useInView } from '../hooks/useInView'

const images = [
  {
    label: 'Ergonomic Strap Design',
    sublabel: 'Crafted for all-day comfort and durability',
    color: 'linear-gradient(135deg,#b8cdb0,#7aa070)',
    bg: 'linear-gradient(135deg,#aaa 0%,#777 100%)',
  },
  {
    label: 'Advanced Optical Sensor',
    sublabel: 'Precision health monitoring at your wrist',
    color: 'linear-gradient(135deg,#3a5a3a,#6a9a5a)',
    bg: 'linear-gradient(135deg,#999 0%,#666 100%)',
  },
  {
    label: 'Curved AMOLED Display',
    sublabel: 'Vivid, always-on clarity in every light',
    color: 'linear-gradient(135deg,#556,#889)',
    bg: 'linear-gradient(135deg,#aaa 0%,#888 100%)',
  },
]

export default function ProductGallery() {
  const [hovered, setHovered] = useState(null)
  const [ref, inView] = useInView()

  return (
    <section id="products" style={{ padding: '110px 48px', background: '#fff' }}>
      <div ref={ref} style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <span style={{ background: '#f0f0f0', borderRadius: 999, padding: '5px 14px', fontSize: 12, color: '#666' }}>
            Product
          </span>
          <h2 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 'clamp(32px, 4.5vw, 58px)',
            marginTop: 18, fontWeight: 400,
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.7s 0.1s, transform 0.7s 0.1s',
          }}>
            Designed for clarity
          </h2>
          <p style={{
            fontSize: 14, color: '#777', marginTop: 12,
            maxWidth: 480, margin: '12px auto 0',
            opacity: inView ? 1 : 0,
            transition: 'opacity 0.7s 0.2s',
          }}>
            PulseBand combines advanced technology with a minimal form to deliver essential health data — clearly and continuously.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18 }}>
          {images.map((img, i) => (
            <div
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                borderRadius: 18, overflow: 'hidden',
                aspectRatio: '4/3', position: 'relative',
                cursor: 'pointer',
                background: img.bg,
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(32px)',
                transition: `opacity 0.65s ${i * 0.12}s, transform 0.65s ${i * 0.12}s`,
              }}>
              {/* Color overlay */}
              <div style={{
                position: 'absolute', inset: 0,
                background: img.color,
                opacity: hovered === i ? 1 : 0,
                transition: 'opacity 0.5s',
              }} />
              {/* Placeholder icon */}
              <div style={{
                position: 'absolute', inset: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                filter: hovered === i ? 'grayscale(0%) brightness(1)' : 'grayscale(100%) brightness(1.1)',
                transition: 'filter 0.5s',
              }}>
                <svg viewBox="0 0 200 160" width="140" height="110" opacity="0.3">
                  <rect x="70" y="6" width="60" height="30" rx="10" fill="#fff" />
                  <rect x="56" y="32" width="88" height="90" rx="20" fill="#fff" />
                  <rect x="70" y="110" width="60" height="30" rx="10" fill="#fff" />
                  <rect x="64" y="42" width="72" height="72" rx="14" fill="#ccc" />
                </svg>
              </div>
              {/* Label */}
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                padding: '18px',
                background: 'linear-gradient(to top, rgba(0,0,0,0.65), transparent)',
                opacity: hovered === i ? 1 : 0,
                transform: hovered === i ? 'translateY(0)' : 'translateY(6px)',
                transition: 'opacity 0.35s, transform 0.35s',
                textAlign: 'center',
              }}>
                <div style={{ color: '#fff', fontWeight: 600, fontSize: 14 }}>{img.label}</div>
                <div style={{ color: 'rgba(255,255,255,0.68)', fontSize: 11, marginTop: 3 }}>{img.sublabel}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
