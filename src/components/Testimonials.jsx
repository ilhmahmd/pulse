import { useInView } from '../hooks/useInView'
import { motion } from 'framer-motion'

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
      background: '#f5f5f7', // Warna card sesuai request
      borderRadius: 16, 
      padding: '32px',
      width: 350, 
      flexShrink: 0, 
      marginRight: 20,
      border: '1px solid #efefef'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
        <div style={{
          width: 44, height: 44, borderRadius: '50%',
          background: `${color}33`, 
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 600, fontSize: 15, color: '#444',
          fontFamily: '"Google Sans", sans-serif'
        }}>{name[0]}</div>
        <span style={{ 
          fontWeight: 600, 
          fontSize: 15, 
          color: '#111',
          fontFamily: '"Google Sans", sans-serif' 
        }}>{name}</span>
      </div>
      <p style={{ 
        fontSize: 15, 
        color: '#555', 
        lineHeight: 1.6,
        fontFamily: '"Google Sans", sans-serif',
        letterSpacing: '-0.01em'
      }}>{text}</p>
    </div>
  )
}

export default function Testimonials() {
  const [ref, inView] = useInView()
  
  // Duplikasi data untuk seamless loop
  const row1 = [...testimonials, ...testimonials]
  const row2 = [...testimonials.slice(3), ...testimonials.slice(0, 3), ...testimonials.slice(3), ...testimonials.slice(0, 3)]

  return (
    <section style={{ 
      padding: '120px 0', 
      background: '#fff', 
      overflow: 'hidden',
      fontFamily: '"Google Sans", sans-serif' 
    }}>
      {/* Header - Center Aligned */}
      <div ref={ref} style={{ textAlign: 'center', marginBottom: 80, padding: '0 24px' }}>
        <span style={{ 
          background: '#f5f5f7', 
          borderRadius: 999, 
          padding: '6px 16px', 
          fontSize: 12, 
          color: '#111',
          fontWeight: 500,
          letterSpacing: '0.05em'
        }}>
          Feedback
        </span>
        <h2 style={{
          fontSize: 'clamp(32px, 4vw, 48px)',
          marginTop: 20, 
          fontWeight: 600,
          color: '#111',
          letterSpacing: '-0.02em',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)',
        }}>
          User perspective
        </h2>
        <p style={{ 
          fontSize: 16, 
          color: '#666', 
          marginTop: 12, 
          maxWidth: 450, 
          marginInline: 'auto',
          opacity: inView ? 1 : 0, 
          transition: 'opacity 0.8s 0.2s' 
        }}>
          Experiences from daily use.
        </p>
      </div>

      {/* Marquee Container */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Row 1: Left */}
        <div style={{ overflow: 'hidden', display: 'flex' }}>
          <motion.div 
            animate={{ x: [0, -1500] }}
            transition={{ 
              duration: 40, // Durasi lambat (slow)
              repeat: Infinity, 
              ease: "linear" 
            }}
            style={{ display: 'flex' }}
          >
            {row1.map((t, i) => <TestimonialCard key={i} {...t} />)}
          </motion.div>
        </div>

        {/* Row 2: Right */}
        <div style={{ overflow: 'hidden', display: 'flex' }}>
          <motion.div 
            animate={{ x: [-1500, 0] }}
            transition={{ 
              duration: 45, // Durasi sedikit berbeda agar dinamis
              repeat: Infinity, 
              ease: "linear" 
            }}
            style={{ display: 'flex' }}
          >
            {row2.map((t, i) => <TestimonialCard key={i} {...t} />)}
          </motion.div>
        </div>
      </div>

      {/* Custom Keyframes (Bisa diletakkan di CSS global jika tidak memakai Framer Motion) */}
      <style>{`
        @font-face {
          font-family: 'Google Sans';
          font-style: normal;
          font-weight: 400;
          src: local('Google Sans Regular'), local('GoogleSans-Regular'), url(https://fonts.gstatic.com/s/googlesans/v14/4UaGrENHsxJlGDuGo1OIlL3Kwp5MKg.woff2) format('woff2');
        }
      `}</style>
    </section>
  )
}