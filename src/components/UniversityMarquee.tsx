import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const logos = [
  { name: 'KIMEP', url: 'https://xcyxuepjgfhyzaczpelc.supabase.co/storage/v1/object/public/uni_logos/kimep.png' },
  { name: 'MNU', url: 'https://xcyxuepjgfhyzaczpelc.supabase.co/storage/v1/object/public/uni_logos/mnu.png' },
  { name: 'Satbayev', url: 'https://xcyxuepjgfhyzaczpelc.supabase.co/storage/v1/object/public/uni_logos/satbayev.png' },
  { name: 'AlmaU', url: 'https://xcyxuepjgfhyzaczpelc.supabase.co/storage/v1/object/public/uni_logos/almau.png' },
  { name: 'ATU', url: 'https://xcyxuepjgfhyzaczpelc.supabase.co/storage/v1/object/public/uni_logos/atu.png' },
  { name: 'AUES', url: 'https://xcyxuepjgfhyzaczpelc.supabase.co/storage/v1/object/public/uni_logos/aues.png' },
  { name: 'Altynsarin', url: 'https://xcyxuepjgfhyzaczpelc.supabase.co/storage/v1/object/public/uni_logos/altynsarin.png' },
  { name: 'Atyrau Oil & Gas', url: 'https://xcyxuepjgfhyzaczpelc.supabase.co/storage/v1/object/public/uni_logos/atyrau-oil-gas.png' },
  { name: 'Dosmukhamedov', url: 'https://xcyxuepjgfhyzaczpelc.supabase.co/storage/v1/object/public/uni_logos/dosmukhamedov.png' },
]

const doubled = [...logos, ...logos]

export default function UniversityMarquee() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <section
      ref={ref}
      className="py-16 relative overflow-hidden"
      style={{ background: '#FAFCFF' }}
    >
      {/* Top & bottom subtle borders */}
      <div className="absolute top-0 inset-x-0 section-divider" />
      <div className="absolute bottom-0 inset-x-0 section-divider" />

      <motion.div
        className="max-w-7xl mx-auto px-5 mb-10 text-center"
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: '#94A3B8' }}>
          Trusted by leading universities in Kazakhstan
        </p>
      </motion.div>

      <div className="overflow-hidden mask-fade-x">
        <div className="flex gap-12 animate-marquee" style={{ width: 'max-content' }}>
          {doubled.map((logo, i) => (
            <div
              key={i}
              className="flex items-center justify-center flex-shrink-0 h-14 px-4 rounded-xl transition-all duration-300 hover:bg-white hover:shadow-sm"
              style={{ width: '9rem' }}
            >
              <img
                src={logo.url}
                alt={`${logo.name} logo`}
                className="max-h-10 w-auto object-contain transition-all duration-500 grayscale opacity-35 hover:grayscale-0 hover:opacity-100"
                style={{ maxWidth: '7.5rem' }}
                onError={e => {
                  const el = e.currentTarget
                  el.style.display = 'none'
                  const p = el.parentElement
                  if (p) {
                    p.innerHTML = `<span style="font-size:0.65rem;font-weight:700;color:#94A3B8;letter-spacing:0.05em;text-transform:uppercase">${logo.name}</span>`
                  }
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
