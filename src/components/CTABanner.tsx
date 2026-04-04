import { useRef } from 'react'
import { ArrowRight, Rocket, ShieldCheck, Zap, CheckCircle } from 'lucide-react'
import { motion, useInView } from 'framer-motion'

const trustItems = [
  { icon: ShieldCheck, label: '100% Free' },
  { icon: Zap, label: 'No Hidden Fees' },
  { icon: CheckCircle, label: '94% Acceptance Rate' },
]

export default function CTABanner() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 animate-gradient"
        style={{
          background: 'linear-gradient(135deg, #1D7DC5 0%, #2D87D4 25%, #429AE2 50%, #2D87D4 75%, #1D7DC5 100%)',
          backgroundSize: '200% 200%',
        }}
      />

      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-[0.08]"
        style={{ background: 'radial-gradient(circle, #FFFFFF, transparent 60%)', transform: 'translate(30%, -50%)' }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-[0.06]"
        style={{ background: 'radial-gradient(circle, #FFFFFF, transparent 60%)', transform: 'translate(-30%, 50%)' }} />
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.05]" />

      <div className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold mb-8"
            style={{ background: 'rgba(255,255,255,0.15)', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.2)' }}>
            <Rocket size={12} />
            Limited Spots for Fall 2025
          </div>

          <h2 className="font-bold mb-6 tracking-tight" style={{
            fontFamily: 'Sora, sans-serif',
            color: '#FFFFFF',
            fontSize: 'clamp(1.8rem, 4vw, 3rem)',
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
          }}>
            Start your journey today
          </h2>

          <p className="text-base mb-10 max-w-xl mx-auto leading-relaxed" style={{ color: 'rgba(255,255,255,0.80)' }}>
            Join 10,000+ students who found their dream university in Kazakhstan. Your future starts with one click.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
            <motion.a
              href="#signup"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl text-sm font-bold"
              style={{
                background: '#FFFFFF',
                color: '#1D7DC5',
                boxShadow: '0 4px 24px rgba(0,0,0,0.15)',
              }}
              whileHover={{ scale: 1.04, boxShadow: '0 8px 36px rgba(0,0,0,0.20)' }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              Apply now — it's free <ArrowRight size={15} />
            </motion.a>
            <motion.a
              href="#universities"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl text-sm font-semibold"
              style={{
                color: '#FFFFFF',
                border: '1.5px solid rgba(255,255,255,0.30)',
                background: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(8px)',
              }}
              whileHover={{ scale: 1.04, background: 'rgba(255,255,255,0.15)' }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              Browse universities
            </motion.a>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center gap-6">
            {trustItems.map((item, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-2"
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <item.icon size={14} style={{ color: 'rgba(255,255,255,0.70)' }} />
                <span className="text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.80)' }}>
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
