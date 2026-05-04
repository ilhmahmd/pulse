# PULSE Website

Website landing page untuk produk PulseBand — health band modern.

## Tech Stack
- React 18
- Vite
- Pure inline styles (no CSS framework)

## Cara Menjalankan

```bash
# Install dependencies
npm install

# Jalankan development server
npm run dev

# Build untuk production
npm run build
```

## Struktur Folder

```
src/
├── components/
│   ├── BandSVG.jsx        # SVG ilustrasi band (reusable)
│   ├── Navbar.jsx         # Floating navbar
│   ├── Hero.jsx           # Hero section
│   ├── About.jsx          # About + scroll text reveal
│   ├── CorePrinciples.jsx # 4 feature cards
│   ├── ProductGallery.jsx # 3 gambar hover effect
│   ├── HowItWorks.jsx     # Scroll-driven steps
│   ├── Testimonials.jsx   # Marquee testimonials
│   ├── FAQ.jsx            # Accordion FAQ
│   ├── CTA.jsx            # Dark CTA section
│   └── Footer.jsx         # Footer dengan links
├── hooks/
│   └── useInView.js       # IntersectionObserver hook
├── App.jsx
├── main.jsx
└── index.css              # Global styles + animations
```

## Mengganti Gambar

Untuk section ProductGallery, ganti placeholder SVG dengan foto asli di `src/components/ProductGallery.jsx`. Import gambar di bagian atas file:

```jsx
import imgStrap from '../assets/strap.jpg'
import imgSensor from '../assets/sensor.jpg'
import imgDisplay from '../assets/display.jpg'
```

Lalu gunakan sebagai `backgroundImage` di setiap card.
