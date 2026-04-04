import { useState, useEffect } from 'react'
import { Menu, X, Heart, Sparkles } from 'lucide-react'
import { motion, useScroll, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Find Colleges', href: '#universities' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Why Kazakhstan', href: '#why-kazakhstan' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handle)
    return () => window.removeEventListener('scroll', handle)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-1' : 'py-3'
        }`}
      >
        {/* Glassmorphism background wrapper */}
        <div 
          className="absolute inset-0 transition-opacity duration-500 pointer-events-none"
          style={{
            background: 'rgba(255,255,255,0.72)',
            backdropFilter: 'blur(16px)',
            borderBottom: '1px solid rgba(66,154,226,0.08)',
            boxShadow: '0 4px 24px rgba(0,0,0,0.03)',
            opacity: scrolled ? 1 : 0
          }}
        />

        {/* Scroll Progress Indicator */}
        <motion.div
          className="absolute bottom-0 left-0 h-[2px] origin-left z-10"
          style={{ scaleX: scrollYProgress, background: 'linear-gradient(to right, #429AE2, #6CB4F0)' }}
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <div className="flex items-center justify-between h-[64px]">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group">
              <motion.img
                src="/logo.png"
                alt="QApps"
                className="w-10 h-10 object-contain relative z-10"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              />
              <span className="font-bold text-[18px] tracking-tight ml-1" style={{ fontFamily: 'Sora, sans-serif', color: '#0F172A' }}>
                QApps
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1 bg-white/40 px-2 py-1.5 rounded-2xl border border-transparent hover:border-blue-100/50 transition-all duration-300">
              {navLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="relative px-4 py-2 text-sm font-semibold rounded-xl text-slate-600 transition-colors hover:text-slate-900 group"
                >
                  {l.label}
                  <span className="absolute bottom-1 left-4 right-4 h-[2px] bg-blue-500 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out opacity-0 group-hover:opacity-100" />
                </a>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="hidden md:flex items-center gap-2.5">
              <a href="#earn"
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wide rounded-xl transition-all duration-200 hover:bg-slate-100"
                style={{ color: '#64748B' }}>
                <Sparkles size={13} style={{ color: '#F59E0B' }} /> Earn $
              </a>
              <div className="w-px h-5 bg-slate-200 mx-1" />
              <a href="#login"
                className="px-4 py-2 text-sm font-bold transition-all duration-200 rounded-xl hover:bg-slate-100"
                style={{ color: '#0F172A' }}>
                Log in
              </a>
              <motion.a href="#signup"
                className="px-5 py-2.5 text-sm font-bold rounded-xl relative overflow-hidden group"
                style={{
                  background: 'linear-gradient(135deg, #0F172A, #1E293B)',
                  color: '#FFFFFF',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
                }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent,rgba(255,255,255,0.1),transparent)] -translate-x-[150%] skew-x-[-20deg] group-hover:animate-[shine_1s_ease-in-out_forwards]" />
                <span className="relative z-10">Get Started</span>
              </motion.a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 rounded-xl border border-slate-100 bg-white shadow-sm"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <AnimatePresence mode="wait">
                {menuOpen ? (
                  <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <X size={20} color="#0F172A" strokeWidth={2.5} />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Menu size={20} color="#0F172A" strokeWidth={2.5} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="md:hidden absolute top-full left-0 right-0 border-t border-slate-100/50 shadow-2xl"
              style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(20px)' }}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="px-5 py-6 flex flex-col gap-1.5">
                {navLinks.map((l, i) => (
                  <motion.a
                    key={l.label}
                    href={l.href}
                    className="block px-4 py-3.5 text-base font-bold rounded-2xl hover:bg-slate-50 transition-colors"
                    style={{ color: '#0F172A' }}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 + 0.1 }}
                  >
                    {l.label}
                  </motion.a>
                ))}
                <div className="h-px bg-slate-100 my-3" />
                <motion.a href="#login"
                  className="text-center py-3.5 text-sm font-bold rounded-2xl border border-slate-200"
                  style={{ color: '#0F172A' }}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                  Log in
                </motion.a>
                <motion.a href="#signup"
                  className="text-center py-3.5 text-sm font-bold rounded-2xl text-white shadow-lg"
                  style={{ background: 'linear-gradient(135deg, #0F172A, #1E293B)' }}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
                  Get Started
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  )
}
