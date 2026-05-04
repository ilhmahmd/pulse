import { useInView } from '../hooks/useInView'
import BandSVG from './BandSVG'

const cards = [
  { icon: '☑', title: 'Essential Tracking', desc: 'Only the data you need, nothing more' },
  { icon: '〜', title: 'Continous Monitoring', desc: 'Always active. No interruptions.' },
  { icon: '⊞', title: 'Clear Insight', desc: 'Data structured for immediate understanding.' },
  { icon: '⌀', title: 'Minimal Form', desc: 'Lightweight design. Built to stay unnoticed.' },
]

function PrincipleCard({ icon, title, desc, delay, inView }) {
  return (
    <div style={{
      background: '#efefef', borderRadius: 18, padding: '26px 22px',
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(28px)',
      transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
    }}>
      <div style={{ fontSize: 20, marginBottom: 24 }}>{icon}</div>
      <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 7 }}>{title}</div>
      <div style={{ fontSize: 13, color: '#777', lineHeight: 1.6 }}>{desc}</div>
    </div>
  )
}

export default function CorePrinciples() {
  const [ref, inView] = useInView()

  return (
    <section id="principles" style={{ padding: '110px 48px', background: '#f8f8f8' }}>
      <div ref={ref} style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <span style={{ background: '#efefef', borderRadius: 999, padding: '5px 14px', fontSize: 12, color: '#666' }}>
            Core Principles
          </span>
          <h2 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 'clamp(32px, 4.5vw, 58px)',
            marginTop: 18, fontWeight: 400,
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.7s 0.1s, transform 0.7s 0.1s',
          }}>
            Essential, by design
          </h2>
          <p style={{
            fontSize: 14, color: '#777', marginTop: 12,
            opacity: inView ? 1 : 0, transition: 'opacity 0.7s 0.2s',
          }}>
            PulseBand focuses on what matters. Each function is reduced to its most useful form.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 20, alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <PrincipleCard {...cards[0]} delay={0.05} inView={inView} />
            <PrincipleCard {...cards[1]} delay={0.15} inView={inView} />
          </div>

          <div style={{
            padding: '0 20px',
            opacity: inView ? 1 : 0,
            transform: inView ? 'scale(1)' : 'scale(0.92)',
            transition: 'opacity 0.8s 0.1s, transform 0.8s 0.1s',
          }}>
            <BandSVG width={300} height={210} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <PrincipleCard {...cards[2]} delay={0.2} inView={inView} />
            <PrincipleCard {...cards[3]} delay={0.3} inView={inView} />
          </div>
        </div>
      </div>
    </section>
  )
}
