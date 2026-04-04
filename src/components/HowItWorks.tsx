import { useRef } from 'react'
import { UserPlus, Search, Send, ArrowRight } from 'lucide-react'
import { motion, useInView } from 'framer-motion'

const steps = [
  {
    icon: UserPlus,
    number: '1',
    title: 'Create Your Profile',
    description: 'Fill out your personal info and academic background once. Upload documents and we handle the rest.',
    color: '#429AE2',
  },
  {
    icon: Search,
    number: '2',
    title: 'Choose Universities',
    description: 'Browse 50+ accredited universities. Filter by program, location, tuition, and language of instruction.',
    color: '#6CB4F0',
  },
  {
    icon: Send,
    number: '3',
    title: 'Submit & Track',
    description: 'Apply to multiple universities with one click. Track every application in real-time from your dashboard.',
    color: '#1D7DC5',
  },
]

export default function HowItWorks() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} id="how-it-works" className="py-24 lg:py-32 relative overflow-hidden bg-white">
      {/* Minimal background grid and gradients */}
      <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(66,154,226,0.1), transparent)' }} />
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.1] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        
        {/* Header */}
        <motion.div
           className="text-center mb-20 lg:mb-28"
           initial={{ opacity: 0, y: 20 }}
           animate={inView ? { opacity: 1, y: 0 } : {}}
           transition={{ duration: 0.6 }}
         >
           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6 badge-shimmer"
             style={{ color: '#2D87D4', border: '1px solid rgba(66,154,226,0.15)' }}>
             Simple Process
           </div>
           <h2 className="font-bold mb-5 tracking-tight" style={{
             fontFamily: 'Sora, sans-serif',
             color: '#0F172A',
             fontSize: 'clamp(2rem, 4vw, 3rem)',
             letterSpacing: '-0.025em',
           }}>
             How It Works
           </h2>
           <p className="text-lg max-w-xl mx-auto" style={{ color: '#475569' }}>
             We've simplified university admissions into three seamless steps, bringing you closer to your dream education.
           </p>
         </motion.div>

        {/* Steps container */}
        <div className="grid md:grid-cols-3 gap-12 lg:gap-8 relative">
          
          {/* Animated Connecting Line (Hidden on mobile) */}
          <div className="hidden md:block absolute top-[3.5rem] left-[16%] right-[16%] z-0">
            <div className="absolute inset-x-0 top-0 h-[2px] bg-slate-100" />
            <motion.div
              className="absolute inset-x-0 top-0 h-[2px]"
              style={{
                background: 'linear-gradient(90deg, #429AE2, #6CB4F0, #1D7DC5)',
                boxShadow: '0 0 12px rgba(66,154,226,0.4)',
                transformOrigin: 'left',
              }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={inView ? { scaleX: 1, opacity: 1 } : {}}
              transition={{ delay: 0.6, duration: 1.5, ease: 'easeInOut' }}
            />
          </div>

          {/* Step Cards */}
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="relative z-10 flex flex-col items-center text-center group"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Premium Icon Container */}
              <div className="relative mb-8 pt-4">
                {/* Subtle Glow Behind Everything */}
                <div className="absolute inset-0 rounded-full blur-[30px] opacity-0 group-hover:opacity-30 transition-opacity duration-700"
                     style={{ background: step.color }} />
                
                {/* Outer Ring */}
                <div className="relative w-28 h-28 rounded-full flex items-center justify-center transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-xl"
                     style={{ 
                       background: 'linear-gradient(180deg, #FFFFFF 0%, #f8fafc 100%)', 
                       border: '1px solid #e2e8f0',
                       boxShadow: '0 12px 32px rgba(0,0,0,0.03)' 
                     }}>
                  
                  {/* Inner Solid Circle */}
                  <div className="w-[72px] h-[72px] rounded-full flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.15]"
                       style={{ 
                         background: `linear-gradient(135deg, ${step.color}, ${step.color}e6)`, 
                         boxShadow: `inset 0 2px 10px rgba(255,255,255,0.4), 0 8px 24px ${step.color}50` 
                       }}>
                    <step.icon size={28} color="#FFFFFF" strokeWidth={2} />
                  </div>
                </div>

                {/* Step Number Badge */}
                <div className="absolute top-2 right-[-8px] w-8 h-8 rounded-full bg-white flex items-center justify-center text-sm font-bold shadow-lg border border-slate-100 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 z-20" 
                     style={{ color: step.color }}>
                  {step.number}
                </div>
              </div>

              {/* Text Content */}
              <h3 className="font-bold text-xl mb-3 transition-colors duration-300" 
                  style={{ fontFamily: 'Sora, sans-serif', color: '#0F172A' }}>
                {step.title}
              </h3>
              <p className="text-[15px] leading-relaxed max-w-[260px] mx-auto transition-colors duration-300 text-slate-500 group-hover:text-slate-700">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
           className="text-center mt-16 lg:mt-24"
           initial={{ opacity: 0, y: 15 }}
           animate={inView ? { opacity: 1, y: 0 } : {}}
           transition={{ delay: 0.8, duration: 0.5 }}
         >
           <motion.a
             href="#signup"
             className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-[15px] font-semibold group relative overflow-hidden transition-all"
             style={{
               background: 'linear-gradient(135deg, #429AE2, #2D87D4)',
               color: '#FFFFFF',
               boxShadow: '0 8px 24px rgba(66,154,226,0.3)',
             }}
             whileHover={{ scale: 1.04, boxShadow: '0 12px 32px rgba(66,154,226,0.45)' }}
             whileTap={{ scale: 0.96 }}
           >
             <span className="relative z-10 flex items-center gap-2">Start Your Application <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></span>
             <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent,rgba(255,255,255,0.25),transparent)] -translate-x-[150%] skew-x-[-20deg] group-hover:animate-[shine_1s_ease-in-out_forwards]" />
           </motion.a>
         </motion.div>
      </div>
    </section>
  )
}
