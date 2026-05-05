import { useInView } from '../hooks/useInView'
import { motion } from 'framer-motion'

export default function CTA() {
  const [ref, inView] = useInView()

  return (
    <section style={{ 
      padding: '80px 24px', 
      background: '#fff', // Area luar tetap putih bersih
      fontFamily: '"Google Sans", sans-serif'
    }}>
      <div ref={ref} style={{
        maxWidth: 1200, // Lebar maksimal 1200px sesuai request
        margin: '0 auto',
        // Mengembalikan warna background gradasi gelap dari kode sebelumnya
        background: 'linear-gradient(135deg, #181818 0%, #272727 60%, #0f0f0f 100%)',
        borderRadius: 32, 
        padding: '80px 72px',
        display: 'grid', 
        gridTemplateColumns: '1.2fr 1fr', 
        alignItems: 'center',
        position: 'relative', 
        overflow: 'hidden',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(32px)',
        transition: 'opacity 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)',
      }}>
        
        {/* Glow effect yang halus */}
        <div style={{
          position: 'absolute', 
          top: -70, 
          right: 110,
          width: 280, 
          height: 280, 
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.055) 0%, transparent 70%)',
          zIndex: 0
        }} />

        {/* Text side */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{
            fontSize: 'clamp(32px, 4.5vw, 54px)',
            color: '#fff', 
            fontWeight: 600, 
            marginBottom: 20,
            letterSpacing: '-0.03em',
            lineHeight: 1.1
          }}>
            Begin with clarity
          </h2>
          <p style={{ 
            fontSize: '16px', 
            color: 'rgba(255,255,255,0.55)', 
            lineHeight: 1.6, 
            maxWidth: 380, 
            marginBottom: 40,
            letterSpacing: '-0.01em'
          }}>
            Understand your health through structured, continuous data — without unnecessary complexity.
          </p>
          
          <motion.button
            whileHover={{ scale: 1.04, backgroundColor: '#eee' }}
            whileTap={{ scale: 0.98 }}
            style={{
              background: '#fff', 
              color: '#111', 
              border: 'none',
              borderRadius: 999, 
              padding: '14px 30px', 
              fontSize: '15px', 
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: '"Google Sans", sans-serif',
              transition: 'transform 0.2s, background 0.2s'
            }}
          >
            Get PulseBand
          </motion.button>
        </div>

        {/* Placeholder Image Side */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          position: 'relative', 
          zIndex: 1 
        }}>
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ 
              duration: 5, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            style={{
              width: '100%',
              maxWidth: '400px',
              aspectRatio: '1 / 1', // Menyesuaikan untuk visual produk
              borderRadius: 24,
              overflow: 'hidden',
              background: 'rgba(255,255,255,0.03)', 
              border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {/* Image Placeholder */}
            <img 
              src="/path-to-your-image.png" 
              alt="PulseBand"
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'contain',
                padding: '20px'
              }} 
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <span style={{ 
              color: 'rgba(255,255,255,0.2)', 
              fontSize: '12px', 
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              position: 'absolute'
            }}>
              Product Image Placeholder
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}