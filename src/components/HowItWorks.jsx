import { useState, useRef } from 'react'
import { motion, useScroll, AnimatePresence, useMotionValueEvent } from 'framer-motion'
import { Shield, Activity, BarChart3, CheckCircle2 } from 'lucide-react'

const steps = [
  { 
    id: 0,
    icon: <Shield size={18} strokeWidth={2} />, 
    title: 'Wear it', 
    desc: 'Place PulseBand on your wrist. No setup required.', 
    img: '/how-1.png', 
  },
  { 
    id: 1,
    icon: <Activity size={18} strokeWidth={2} />, 
    title: 'Data is captured', 
    desc: 'Sensors monitor heart rate, movement, and sleep — continuously.', 
    img: '/how-2.png', 
  },
  { 
    id: 2,
    icon: <BarChart3 size={18} strokeWidth={2} />, 
    title: 'Data is processed', 
    desc: 'Information is structured into clear, readable patterns.', 
    img: '/how-3.png', 
  },
  { 
    id: 3,
    icon: <CheckCircle2 size={18} strokeWidth={2} />, 
    title: 'Insight are delivered', 
    desc: 'View your data instantly. No interpretation needed.', 
    img: '/how-4.png', 
  },
]

export default function HowItWorks() {
  const targetRef = useRef(null)
  const [activeStep, setActiveStep] = useState(0)

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  })

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const stepIndex = Math.floor(latest * steps.length)
    const safeIndex = Math.max(0, Math.min(steps.length - 1, stepIndex))
    setActiveStep(safeIndex)
  })

  return (
    <section ref={targetRef} style={{ 
      height: '400vh', 
      position: 'relative', 
      background: '#fff',
      fontFamily: '"Google Sans", sans-serif' 
    }}>
      
      <div style={{ 
        position: 'sticky', 
        top: 0, 
        height: '100vh', 
        display: 'flex', 
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden'
      }}>
        
        <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', padding: '0 24px' }}>
          
          {/* Headline - Center Aligned */}
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <span style={{ 
              background: '#f5f5f7', 
              borderRadius: 999, 
              padding: '6px 16px', 
              fontSize: 12, 
              color: '#1d1d1d', 
              fontWeight: 500,
              letterSpacing: '0.05em'
            }}>
              Process
            </span>
            <h2 style={{ 
              fontSize: 'clamp(32px, 4vw, 48px)', 
              marginTop: '20px', 
              fontWeight: 600, 
              color: '#111',
              letterSpacing: '-0.02em'
            }}>
              How it works
            </h2>
            <p style={{ 
              color: '#666', 
              fontSize: '16px', 
              marginTop: '12px', 
              maxWidth: '500px', 
              marginInline: 'auto' 
            }}>
              PulseBand captures, processes, and presents your health data — continuously and clearly.
            </p>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '80px', 
            alignItems: 'center' // Memastikan grid kiri dan kanan center secara horizontal
          }}>
            
            {/* Left Side: Long Portrait Image */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{
                borderRadius: '24px', 
                overflow: 'hidden', 
                width: '100%',
                maxWidth: '380px',
                aspectRatio: '1 / 1.5',
                background: '#f9f9f9',
                position: 'relative',
                border: '1px solid #f0f0f0'
              }}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeStep}
                    src={steps[activeStep].img}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </AnimatePresence>
              </div>
            </div>

            {/* Right Side: Step Content (Icon Beside Text) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {steps.map((step, i) => {
                const isActive = activeStep === i;
                return (
                  <div key={i} style={{ display: 'flex', gap: '24px', alignItems: 'stretch' }}>
                    
                    {/* Animated Line Indicator */}
                    <div style={{ 
                      width: 2, 
                      background: '#f0f0f0', 
                      position: 'relative', 
                      flexShrink: 0
                    }}>
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: isActive ? '100%' : '0%' }}
                        transition={{ duration: 0.3 }}
                        style={{ 
                          width: '100%', 
                          background: '#000', 
                          position: 'absolute', 
                          top: 0, 
                          left: 0 
                        }}
                      />
                    </div>

                    {/* Horizontal Item Content */}
                    <motion.div 
                      animate={{ opacity: isActive ? 1 : 0.2 }}
                      transition={{ duration: 0.3 }}
                      style={{ 
                        display: 'flex', 
                        gap: '20px', 
                        alignItems: 'flex-start',
                        padding: '10px 0'
                      }}
                    >
                      {/* Icon Beside Text */}
                      <div style={{
                        width: 40, height: 40, borderRadius: '50%',
                        background: '#f5f5f5', display: 'flex', 
                        alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        {step.icon}
                      </div>

                      <div>
                        <h3 style={{ 
                          fontWeight: 500, 
                          fontSize: '18px', 
                          color: '#111', 
                          marginBottom: '4px' 
                        }}>
                          {step.title}
                        </h3>
                        <p style={{ 
                          fontSize: '14px', 
                          color: '#666', 
                          lineHeight: '1.5', 
                          maxWidth: '300px' 
                        }}>
                          {step.desc}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                )
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}