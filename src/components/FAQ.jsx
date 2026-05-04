import { useState } from 'react'
import { useInView } from '../hooks/useInView'

const faqs = [
  { q: 'Does pulseband require daily charging?', a: 'No. PulseBand is designed for multi-day use on a single charge, depending on usage patterns.' },
  { q: 'What does PulseBand track?', a: 'PulseBand tracks heart rate, daily steps, sleep quality, and activity levels — continuously and without manual input.' },
  { q: 'Is it necessary to interact with the device?', a: 'No interaction required. PulseBand runs passively in the background and syncs your data automatically.' },
  { q: 'Can I view my data anytime?', a: 'Yes. All your health data is available in the companion app at any time, organized clearly for quick review.' },
  { q: 'Does it send notifications like a smartwatch?', a: 'No. PulseBand is intentionally distraction-free. It focuses solely on health data, not notifications.' },
]

export default function FAQ() {
  const [open, setOpen] = useState(0)
  const [ref, inView] = useInView()

  return (
    <section id="support" style={{ padding: '110px 48px', background: '#f8f8f8' }}>
      <div ref={ref} style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 80, alignItems: 'start' }}>
        {/* Left */}
        <div style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(28px)',
          transition: 'opacity 0.7s, transform 0.7s',
        }}>
          <span style={{ background: '#eee', borderRadius: 999, padding: '5px 14px', fontSize: 12, color: '#666' }}>
            Support
          </span>
          <h2 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 'clamp(28px,3.8vw,50px)',
            marginTop: 18, fontWeight: 400, lineHeight: 1.1,
          }}>
            Frequently<br />asked
          </h2>
          <p style={{ fontSize: 14, color: '#888', marginTop: 14, lineHeight: 1.7 }}>
            Clear answers to common questions.
          </p>
        </div>

        {/* Accordion */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              onClick={() => setOpen(open === i ? -1 : i)}
              style={{
                background: '#eeeeee', borderRadius: 14, overflow: 'hidden', cursor: 'pointer',
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(24px)',
                transition: `opacity 0.6s ${i * 0.08}s, transform 0.6s ${i * 0.08}s`,
              }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 22px' }}>
                <span style={{ fontWeight: 500, fontSize: 14, paddingRight: 16 }}>{faq.q}</span>
                <div style={{
                  width: 30, height: 30, borderRadius: 7, flexShrink: 0,
                  background: open === i ? '#111' : 'transparent',
                  border: open === i ? 'none' : '1.5px solid #ccc',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.3s',
                }}>
                  <span style={{ color: open === i ? '#fff' : '#888', fontSize: 17, lineHeight: 1 }}>
                    {open === i ? '−' : '+'}
                  </span>
                </div>
              </div>
              <div style={{ maxHeight: open === i ? 120 : 0, overflow: 'hidden', transition: 'max-height 0.4s ease' }}>
                <p style={{ padding: '0 22px 18px', fontSize: 13, color: '#777', lineHeight: 1.7 }}>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
