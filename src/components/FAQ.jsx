import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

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
    <section id="support" style={{ 
      padding: '120px 24px', 
      background: '#fff', // Latar belakang putih sesuai request
      fontFamily: '"Google Sans", sans-serif' 
    }}>
      <div ref={ref} style={{ 
        maxWidth: 1100, 
        margin: '0 auto', 
        display: 'grid', 
        gridTemplateColumns: '1fr 1.6fr', 
        gap: '80px', 
        alignItems: 'start' 
      }}>
        
        {/* Left Side: Header */}
        <div style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(24px)',
          transition: 'all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)',
        }}>
          <span style={{ 
            background: '#f5f5f7', 
            borderRadius: 999, 
            padding: '6px 16px', 
            fontSize: 12, 
            color: '#111',
            fontWeight: 500,
            letterSpacing: '0.05em'
          }}>
            Support
          </span>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 52px)',
            marginTop: 20, 
            fontWeight: 600, 
            lineHeight: 1.1,
            color: '#111',
            letterSpacing: '-0.03em'
          }}>
            Frequently<br />asked
          </h2>
          <p style={{ 
            fontSize: 16, 
            color: '#666', 
            marginTop: 16, 
            lineHeight: 1.6,
            maxWidth: '300px'
          }}>
            Clear answers to common questions about PulseBand.
          </p>
        </div>

        {/* Accordion Side */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                onClick={() => setOpen(isOpen ? -1 : i)}
                style={{
                  background: '#f5f5f7', // Warna card sama dengan testimoni
                  borderRadius: 20, 
                  overflow: 'hidden', 
                  cursor: 'pointer',
                  border: '1px solid #efefef',
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateY(0)' : 'translateY(20px)',
                  transition: `all 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) ${i * 0.1}s`,
                }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  padding: '24px 28px' 
                }}>
                  <span style={{ 
                    fontWeight: 500, 
                    fontSize: '16px', 
                    color: '#111',
                    letterSpacing: '-0.01em'
                  }}>
                    {faq.q}
                  </span>
                  <div style={{
                    width: 32, 
                    height: 32, 
                    borderRadius: '50%', 
                    flexShrink: 0,
                    background: isOpen ? '#111' : '#fff',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    transition: 'all 0.3s ease',
                    boxShadow: isOpen ? 'none' : '0 2px 8px rgba(0,0,0,0.04)'
                  }}>
                    {isOpen ? (
                      <Minus size={16} color="#fff" />
                    ) : (
                      <Plus size={16} color="#111" />
                    )}
                  </div>
                </div>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <p style={{ 
                        padding: '0 28px 24px', 
                        fontSize: '15px', 
                        color: '#555', 
                        lineHeight: 1.6,
                        maxWidth: '90%'
                      }}>
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  )
}