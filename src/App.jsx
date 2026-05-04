import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import CorePrinciples from './components/CorePrinciples'
import ProductGallery from './components/ProductGallery'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <CorePrinciples />
      <ProductGallery />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </>
  )
}
