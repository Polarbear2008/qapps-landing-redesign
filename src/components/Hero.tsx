import { ArrowRight, Sparkles, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'

const rotatingWords = ['Engineering', 'Medicine', 'Business', 'Computer Science', 'Law']

/* ── Rotating text with framer-motion AnimatePresence ── */
function RotatingText() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % rotatingWords.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [])

  return (
    <span className="inline-block relative whitespace-nowrap" style={{ minHeight: '1.1em' }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={rotatingWords[index]}
          className="text-gradient absolute left-0"
          initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -20, filter: 'blur(4px)' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {rotatingWords[index]}
        </motion.span>
      </AnimatePresence>
      <span className="invisible">{rotatingWords.reduce((a, b) => (a.length > b.length ? a : b))}</span>
    </span>
  )
}

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 0.95])

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden pt-32 pb-16 lg:pt-36 lg:pb-28 noise-overlay"
    >
      {/* ── Animated mesh gradient background ── */}
      <div className="absolute inset-0 animate-gradient" style={{
        background: 'linear-gradient(135deg, #FFFFFF 0%, #EBF4FD 20%, #F0F7FF 40%, #E8F1FC 60%, #F5FAFF 80%, #FFFFFF 100%)',
        backgroundSize: '200% 200%',
      }} />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 xl:gap-20 items-center">
          {/* ── LEFT: Text content ── */}
          <motion.div className="flex flex-col order-2 lg:order-1" style={{ y: textY }}>
            {/* Trust badge with shimmer */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold mb-8 badge-shimmer"
              style={{ color: '#2D87D4', border: '1px solid rgba(66,154,226,0.15)' }}
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Sparkles size={12} style={{ color: '#429AE2' }} />
              Recognized by 50+ universities in Kazakhstan
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontFamily: 'Sora, sans-serif',
                fontWeight: 800,
                fontSize: 'clamp(2.4rem, 5vw, 3.85rem)',
                lineHeight: 1.06,
                letterSpacing: '-0.04em',
                color: '#0F172A',
              }}
              className="mb-7"
            >
              Study <RotatingText />
              <br />
              in Kazakhstan
            </motion.h1>

            {/* Subheading */}
            <motion.p
              className="text-base sm:text-lg leading-relaxed mb-9 max-w-[28rem]"
              style={{ color: '#475569', fontFamily: 'Inter, sans-serif' }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
            >
              The unified platform for university admission. One application, 50+ universities, 
              real-time tracking, and expert guidance — completely free.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row flex-wrap gap-3 lg:gap-4 mb-10 w-full"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
            >
              <motion.a
                href="#signup"
                className="inline-flex justify-center items-center gap-2.5 px-8 py-4 rounded-2xl text-sm font-semibold animate-pulse-glow w-full sm:w-auto"
                style={{
                  background: 'linear-gradient(135deg, #429AE2, #2D87D4)',
                  color: '#FFFFFF',
                  boxShadow: '0 4px 20px rgba(66,154,226,0.35)',
                }}
                whileHover={{ scale: 1.04, boxShadow: '0 8px 36px rgba(66,154,226,0.50)' }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              >
                Apply now — it's free <ArrowRight size={15} />
              </motion.a>
              <motion.a
                href="#how-it-works"
                className="inline-flex justify-center items-center gap-2.5 px-7 py-4 rounded-2xl text-sm font-semibold group w-full sm:w-auto"
                style={{
                  color: '#429AE2',
                  border: '1.5px solid rgba(66,154,226,0.22)',
                  background: 'rgba(255,255,255,0.75)',
                  backdropFilter: 'blur(10px)',
                }}
                whileHover={{ scale: 1.04, background: 'rgba(66,154,226,0.06)' }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              >
                <Play size={13} fill="#429AE2" /> See how it works
              </motion.a>
            </motion.div>

            {/* Social proof strip */}
            <motion.div
              className="flex items-center gap-5"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              {/* Avatar stack */}
              <div className="flex -space-x-2.5">
                {['AB', 'RK', 'FA', 'SO'].map((initials, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white"
                    style={{
                      background: `linear-gradient(135deg, ${['#429AE2', '#1D7DC5', '#6CB4F0', '#2D87D4'][i]}, ${['#2D87D4', '#155DA0', '#429AE2', '#1D7DC5'][i]})`,
                      color: '#fff',
                      zIndex: 4 - i,
                    }}
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-[13px]" style={{ color: '#64748B' }}>
                  Trusted by <span className="font-semibold" style={{ color: '#0F172A' }}>10,000+</span> students worldwide
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* ── RIGHT: Dashboard preview ── */}
          <motion.div className="relative order-1 lg:order-2 w-full max-w-xl mx-auto lg:max-w-none mt-4 lg:mt-0" style={{ y: imageY, scale: imageScale }}>
            {/* Glow behind card */}
            <div className="absolute -inset-6 opacity-25 rounded-3xl"
              style={{ background: 'linear-gradient(135deg, #DBEEFF, #EBF4FD, #DBEEFF)', filter: 'blur(30px)' }} />

            {/* Main image card */}
            <motion.div
              className="relative rounded-3xl overflow-hidden"
              style={{
                border: '1px solid rgba(66,154,226,0.10)',
                boxShadow: '0 24px 80px rgba(66,154,226,0.16), 0 4px 16px rgba(0,0,0,0.05)',
              }}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src="https://www.qapps.kz/_next/image?url=%2Fhero.jpeg&w=1920&q=75"
                alt="Students collaborating at a Kazakhstan university"
                className="w-full h-auto"
                style={{ maxHeight: '500px', objectFit: 'cover', objectPosition: 'center' }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
