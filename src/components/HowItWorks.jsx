import { useState, useEffect, useRef } from 'react'
import { useInView } from '../hooks/useInView'

const steps = [
  { icon: '⌀', title: 'Wear it', desc: 'Place PulseBand on your wrist. No setup required.', bg: 'linear-gradient(135deg,#8fb0a0,#5a8a70)' },
  { icon: '〜', title: 'Data is captured', desc: 'Sensors monitor heart rate, movement, and sleep — continuously.', bg: 'linear-gradient(135deg,#7a9ab0,#4a6a8a)' },
  { icon: '▐▌', title: 'Data is processed', desc: 'Information is structured into clear, readable patterns.', bg: 'linear-gradient(135deg,#9a8ab0,#6a5a8a)' },
  { icon: '✓', title: 'Insight are delivered', desc: 'View your data instantly. No interpretation needed.', bg: 'linear-gradient(135deg,#b09a7a,#8a6a5a)' },
]

export default function HowItWorks() {
  const sectionRef = useRef(null)
  const [activeStep, setActiveStep] = useState(0)
  const [ref, inView] = useInView()

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current
      if (!section) return
      const rect = section.getBoundingClientRect()
      const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.5 - rect.top) / rect.height))
      setActiveStep(Math.min(steps.length - 1, Math.floor(progress * steps.length)))
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section id="how" ref={sectionRef} style={{ padding: '110px 48px', background: '#f8f8f8' }}>
      <div ref={ref} style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <span style={{ background: '#efefef', borderRadius: 999, padding: '5px 14px', fontSize: 12, color: '#666' }}>
            Process
          </span>
          <h2 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 'clamp(32px,4.5vw,58px)',
            marginTop: 18, fontWeight: 400,
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.7s 0.1s, transform 0.7s 0.1s',
          }}>
            How it works
          </h2>
          <p style={{ fontSize: 14, color: '#777', marginTop: 12, opacity: inView ? 1 : 0, transition: 'opacity 0.7s 0.2s' }}>
            PulseBand captures, processes, and presents your health data — continuously and clearly.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 72, alignItems: 'center' }}>
          {/* Left image */}
          <div style={{
            borderRadius: 22, overflow: 'hidden', aspectRatio: '4/5',
            background: steps[activeStep].bg,
            transition: 'background 0.7s ease',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative',
          }}>
            <div style={{ opacity: 0.35 }}>
              <svg viewBox="0 0 340 240" width="260" height="190">
                <rect x="125" y="12" width="90" height="48" rx="15" fill="#fff" />
                <rect x="106" y="52" width="128" height="138" rx="30" fill="#f0f0f0" />
                <rect x="125" y="172" width="90" height="48" rx="15" fill="#fff" />
                <rect x="120" y="68" width="100" height="100" rx="20" fill="#ddd" />
                <text x="134" y="110" fill="#666" fontSize="26" fontWeight="700" fontFamily="monospace">72</text>
              </svg>
            </div>
            <div style={{
              position: 'absolute', bottom: 20, left: 20,
              background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)',
              borderRadius: 10, padding: '8px 14px', color: '#fff', fontSize: 12, fontWeight: 500,
            }}>
              Step {activeStep + 1} of {steps.length}
            </div>
          </div>

          {/* Right steps */}
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: 20, top: 8, bottom: 8, width: 1, background: '#e0e0e0' }} />
            {steps.map((step, i) => (
              <div key={i} style={{
                display: 'flex', gap: 22, marginBottom: 32, position: 'relative',
                opacity: activeStep === i ? 1 : 0.38,
                transition: 'opacity 0.4s ease',
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
                  border: activeStep === i ? 'none' : '1.5px solid #ddd',
                  background: activeStep === i ? '#111' : '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, color: activeStep === i ? '#fff' : '#aaa',
                  transition: 'all 0.4s ease', zIndex: 1,
                }}>{step.icon}</div>
                <div style={{ paddingTop: 7 }}>
                  <div style={{
                    fontWeight: 600, fontSize: 16,
                    fontFamily: activeStep === i ? "'DM Serif Display', serif" : "'DM Sans', sans-serif",
                    color: activeStep === i ? '#111' : '#aaa',
                    transition: 'color 0.4s',
                  }}>{step.title}</div>
                  <div style={{ fontSize: 13, color: '#999', marginTop: 5, lineHeight: 1.6 }}>{step.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
