import { motion } from 'framer-motion';
import { Activity, ShieldCheck, LayoutGrid, Zap } from 'lucide-react';

const cards = [
  { icon: <Activity size={24} />, title: 'Essential Tracking', desc: 'Only the data you need, nothing more.' },
  { icon: <ShieldCheck size={24} />, title: 'Continuous Monitoring', desc: 'Always active. No interruptions.' },
  { icon: <LayoutGrid size={24} />, title: 'Clear Insight', desc: 'Data structured for immediate understanding.' },
  { icon: <Zap size={24} />, title: 'Minimal Form', desc: 'Lightweight design. Built to stay unnoticed.' },
];

function PrincipleCard({ icon, title, desc, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      style={{
        background: '#f5f5f7', // Putih bersih agar kontras dengan bg section
        borderRadius: 16,
        padding: '32px 28px',
        // border: '1px solid #eaeaea',
      }}
    >
      <div style={{ color: '#000000', marginBottom: 64 }}>{icon}</div>
      <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 8, color: '#111' }}>{title}</div>
      <div style={{ fontSize: 14, color: '#666', lineHeight: 1.6 }}>{desc}</div>
    </motion.div>
  );
}

export default function CorePrinciples() {
  return (
    <section 
      id="principles" 
      style={{ 
        padding: '160px 48px', // Gap atas bawah konsisten
        background: '#ffffff', 
        fontFamily: '"Google Sans", sans-serif' 
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        
        {/* Header Section */}
        <div style={{ textAlign: 'center', marginBottom: 80 }}>
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            style={{ 
              background: '#f5f5f7', 
              borderRadius: 99, 
              padding: '6px 16px', 
              fontSize: 12, 
              color: '#1d1d1d',
              fontWeight: 500
            }}
          >
            Core Principles
          </motion.span>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontSize: 'clamp(32px, 4.5vw, 52px)',
              marginTop: 24, 
              fontWeight: 600,
              color: '#111',
              letterSpacing: '-0.02em'
            }}
          >
            Essential, by design
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              fontSize: 16, 
              color: '#666', 
              marginTop: 16,
              maxWidth: 500,
              marginInline: 'auto'
            }}
          >
            PulseBand focuses on what matters. Each function is reduced to its most useful form.
          </motion.p>
        </div>

        {/* Grid Content */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1.2fr 1fr', 
          gap: 32, 
          alignItems: 'center' 
        }}>
          
          {/* Kolom Kiri */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <PrincipleCard {...cards[0]} index={0} />
            <PrincipleCard {...cards[1]} index={1} />
          </div>

          {/* Gambar Tengah (Public Folder) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            style={{
              display: 'flex',
              justifyContent: 'center',
              padding: '0 20px'
            }}
          >
            <img 
              src="/band-center.png" // Ganti dengan nama file di folder public/ Anda
              alt="PulseBand Essential Design"
              style={{ 
                width: '80%', 
                maxWidth: 400, 
                height: 'auto',
                filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.08))'
              }} 
            />
          </motion.div>

          {/* Kolom Kanan */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <PrincipleCard {...cards[2]} index={2} />
            <PrincipleCard {...cards[3]} index={3} />
          </div>

        </div>
      </div>
    </section>
  );
}