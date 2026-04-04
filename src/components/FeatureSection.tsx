import { useRef, useState, useEffect } from 'react'
import { CheckCircle, Clock, Award, MessageCircle, Send, Sparkles, ArrowRight, FileText, Shield } from 'lucide-react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const universities = ['Nazarbayev University', 'KIMEP University', 'Al-Farabi KazNU', 'KBTU']

const statusItems = [
  { icon: CheckCircle, color: '#22c55e', bg: 'rgba(34,197,94,0.06)', label: 'Application Accepted!', sub: 'Nazarbayev University confirmed' },
  { icon: Clock, color: '#429AE2', bg: 'rgba(66,154,226,0.06)', label: 'Interview Scheduled', sub: 'KIMEP — Tomorrow at 3 PM' },
  { icon: Award, color: '#f59e0b', bg: 'rgba(245,158,11,0.06)', label: 'Scholarship Matched!', sub: 'You qualify for 3 scholarships' },
  { icon: MessageCircle, color: '#8b5cf6', bg: 'rgba(139,92,246,0.06)', label: 'Expert Support', sub: 'Hi! Need help with your application?' },
]

const features = [
  { icon: FileText, title: 'Single application form', desc: 'Fill once, apply everywhere. No repetitive paperwork.' },
  { icon: Clock, title: 'Real-time status tracking', desc: 'Track every application from submission to acceptance.' },
  { icon: Shield, title: 'Upload docs once', desc: 'Documents verified and shared securely with universities.' },
  { icon: MessageCircle, title: 'Expert guidance', desc: 'Get personalized support at every step of the journey.' },
]

/* ── Interactive mockup with animated status timeline ── */
function InteractiveMockup({ inView }: { inView: boolean }) {
  const [activeStatus, setActiveStatus] = useState(-1)

  useEffect(() => {
    if (!inView) return
    let i = 0
    const timer = setInterval(() => {
      setActiveStatus(i)
      i++
      if (i >= statusItems.length) clearInterval(timer)
    }, 800) // Slower pacing for a premium feel
    return () => clearInterval(timer)
  }, [inView])

  return (
    <motion.div
      className="relative rounded-3xl p-6 sm:p-8 overflow-hidden z-10"
      style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(24px)',
        border: '1px solid rgba(255, 255, 255, 0.8)',
        boxShadow: '0 24px 80px rgba(66, 154, 226, 0.12), inset 0 0 0 1px rgba(255,255,255,1)',
      }}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay: 0.3, duration: 0.7, type: 'spring', bounce: 0.15 }}
    >
      {/* Decorative gradient blur inside the card */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100/50 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3 animate-pulse-glow" />

      {/* Header Profile */}
      <div className="flex items-center justify-between mb-7">
        <div className="flex items-center gap-3.5">
           <div className="w-12 h-12 rounded-full hidden sm:flex items-center justify-center relative shadow-sm" style={{ background: '#F8FAFC', border: '1px solid #E2E8F0' }}>
               <img src="/logo.png" className="w-7 h-7 object-contain" alt="Profile" />
               <motion.div 
                 className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white"
                 style={{ background: '#10B981' }}
               />
           </div>
           <div>
             <h3 className="font-bold text-lg leading-tight tracking-tight text-slate-900" style={{ fontFamily: 'Sora' }}>Alikhan C.</h3>
             <p className="text-[13px] text-slate-500 font-medium">Common App ID: #9042</p>
           </div>
        </div>
        <motion.div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
          style={{ background: 'rgba(34,197,94,0.08)' }}
        >
          <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#22c55e', boxShadow: '0 0 8px rgba(34,197,94,0.6)' }} />
          <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: '#16a34a' }}>Live</span>
        </motion.div>
      </div>

      {/* Program Summary Card */}
      <motion.div 
        className="mb-8 p-4 rounded-2xl relative overflow-hidden group shadow-sm bg-white"
        style={{ 
          border: '1px solid rgba(66,154,226,0.15)',
        }}
        whileHover={{ scale: 1.015, boxShadow: '0 8px 24px rgba(66,154,226,0.08)' }}
        transition={{ duration: 0.3 }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent,rgba(66,154,226,0.03),transparent)] -translate-x-[150%] skew-x-[-20deg] group-hover:animate-[shine_1.5s_ease-in-out_forwards]" />
        
        <div className="flex justify-between items-start mb-4 relative z-10">
          <div>
            <div className="font-bold text-[15px] text-slate-900 mb-1.5" style={{ fontFamily: 'Sora' }}>BSc Computer Science</div>
            <div className="text-[11px] font-bold uppercase tracking-wide px-2 py-1 rounded inline-flex items-center gap-1.5" style={{ background: '#E0F2FE', color: '#0369A1' }}>
              <div className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
              Undergraduate
            </div>
          </div>
          <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100">
            <Shield size={16} className="text-blue-500" />
          </div>
        </div>
        
        {/* Selected Universities */}
        <div className="pt-3 border-t border-slate-100 relative z-10">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2.5">Sending To</p>
          <div className="flex flex-wrap gap-2">
            {universities.map((u, i) => (
              <motion.div
                key={u}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-50 border border-slate-200 text-slate-600 transition-colors hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 hover:shadow-sm"
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <div className="w-4 h-4 rounded bg-white shadow-sm border border-slate-100 flex items-center justify-center">
                  <span className="text-[8px] text-blue-600 font-bold">{u[0]}</span>
                </div>
                {u}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Timeline Status Feed */}
      <div className="relative pl-3">
        {/* Connection line */}
        <div className="absolute top-3 bottom-8 left-[23px] w-[2px] bg-slate-100 rounded-full" />
        
        <div className="space-y-4">
          {statusItems.map((item, i) => {
            const isVisible = activeStatus >= i;
            const isCurrent = activeStatus === i;
            
            return (
              <motion.div
                key={i}
                className="relative flex gap-4 overflow-hidden"
                initial={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
                animate={isVisible ? { opacity: 1, x: 0, height: 'auto', marginBottom: 16 } : {}}
                transition={{ duration: 0.4, type: 'spring', bounce: 0.2 }}
              >
                 {/* Icon Node */}
                 <div className="relative z-10 w-7 h-7 rounded-full flex items-center justify-center mt-1.5 flex-shrink-0"
                   style={{ 
                     background: isVisible ? item.color : '#E2E8F0',
                     boxShadow: isCurrent ? `0 0 0 4px ${item.color}33` : '0 0 0 4px #FFFFFF',
                     transition: 'all 0.3s ease'
                   }}>
                   <item.icon size={12} className="text-white" />
                   {isCurrent && (
                     <span className="absolute -inset-1 rounded-full border border-current opacity-60 animate-ping" style={{ color: item.color }} />
                   )}
                 </div>

                 {/* Content Bubble */}
                 <motion.div 
                   className="flex-1 p-3.5 rounded-2xl bg-white transition-all duration-300"
                   style={{ 
                     border: isCurrent ? `1px solid ${item.color}40` : '1px solid #E2E8F0',
                     boxShadow: isCurrent ? `0 4px 20px ${item.color}15` : '0 2px 6px rgba(0,0,0,0.02)',
                   }}
                   whileHover={{ y: -2, boxShadow: `0 8px 24px ${item.color}20` }}
                 >
                   <div className="flex items-center justify-between mb-1">
                     <span className="text-[13px] font-bold text-slate-800 tracking-tight" style={{ fontFamily: 'Sora' }}>{item.label}</span>
                     <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Just now</span>
                   </div>
                   <p className="text-xs text-slate-500 leading-relaxed">{item.sub}</p>
                 </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}


export default function FeatureSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-28 overflow-hidden relative noise-overlay" style={{ background: '#FFFFFF' }}>
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-14 xl:gap-24 items-center">
          {/* ── Text side ── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6 badge-shimmer"
                style={{ color: '#2D87D4', border: '1px solid rgba(66,154,226,0.15)' }}>
                <Sparkles size={11} style={{ color: '#429AE2' }} />
                Common Application
              </div>
              <h2 className="font-bold mb-5 tracking-tight" style={{
                fontFamily: 'Sora, sans-serif',
                color: '#0F172A',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
                lineHeight: 1.12,
                letterSpacing: '-0.025em',
              }}>
                One Profile —{' '}
                <br />
                <span className="text-gradient">Multiple Universities</span>
              </h2>
              <p className="text-base leading-relaxed mb-10" style={{ color: '#475569', maxWidth: '28rem' }}>
                One platform, endless possibilities. Apply to multiple universities without the
                paperwork nightmare. Submit once, reach dozens of top institutions.
              </p>
            </motion.div>

            {/* Feature grid */}
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-3.5 p-4 rounded-2xl group"
                  style={{
                    background: 'rgba(66,154,226,0.02)',
                    border: '1px solid rgba(66,154,226,0.06)',
                    transition: 'all 0.3s ease',
                  }}
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.08 + 0.2 }}
                  whileHover={{ background: 'rgba(66,154,226,0.05)', y: -2, boxShadow: '0 8px 24px rgba(66,154,226,0.08)' }}
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                    style={{ background: 'linear-gradient(135deg, rgba(66,154,226,0.10), rgba(66,154,226,0.04))' }}>
                    <f.icon size={16} style={{ color: '#429AE2' }} />
                  </div>
                  <div>
                    <p className="text-sm font-bold mb-1" style={{ color: '#0F172A', fontFamily: 'Sora' }}>{f.title}</p>
                    <p className="text-xs leading-relaxed" style={{ color: '#64748B' }}>{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#signup"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl text-sm font-semibold"
              style={{
                background: 'linear-gradient(135deg, #429AE2, #2D87D4)',
                color: '#FFFFFF',
                boxShadow: '0 4px 20px rgba(66,154,226,0.28)',
              }}
              whileHover={{ scale: 1.04, boxShadow: '0 8px 30px rgba(66,154,226,0.40)' }}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
            >
              Start your application <ArrowRight size={15} />
            </motion.a>
          </div>

          {/* ── Interactive mockup side ── */}
          <div className="relative">
            {/* Glow */}
            <div className="absolute -inset-8 rounded-3xl opacity-15 blur-3xl"
              style={{ background: 'radial-gradient(circle, #429AE2, transparent 65%)' }} />

            {/* Floating Q badge */}
            <motion.div
              className="absolute -top-3 -right-3 w-12 h-12 rounded-2xl flex items-center justify-center z-10"
              style={{
                background: 'linear-gradient(135deg, #429AE2, #2D87D4)',
                boxShadow: '0 8px 28px rgba(66,154,226,0.40)',
              }}
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="font-bold text-base" style={{ color: '#FFFFFF', fontFamily: 'Sora' }}>Q</span>
            </motion.div>

            <InteractiveMockup inView={inView} />
          </div>
        </div>
      </div>
    </section>
  )
}
