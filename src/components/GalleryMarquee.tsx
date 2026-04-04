import { useRef } from 'react'
import { Camera } from 'lucide-react'
import { motion, useInView } from 'framer-motion'

const row1 = [
  { src: 'https://images.unsplash.com/photo-1677475191981-653bcfcc3cd2?q=80&w=600&auto=format&fit=crop', alt: 'Charyn Canyon', label: 'Charyn Canyon' },
  { src: 'https://images.unsplash.com/photo-1671894618012-b1f9d305a97f?q=80&w=600&auto=format&fit=crop', alt: 'Nazarbayev University', label: 'Nazarbayev University' },
  { src: 'https://images.unsplash.com/photo-1768346131597-e1f0b28e076f?q=80&w=600&auto=format&fit=crop', alt: 'Mountain landscape', label: 'Tien Shan Mountains' },
  { src: 'https://images.unsplash.com/photo-1645056153316-3139119fba9f?q=80&w=600&auto=format&fit=crop', alt: 'Almaty mountains', label: 'Almaty' },
  { src: 'https://images.unsplash.com/photo-1557841066-eefe351308b3?q=80&w=600&auto=format&fit=crop', alt: 'Students', label: 'Campus Life' },
]

const row2 = [
  { src: 'https://images.unsplash.com/photo-1666975823342-3b755b3784d4?q=80&w=600&auto=format&fit=crop', alt: 'Architecture', label: 'Modern Astana' },
  { src: 'https://images.unsplash.com/photo-1759167632969-40af999ef00d?q=80&w=600&auto=format&fit=crop', alt: 'Modern building', label: 'Khan Shatyr' },
  { src: 'https://images.unsplash.com/photo-1708928312136-2fccea37566b?q=80&w=600&auto=format&fit=crop', alt: 'City landscape', label: 'City Views' },
  { src: 'https://images.unsplash.com/photo-1659651117607-d2b397cf100f?q=80&w=600&auto=format&fit=crop', alt: 'Mountains', label: 'Big Almaty Lake' },
  { src: 'https://images.unsplash.com/photo-1624300189757-dd0473cbfd23?q=80&w=600&auto=format&fit=crop', alt: 'Vista', label: 'Natural Beauty' },
]

interface Photo { src: string; alt: string; label: string }

function Row({ photos, reverse = false }: { photos: Photo[]; reverse?: boolean }) {
  const doubled = [...photos, ...photos]
  return (
    <div className="overflow-hidden mask-fade-x">
      <div
        className={`flex gap-4 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee-slow'}`}
        style={{ width: 'max-content' }}
      >
        {doubled.map((p, i) => (
          <div
            key={i}
            className="flex-shrink-0 rounded-2xl overflow-hidden relative group cursor-pointer"
            style={{ width: '17rem', height: '11rem' }}
          >
            <img
              src={p.src}
              alt={p.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Hover overlay with label */}
            <div
              className="absolute inset-0 flex items-end justify-start p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 60%)',
              }}
            >
              <span className="text-xs font-semibold text-white" style={{ fontFamily: 'Sora' }}>
                {p.label}
              </span>
            </div>
            {/* Subtle border */}
            <div className="absolute inset-0 rounded-2xl" style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1)' }} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function GalleryMarquee() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section ref={ref} className="py-28 relative overflow-hidden" style={{ background: '#FFFFFF' }}>
      <div className="absolute inset-0 bg-dot-pattern opacity-15" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 mb-14 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-5 badge-shimmer"
            style={{ color: '#2D87D4', border: '1px solid rgba(66,154,226,0.15)' }}
          >
            <Camera size={11} />
            More Than Just Education
          </div>
          <h2
            className="font-bold tracking-tight mb-4"
            style={{
              fontFamily: 'Sora, sans-serif',
              color: '#0F172A',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
              letterSpacing: '-0.025em',
            }}
          >
            Experience Kazakhstan
          </h2>
          <p className="text-lg max-w-lg mx-auto" style={{ color: '#475569' }}>
            Where ancient traditions meet futuristic cities, and nature takes your breath away.
          </p>
        </motion.div>
      </div>

      <div className="space-y-4">
        <Row photos={row1} />
        <Row photos={row2} reverse />
      </div>
    </section>
  )
}
