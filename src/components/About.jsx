import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
// Menggunakan Lucide sebagai penyedia icon outline
import { Eye, Check, Target, Crosshair } from 'lucide-react'

const aboutText = 'PulseBand was created to simplify how people understand their health. The result is a product that delivers health data in a way that is structured, precise, and easy to understand — without distraction.'
const words = aboutText.split(' ')

const icons = [
  { icon: <Eye size={20} />, label: 'Clarity' },
  { icon: <Check size={20} />, label: 'Essential' },
  { icon: <Target size={20} />, label: 'Focus' },
  { icon: <Crosshair size={20} />, label: 'Precision' },
]

// Komponen terpisah untuk handle animasi per kata (menghindari Hook Error)
function Word({ word, index, total, progress }) {
  const start = index / total;
  const end = (index + 1) / total;
  
  // Mengubah warna dari abu-abu (#ccc) ke hitam (#111) saat scroll
  const color = useTransform(progress, [start, end], ["#ccc", "#111"]);
  
  return (
    <motion.span style={{ color, marginRight: '0.28em', display: 'inline-block' }}>
      {word}
    </motion.span>
  );
}

export default function About() {
  const containerRef = useRef(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.5"] // Animasi berjalan saat scroll di area section
  })

  return (
    <section 
      id="about" 
      ref={containerRef}
      style={{ 
        padding: '250px 48px', // Gap atas bawah diperbesar
        fontFamily: '"Google Sans", sans-serif',
        backgroundColor: '#fff' 
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}> {/* Width 1200px */}
        <div style={{ display: 'flex', gap: 64, alignItems: 'flex-start' }}>
          
          {/* Label Samping */}
          <div style={{ flexShrink: 0, position: 'sticky', top: 100 }}>
            <span style={{
              background: '#f5f5f7', 
              borderRadius: 999,
              padding: '6px 16px', 
              fontSize: 13, 
              color: '#1d1d1f',
              fontWeight: 500
            }}>About</span>
          </div>

          <div>
            {/* Paragraf dengan animasi scroll reveal */}
            <p style={{
              fontSize: 'clamp(24px, 3.5vw, 40px)',
              lineHeight: 1.3,
              fontWeight: 500,
              margin: 0
            }}>
              {words.map((word, i) => (
                <Word 
                  key={i} 
                  word={word} 
                  index={i} 
                  total={words.length} 
                  progress={scrollYProgress} 
                />
              ))}
            </p>

            {/* Icon Badges menggunakan Lucide */}
            <div style={{ display: 'flex', gap: 32, marginTop: 64 }}>
              {icons.map(({ icon, label }, i) => (
                <motion.div 
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (i * 0.1), duration: 0.8 }}
                  style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10
                  }}
                >
                  <div style={{
                    width: 48, height: 48, borderRadius: '12px',
                    border: '1px solid #eee',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#444' // Warna icon outline
                  }}>
                    {icon}
                  </div>
                  <span style={{ fontSize: 12, color: '#888', fontWeight: 500 }}>
                    {label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}