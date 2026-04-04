import { useRef } from 'react'
import { TrendingUp } from 'lucide-react'
import { motion, useInView } from 'framer-motion'

const reasons = [
  {
    title: 'Save $100K+ on Your Degree',
    description: 'Get the same quality education for up to 70% less than in the US or UK.',
    img: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=800&auto=format&fit=crop',
    tag: 'Affordable',
  },
  {
    title: 'Globally Recognized Degrees',
    description:
      'Study at internationally accredited universities recognized in 120+ countries.',
    img: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800&auto=format&fit=crop',
    tag: 'Accredited',
  },
  {
    title: 'No Language Barrier',
    description:
      'Choose from 100+ English-taught programs. No Russian or Kazakh required to start.',
    img: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop',
    tag: 'English',
  },
  {
    title: 'Unique Nature & Travel',
    description:
      'From futuristic cities to mountains — explore a country made for adventures.',
    img: 'https://images.unsplash.com/photo-1677475191981-653bcfcc3cd2?q=80&w=800&auto=format&fit=crop',
    tag: 'Adventure',
  },
  {
    title: 'Safe, Modern Cities',
    description:
      'Live in walkable cities with high safety standards and low living costs.',
    img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop',
    tag: 'Lifestyle',
  },
  {
    title: 'Gateway Between East & West',
    description:
      'Build a global network in a country connecting Europe, Asia, and Central Asia.',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop',
    tag: 'Global',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.08,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

export default function WhyKazakhstan() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="why-kazakhstan" className="py-28 relative overflow-hidden" style={{ background: '#F8FBFF' }}>
      {/* Gradient accent */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-[0.04]"
        style={{ background: 'radial-gradient(circle, #429AE2, transparent 70%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-5"
            style={{
              background: '#EBF4FD',
              color: '#2D87D4',
              border: '1px solid rgba(66,154,226,0.18)',
            }}
          >
            <TrendingUp size={11} />
            Why Kazakhstan?
          </div>
          <h2
            className="font-bold mb-4 tracking-tight"
            style={{
              fontFamily: 'Sora, sans-serif',
              color: '#0F172A',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
              letterSpacing: '-0.025em',
            }}
          >
            Join <span className="text-gradient">10,000+</span> international students
          </h2>
          <p className="text-lg max-w-lg mx-auto" style={{ color: '#475569' }}>
            Who choose quality, adventure, and affordability in the heart of Central Asia.
          </p>
        </motion.div>

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((r, i) => (
            <motion.div
              key={i}
              className="group rounded-2xl overflow-hidden cursor-pointer"
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              whileHover={{
                y: -6,
                boxShadow: '0 16px 48px rgba(66,154,226,0.15)',
                transition: { duration: 0.3 },
              }}
              style={{
                background: '#fff',
                border: '1px solid rgba(66,154,226,0.08)',
                boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
              }}
            >
              <div className="h-44 overflow-hidden relative">
                <img
                  src={r.img}
                  alt={r.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Tag overlay */}
                <div
                  className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-xs font-bold"
                  style={{
                    background: 'rgba(255,255,255,0.90)',
                    color: '#429AE2',
                    backdropFilter: 'blur(8px)',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                  }}
                >
                  {r.tag}
                </div>
              </div>
              <div className="p-5">
                <h3
                  className="font-bold mb-2 text-sm"
                  style={{ fontFamily: 'Sora, sans-serif', color: '#0F172A' }}
                >
                  {r.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#64748B' }}>
                  {r.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <motion.a
            href="#signup"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-sm"
            style={{
              background: 'linear-gradient(135deg, #429AE2, #2D87D4)',
              color: '#FFFFFF',
              boxShadow: '0 4px 20px rgba(66,154,226,0.28)',
            }}
            whileHover={{ scale: 1.04, boxShadow: '0 8px 30px rgba(66,154,226,0.40)' }}
            whileTap={{ scale: 0.97 }}
          >
            Start your journey today
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
