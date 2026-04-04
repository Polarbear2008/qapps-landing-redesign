import { useState, useRef } from 'react'
import { Search, ArrowRight, MapPin } from 'lucide-react'
import { motion, useInView } from 'framer-motion'

const suggestions = [
  'Nazarbayev University',
  'KIMEP University',
  'Al-Farabi KazNU',
  'KBTU',
  'Satbayev University',
]

export default function UniversitySearch() {
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-28 relative overflow-hidden" id="universities">
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0 animate-gradient" style={{
        background: 'linear-gradient(135deg, #1D7DC5 0%, #2D87D4 30%, #429AE2 60%, #1D7DC5 100%)',
        backgroundSize: '200% 200%',
      }} />

      {/* Organic floating blobs */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full opacity-[0.15] animate-mesh"
        style={{ background: 'radial-gradient(circle, #FFFFFF, transparent 70%)' }} />
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full opacity-[0.12] animate-mesh"
        style={{ background: 'radial-gradient(circle, #EBF4FD, transparent 70%)', animationDelay: '-5s' }} />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />

      <div className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6 shadow-[inset_0_1px_rgba(255,255,255,0.4)]"
            style={{ background: 'rgba(255,255,255,0.15)', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.2)' }}>
            <MapPin size={12} /> Search Directory
          </div>

          <h2 className="font-bold mb-5 tracking-tight" style={{
            fontFamily: 'Sora, sans-serif',
            color: '#FFFFFF',
            fontSize: 'clamp(2rem, 4vw, 3.25rem)',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
          }}>
            Find Your <span className="opacity-80 italic">Perfect</span> University
          </h2>
          <p className="text-lg mb-12 max-w-xl mx-auto leading-relaxed" style={{ color: 'rgba(255,255,255,0.85)' }}>
            Search from over 50 accredited institutions across Kazakhstan. Filter by program, city, or tuition.
          </p>
        </motion.div>

        {/* Central Search Bar */}
        <motion.div
          className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-10 relative z-20"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.6, type: 'spring' }}
        >
          <div className="relative flex-1">
            <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2" style={{ color: focused ? '#429AE2' : '#94A3B8' }} />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 200)}
              placeholder="E.g. Computer Science in Almaty..."
              className="w-full pl-14 pr-5 py-5 rounded-2xl text-base outline-none transition-all duration-300"
              style={{
                background: 'rgba(255,255,255,0.95)',
                color: '#0F172A',
                boxShadow: focused ? '0 16px 48px rgba(0,0,0,0.2), 0 0 0 4px rgba(255,255,255,0.3)' : '0 8px 32px rgba(0,0,0,0.1)',
                backdropFilter: 'blur(8px)',
              }}
            />
            
            {/* Auto-suggest dropdown */}
            {focused && query.length === 0 && (
              <motion.div
                className="absolute top-[calc(100%+12px)] left-0 right-0 rounded-2xl overflow-hidden shadow-2xl text-left bg-white"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ border: '1px solid rgba(0,0,0,0.1)' }}
              >
                <div className="px-5 py-3 text-[11px] font-bold uppercase tracking-widest bg-slate-50" style={{ color: '#94A3B8' }}>
                  Top Searched Universities
                </div>
                {suggestions.map((s, i) => (
                  <button key={s} onMouseDown={() => setQuery(s)}
                    className="w-full text-left px-5 py-3.5 text-sm font-medium transition-colors hover:bg-blue-50/70 border-b border-slate-50 last:border-0 flex items-center justify-between group"
                    style={{ color: '#1E293B' }}>
                    {s}
                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-blue-500" />
                  </button>
                ))}
              </motion.div>
            )}
          </div>
          
          <button className="inline-flex items-center justify-center gap-2 px-8 py-5 rounded-2xl font-bold text-sm transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] flex-shrink-0 relative overflow-hidden group"
            style={{ background: '#0F172A', color: '#FFFFFF', boxShadow: '0 8px 32px rgba(0,0,0,0.25)' }}>
            <span className="relative z-10 flex items-center gap-2">Search <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></span>
            <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </motion.div>

        {/* Quick filters */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 relative z-10"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
        >
          <span className="text-sm font-medium text-white/70 mr-2">Popular tags:</span>
          {['IT & Engineering', 'Medicine', 'Business', 'Scholarships Available'].map((chip) => (
            <button key={chip} className="px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 hover:bg-white hover:text-blue-600"
              style={{ background: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.9)', border: '1px solid rgba(255,255,255,0.2)' }}
              onClick={() => setQuery(chip)}>
              {chip}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
