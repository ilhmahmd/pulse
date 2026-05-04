import { useInView } from '../hooks/useInView'
import BandSVG from './BandSVG'

export default function CTA() {
  const [ref, inView] = useInView()

  return (
    <section style={{ padding: '40px 48px' }}>
      <div ref={ref} style={{
        maxWidth: 1100, margin: '0 auto',
        background: 'linear-gradient(135deg,#181818 0%,#272727 60%,#0f0f0f 100%)',
        borderRadius: 28, padding: '68px 72px',
        display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center',
        position: 'relative', overflow: 'hidden',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(32px)',
        transition: 'opacity 0.8s, transform 0.8s',
      }}>
        {/* Glow effects */}
        <div style={{
          position: 'absolute', top: -70, right: 110,
          width: 280, height: 280, borderRadius: '50%',
          background: 'radial-gradient(circle,rgba(255,255,255,0.055) 0%,transparent 70%)',
        }} />

        {/* Text side */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 'clamp(28px,3.8vw,50px)',
            color: '#fff', fontWeight: 400, marginBottom: 18,
          }}>
            Begin with clarity
          </h2>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: 1.75, maxWidth: 360, marginBottom: 36 }}>
            Understand your health through structured, continuous data — without unnecessary complexity.
          </p>
          <button
            style={{
              background: '#fff', color: '#111', border: 'none',
              borderRadius: 999, padding: '13px 26px', fontSize: 14, fontWeight: 500,
              transition: 'transform 0.2s, background 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.background = '#eee' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.background = '#fff' }}>
            Get Pulseband
          </button>
        </div>

        {/* Floating band */}
        <div style={{ display: 'flex', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
          <div className="float-band">
            <BandSVG dark width={340} height={240} />
          </div>
        </div>
      </div>
    </section>
  )
}
