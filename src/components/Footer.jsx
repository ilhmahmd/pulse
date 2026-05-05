const cols = [
  { title: 'Product', links: ['Overview', 'Features', 'How it works'] },
  { title: 'Support', links: ['FAQ', 'Contact', 'Help'] },
  { title: 'Legal', links: ['Privacy Policy', 'Terms of Service'] },
]

export default function Footer() {
  return (
    <footer style={{ 
      width: '100%', 
      background: '#fff', 
      padding: '80px 0 40px',
      fontFamily: '"Google Sans", sans-serif',
      boxSizing: 'border-box',
      borderTop: '1px solid #eee' // Divider garis di atas footer
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        {/* Konten Atas: Menggunakan grid dengan kolom pertama yang lebar agar sisanya terdorong ke kanan */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1.5fr 1fr 1fr 1fr', 
          gap: 32, 
          marginBottom: 80 
        }}>
          <div>
            <div style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em', marginBottom: 24, color: '#111' }}>
              PULSE
            </div>
            <p style={{ fontSize: 14, color: '#999', lineHeight: 1.7, maxWidth: 240 }}>
              A modern health band designed for clarity.
            </p>
          </div>

          {cols.map(col => (
            <div key={col.title} style={{ textAlign: 'right' }}> {/* Link rata kanan agar mentok ke sisi kanan section */}
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 24, color: '#111' }}>{col.title}</div>
              {col.links.map(link => (
                <a key={link} href="#"
                  style={{ 
                    display: 'block', 
                    fontSize: 14, 
                    color: '#999', 
                    marginBottom: 12, 
                    textDecoration: 'none',
                    transition: 'color 0.2s' 
                  }}
                  onMouseEnter={e => e.target.style.color = '#111'}
                  onMouseLeave={e => e.target.style.color = '#999'}>
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Konten Bawah */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 13, color: '#bbb' }}>Copyright 2026 © Pulse Inc. All rights reserved.</span>
          
          <div style={{ display: 'flex', gap: 14 }}>
            {[
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>,
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16H20L8.267 4z"/><path d="M4 20l6.768-6.768m2.46-2.46L20 4"/></svg>,
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            ].map((icon, i) => (
              <div key={i} style={{
                width: 38, height: 38, borderRadius: '50%',
                border: '1px solid #e5e5e5',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: '#888', transition: 'all 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#111'; e.currentTarget.style.color = '#111' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#e5e5e5'; e.currentTarget.style.color = '#888' }}>
                {icon}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}