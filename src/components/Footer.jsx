const cols = [
  { title: 'Product', links: ['Overview', 'Features', 'How it works'] },
  { title: 'Support', links: ['FAQ', 'Contact', 'Help'] },
  { title: 'Legal', links: ['Privacy Policy', 'Terms of Service'] },
]

export default function Footer() {
  return (
    <footer style={{ padding: '64px 48px 36px', borderTop: '1px solid #eee' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 56 }}>
          <div>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 24, letterSpacing: 1, marginBottom: 14 }}>
              PULSE
            </div>
            <p style={{ fontSize: 13, color: '#999', lineHeight: 1.7, maxWidth: 240 }}>
              A modern health band designed for clarity.
            </p>
          </div>
          {cols.map(col => (
            <div key={col.title}>
              <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 18, color: '#111' }}>{col.title}</div>
              {col.links.map(link => (
                <a key={link} href="#"
                  style={{ display: 'block', fontSize: 13, color: '#999', marginBottom: 10, transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = '#111'}
                  onMouseLeave={e => e.target.style.color = '#999'}>
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #eee', paddingTop: 24 }}>
          <span style={{ fontSize: 12, color: '#bbb' }}>Copyright 2026 © Pulse Inc. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 14 }}>
            {['✉', '▣', '𝕏'].map((icon, i) => (
              <div key={i} style={{
                width: 34, height: 34, borderRadius: '50%',
                border: '1px solid #e5e5e5',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', fontSize: 13, color: '#888', transition: 'all 0.2s',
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
