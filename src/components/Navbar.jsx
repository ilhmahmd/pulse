import { useState, useEffect } from 'react'

const navLinks = ['Products', 'Features', 'Insight', 'Support']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 14, left: '50%', transform: 'translateX(-50%)',
      width: 'calc(100% - 48px)', maxWidth: 1200,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '12px 12px 12px 24px',
      background: 'rgba(255,255,255,0.88)',
      backdropFilter: 'blur(14px)',
      borderRadius: 999,
      border: '1px solid rgba(0,0,0,0.07)',
      boxShadow: scrolled ? '0 4px 5px rgba(0,0,0,0.05)' : 'none',
      zIndex: 1000,
      transition: 'all 0.3s ease',
    }}>
      {/* Logo menggunakan Google Sans Bold */}
      <span style={{ 
        fontFamily: "'Google Sans', sans-serif", 
        fontWeight: 700, 
        fontSize: 20, 
        letterSpacing: '-0.5px' 
      }}>
        PULSE
      </span>

      <div style={{ display: 'flex', gap: 32 }}>
        {navLinks.map(item => (
          <a key={item} href={`#${item.toLowerCase()}`}
            style={{ 
              fontFamily: "'Google Sans', sans-serif", // Explicit font call
              fontWeight: 500, 
              fontSize: 14, 
              color: '#555', 
              transition: 'color 0.2s' 
            }}
            onMouseEnter={e => e.target.style.color = '#000'}
            onMouseLeave={e => e.target.style.color = '#555'}>
            {item}
          </a>
        ))}
      </div>

      <button
        style={{
          fontFamily: "'Google Sans', sans-serif", // Explicit font call
          fontWeight: 500,
          background: '#111', 
          color: '#fff', 
          border: 'none',
          borderRadius: 999, 
          padding: '10px 24px', 
          fontSize: 14,
          transition: 'background 0.2s',
        }}
        onMouseEnter={e => e.currentTarget.style.background = '#333'}
        onMouseLeave={e => e.currentTarget.style.background = '#111'}>
        Get Pulse
      </button>
    </nav>
  )
}