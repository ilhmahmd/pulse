import { useInView } from '../hooks/useInView'

const testimonials = [
  { name: 'Rizky Mahendra', text: "It's minimal, but not limited. It gives me exactly what I need — heart rate, activity, and sleep — without adding unnecessary features.", color: '#c8b89a' },
  { name: 'Nadya Putri', text: "What I like most is how it fits into my routine. I don't need to adjust anything. I just wear it, and everything is tracked consistently in the background.", color: '#9ab0c8' },
  { name: 'Ardi Pratama', text: "I've tried several wearables, but most of them feel overwhelming. PulseBand is different. The data is clear, and I can understand it instantly without overthinking.", color: '#a8c8a0' },
  { name: 'Kevin Santoso', text: 'Most devices try to do too much. This one focuses on the essentials. No notifications, no distractions — just useful information when I need it.', color: '#c8a09a' },
  { name: 'Sari Dewi', text: "The battery life is incredible. I forget I'm even wearing a tracker — until I glance down and see exactly how my body's doing.", color: '#b0a8c8' },
  { name: 'Budi Hartono', text: "Clean design, clean data. It doesn't try to gamify my health. It just tells me what I need to know in the simplest way possible.", color: '#c8c0a0' },
]

function TestimonialCard({ name, text, color }) {
  return (
    <div style={{
      background: '#f2f2f2', borderRadius: 18, padding: '24px',
      width: 320, flexShrink: 0, marginRight: 18,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          background: `${color}55`, border: `2px solid ${color}88`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 700, fontSize: 16, color: '#555',
        }}>{name[0]}</div>
        <span style={{ fontWeight: 600, fontSize: 14 }}>{name}</span>
      </div>
      <p style={{ fontSize: 13, color: '#666', lineHeight: 1.7 }}>{text}</p>
    </div>
  )
}

export default function Testimonials() {
  const [ref, inView] = useInView()
  const row1 = [...testimonials, ...testimonials]
  const row2 = [...testimonials.slice(3), ...testimonials.slice(0, 3), ...testimonials.slice(3), ...testimonials.slice(0, 3)]

  return (
    <section style={{ padding: '110px 0', background: '#fff', overflow: 'hidden' }}>
      <div ref={ref} style={{ textAlign: 'center', marginBottom: 56, padding: '0 48px' }}>
        <span style={{ background: '#f0f0f0', borderRadius: 999, padding: '5px 14px', fontSize: 12, color: '#666' }}>
          Feedback
        </span>
        <h2 style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: 'clamp(32px,4.5vw,58px)',
          marginTop: 18, fontWeight: 400,
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.7s 0.1s, transform 0.7s 0.1s',
        }}>
          User perspective
        </h2>
        <p style={{ fontSize: 14, color: '#888', marginTop: 10, opacity: inView ? 1 : 0, transition: 'opacity 0.7s 0.2s' }}>
          Experiences from daily use.
        </p>
      </div>

      <div style={{ overflow: 'hidden', marginBottom: 18 }}>
        <div className="marquee-left" style={{ display: 'flex', width: 'max-content' }}>
          {row1.map((t, i) => <TestimonialCard key={i} {...t} />)}
        </div>
      </div>

      <div style={{ overflow: 'hidden' }}>
        <div className="marquee-right" style={{ display: 'flex', width: 'max-content' }}>
          {row2.map((t, i) => <TestimonialCard key={i} {...t} />)}
        </div>
      </div>
    </section>
  )
}
