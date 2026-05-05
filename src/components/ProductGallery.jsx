import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const images = [
  {
    label: 'Ergonomic Strap Design',
    sublabel: 'Crafted for all-day comfort and durability',
    img: '/strap-design.png',
    color: '#f8f8f9',
  },
  {
    label: 'Advanced Optical Sensor',
    sublabel: 'Precision health monitoring at your wrist',
    img: '/sensor-tech.png',
    color: '#f8f8f9',
  },
  {
    label: 'Curved AMOLED Display',
    sublabel: 'Vivid, always-on clarity in every light',
    img: '/display-vivid.png',
    color: '#f8f8f9',
  },
]

export default function ProductGallery() {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  // Varian untuk animasi reveal saat section masuk ke layar
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.15, 
        delayChildren: 0.2 
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
    }
  }

  return (
    <section id="products" style={{ 
      padding: '160px 48px', 
      background: '#fff',
      fontFamily: '"Google Sans", sans-serif' 
    }}>
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        style={{ maxWidth: 1200, margin: '0 auto' }}
      >
        
        {/* Header Section */}
        <div style={{ textAlign: 'center', marginBottom: 80 }}>
          <motion.span 
            variants={itemVariants}
            style={{ 
              background: '#f5f5f7', 
              borderRadius: 999, 
              padding: '6px 16px', 
              fontSize: 12, 
              color: '#1d1d1d', 
              fontWeight: 500,
              display: 'inline-block'
            }}
          >
            Product
          </motion.span>
          
          <motion.h2 
            variants={itemVariants}
            style={{
              fontSize: 'clamp(32px, 4.5vw, 52px)',
              marginTop: 20, 
              fontWeight: 600, 
              color: '#111',
              letterSpacing: '-0.02em'
            }}
          >
            Designed for clarity
          </motion.h2>

          <motion.p 
            variants={itemVariants}
            style={{
              fontSize: 16, 
              color: '#666', 
              marginTop: 16,
              maxWidth: 520, 
              marginInline: 'auto', 
              lineHeight: 1.6
            }}
          >
            PulseBand combines advanced technology with a minimal form to deliver essential health data — clearly and continuously.
          </motion.p>
        </div>

        {/* Gallery Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: 40 
        }}>
          {images.map((img, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{ position: 'relative', cursor: 'pointer' }}
            >
              {/* Image Container */}
              <motion.div
                animate={{ y: hoveredIndex === i ? -12 : 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  borderRadius: 28,
                  overflow: 'hidden',
                  aspectRatio: '1/1.15',
                  background: img.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  border: '1px solid #f0f0f0',
                  zIndex: 2
                }}
              >
                <motion.img 
  src={img.img}
  alt={img.label}
  // Jangan gunakan initial di sini untuk menghindari konflik state saat unhover
  animate={{ 
    scale: hoveredIndex === i ? 1.05 : 1,
    // Gunakan nilai string yang konsisten
    filter: hoveredIndex === i ? 'grayscale(0%)' : 'grayscale(100%)',
    opacity: hoveredIndex === i ? 1 : 0.8
  }}
  transition={{ 
    duration: 0.6, 
    ease: [0.22, 1, 0.36, 1] 
  }}
  style={{ 
    width: '100%', 
    height: '100%', 
    objectFit: 'cover',
    // Tambahkan fallback CSS standar untuk memastikan rendering awal konsisten
    filter: 'grayscale(100%)',
    willChange: 'filter, transform' // Optimasi performa render browser
  }}
  onError={(e) => { e.target.style.display = 'none' }} 
/>
              </motion.div>

              {/* Text Content (Di bawah gambar) */}
              <div style={{ 
                marginTop: 24, 
                textAlign: 'center',
                minHeight: '80px' 
              }}>
                <motion.div
                  animate={{ 
                    color: hoveredIndex === i ? '#111' : '#888',
                  }}
                  transition={{ duration: 0.3 }}
                  style={{ fontWeight: 600, fontSize: 18 }}
                >
                  {img.label}
                </motion.div>
                
                <AnimatePresence>
                  {hoveredIndex === i && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      style={{ color: '#666', fontSize: 14, marginTop: 8 }}
                    >
                      {img.sublabel}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}