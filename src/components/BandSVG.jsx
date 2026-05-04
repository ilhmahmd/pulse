export default function BandSVG({ dark = false, width = 380, height = 260 }) {
  return (
    <svg
      viewBox="0 0 380 260"
      width={width}
      height={height}
      style={{
        filter: dark
          ? 'drop-shadow(0 20px 50px rgba(0,0,0,0.55))'
          : 'drop-shadow(0 20px 40px rgba(0,0,0,0.18))',
      }}
    >
      <rect x="140" y="16" width="100" height="52" rx="16" fill={dark ? '#2a2a2a' : '#3a3a3a'} />
      <rect x="118" y="58" width="144" height="148" rx="34" fill={dark ? '#1e1e1e' : '#2c2c2c'} />
      <rect x="140" y="188" width="100" height="52" rx="16" fill={dark ? '#2a2a2a' : '#3a3a3a'} />
      <rect x="134" y="76" width="112" height="110" rx="22" fill={dark ? '#050505' : '#080808'} />
      <text x="152" y="112" fill="#fff" fontSize="26" fontWeight="700" fontFamily="monospace">72</text>
      <text x="183" y="101" fill="#ff6b9d" fontSize="11">♥</text>
      <text x="148" y="122" fill="rgba(255,255,255,0.42)" fontSize="7" letterSpacing="1">BPM</text>
      <text x="198" y="108" fill="rgba(255,255,255,0.82)" fontSize="8" fontWeight="600">12,450</text>
      <text x="198" y="118" fill="rgba(255,255,255,0.36)" fontSize="6.5">STEPS</text>
      <text x="198" y="132" fill="rgba(255,255,255,0.82)" fontSize="8" fontWeight="600">8hr</text>
      <text x="198" y="142" fill="rgba(255,255,255,0.36)" fontSize="6.5">SLEEP</text>
      <text x="190" y="84" fill="rgba(255,255,255,0.22)" fontSize="6" textAnchor="middle" letterSpacing="2">PULSEBAND</text>
      <rect x="261" y="120" width="7" height="28" rx="3.5" fill={dark ? '#444' : '#555'} />
    </svg>
  )
}
