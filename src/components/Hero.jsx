import { motion } from 'framer-motion';
import BandSVG from './BandSVG';

export default function Hero() {
  // Definisi varian untuk animasi parent (container)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Jeda antar elemen anak
        delayChildren: 0.3,   // Jeda awal sebelum animasi dimulai
      },
    },
  };

  // Definisi varian untuk elemen anak (h1, p, button)
  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 1, 0.5, 1], // Custom cubic-bezier untuk kesan premium
      },
    },
  };

  return (
    <section style={{
      position: 'relative',
      width: '100%',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-start',
      padding: '0 max(40px, 8vw)',
      backgroundImage: "url('/hero-bg.png')",
      backgroundSize: 'cover',
      backgroundPosition: 'center left',
      overflow: 'hidden',
      backgroundColor: '#fff',
      fontFamily: '"Google Sans", sans-serif',
    }}>

      {/* Text Content Container */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ maxWidth: 1200, margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}
      >
        <div style={{ maxWidth: 520 }}>
          <motion.h1 variants={itemVariants} style={{
            fontSize: 'clamp(64px, 6vw, 72px)',
            lineHeight: 1.05,
            fontWeight: 600,
            letterSpacing: '-0.02em',
            color: '#111',
            marginBottom: 20,
          }}>
            Less device,<br />more awareness
          </motion.h1>

          <motion.p variants={itemVariants} style={{ 
            fontSize: 16, 
            color: '#444', 
            lineHeight: 1.6, 
            maxWidth: 400, 
            marginBottom: 40 
          }}>
            A modern health band designed to track essential data — clearly and continuously.
          </motion.p>

          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            style={{
              background: '#000', color: '#fff', border: 'none',
              borderRadius: 999, padding: '14px 28px', fontSize: 16, fontWeight: 500,
              cursor: 'pointer', fontFamily: 'inherit',
            }}
          >
            How it works
          </motion.button>
        </div>
      </motion.div>

      {/* Bottom Badges */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }} // Muncul terakhir setelah teks selesai
        style={{
          position: 'absolute', bottom: 80, left: 'max(48px, calc(50% - 600px))',
          display: 'flex', gap: 16, zIndex: 1
        }}
      >
        {/* Badge 1 */}
        <div style={badgeStyle}>
          <div style={iconCircleStyle}>A</div>
          <span style={badgeTextStyle}>★ 4.8 — App Store reviews</span>
        </div>

        {/* Badge 2 */}
        <div style={badgeStyle}>
          <div style={{ display: 'flex' }}>
            {[11, 32, 44].map((id, i) => (
              <img key={i} src={`https://i.pravatar.cc/100?img=${id}`} alt="User" style={{
                ...avatarStyle,
                marginLeft: i > 0 ? -10 : 0,
                zIndex: 3 - i
              }} />
            ))}
          </div>
          <span style={badgeTextStyle}>1000+ Happy users</span>
        </div>
      </motion.div>
    </section>
  )
}

// Objek style untuk merapikan kode utama
const badgeStyle = {
  display: 'flex', alignItems: 'center', gap: 12,
  background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(8px)',
  borderRadius: 999, padding: '8px 16px', border: '1px solid rgba(0,0,0,0.05)',
};

const iconCircleStyle = {
  width: 26, height: 26, borderRadius: '50%', background: '#1c7ef2',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontSize: 16, fontWeight: 800, color: '#fff',
};

const badgeTextStyle = { fontSize: 13, color: '#111', fontWeight: 500 };

const avatarStyle = {
  width: 26, height: 26, borderRadius: '50%', objectFit: 'cover',
  border: '2px solid #fff', position: 'relative'
};