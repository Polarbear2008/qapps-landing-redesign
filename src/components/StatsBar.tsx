import { useRef, useState, useEffect } from 'react'
import { GraduationCap, Users, DollarSign, BookOpen } from 'lucide-react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { icon: GraduationCap, value: 50, suffix: '+', prefix: '', label: 'Universities', sub: 'Research & teaching institutions', gradient: 'linear-gradient(135deg, #429AE2, #2D87D4)' },
  { icon: Users, value: 10, suffix: 'K+', prefix: '', label: 'Students', sub: 'From 100+ countries worldwide', gradient: 'linear-gradient(135deg, #6CB4F0, #429AE2)' },
  { icon: DollarSign, value: 4, suffix: 'K', prefix: '$1–', label: 'Avg. Tuition', sub: 'All-inclusive per academic year', gradient: 'linear-gradient(135deg, #1D7DC5, #429AE2)' },
  { icon: BookOpen, value: 100, suffix: '+', prefix: '', label: 'Programs', sub: "Bachelor's, Master's & PhD", gradient: 'linear-gradient(135deg, #2D87D4, #6CB4F0)' },
]

function AnimatedNumber({ target, suffix = '', prefix = '' }: { target: number; suffix?: string; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true
          const duration = 1600
          const fps = 60
          const totalFrames = (duration / 1000) * fps
          let frame = 0
          const id = setInterval(() => {
            frame++
            const progress = 1 - Math.pow(1 - frame / totalFrames, 3)
            setCount(Math.floor(target * progress))
            if (frame >= totalFrames) { setCount(target); clearInterval(id) }
          }, 1000 / fps)
        }
      },
      { threshold: 0.3 },
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [target])

  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>
}

export default function StatsBar() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      ref={ref}
      className="py-24 relative overflow-hidden spotlight"
      style={{ background: 'linear-gradient(180deg, #F0F7FF 0%, #F8FBFF 50%, #FFFFFF 100%)' }}
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="text-center p-6 rounded-2xl relative group"
              style={{
                background: 'rgba(255,255,255,0.7)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(66,154,226,0.06)',
              }}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(66,154,226,0.12)' }}
            >
              <motion.div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
                style={{ background: stat.gradient, boxShadow: '0 6px 24px rgba(66,154,226,0.25)' }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 12 }}
              >
                <stat.icon size={22} color="#FFFFFF" strokeWidth={2} />
              </motion.div>

              <div className="font-bold mb-1.5 text-gradient" style={{
                fontFamily: 'Sora, sans-serif',
                fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                letterSpacing: '-0.03em',
              }}>
                <AnimatedNumber target={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
              </div>

              <div className="font-bold text-sm mb-1" style={{ color: '#0F172A', fontFamily: 'Sora' }}>
                {stat.label}
              </div>
              <div className="text-xs" style={{ color: '#94A3B8' }}>{stat.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
