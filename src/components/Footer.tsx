import { ExternalLink, Heart, Mail } from 'lucide-react'
import { motion } from 'framer-motion'

const footerLinks = [
  { label: 'Find Colleges', href: '#universities' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Why Kazakhstan', href: '#why-kazakhstan' },
  { label: 'FAQ', href: '#faq' },
]

const legalLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms & Conditions', href: '#' },
  { label: 'Cookie Policy', href: '#' },
  { label: 'Acceptable Use', href: '#' },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ background: '#F8FBFF' }}>
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-[0.03] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #429AE2, transparent 60%)', transform: 'translate(30%, -30%)' }} />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full opacity-[0.02] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #1D7DC5, transparent 60%)', transform: 'translate(-30%, 40%)' }} />

      {/* Top animated divider */}
      <div className="h-[1px] w-full" style={{ background: 'linear-gradient(to right, transparent, rgba(66,154,226,0.2), transparent)' }} />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        {/* Newsletter row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 py-14"
          style={{ borderBottom: '1px solid rgba(66,154,226,0.08)' }}>
          <div>
            <h3 className="font-bold text-xl mb-1.5" style={{ fontFamily: 'Sora', color: '#0F172A' }}>
              Join our newsletter
            </h3>
            <p className="text-sm max-w-md" style={{ color: '#64748B' }}>
              Get the latest application deadlines, scholarship opportunities, and student life stories from Kazakhstan.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto focus-gradient rounded-2xl p-1 transition-all">
            <div className="relative flex-1 md:w-80">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#94A3B8' }} />
              <input type="email" placeholder="Enter your email address"
                className="w-full pl-12 pr-4 py-3.5 rounded-xl text-sm outline-none transition-all duration-300"
                style={{ background: '#FFFFFF', border: '1px solid rgba(66,154,226,0.15)', color: '#0F172A' }} />
            </div>
            <motion.button
              className="px-6 py-3.5 rounded-xl text-sm font-semibold transition-all flex-shrink-0"
              style={{ background: '#0F172A', color: '#FFFFFF', boxShadow: '0 4px 16px rgba(0,0,0,0.1)' }}
              whileHover={{ scale: 1.02, background: '#1E293B' }}
              whileTap={{ scale: 0.98 }}
            >
              Subscribe
            </motion.button>
          </div>
        </div>

        {/* Main content grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 py-16">
          {/* Brand Col */}
          <div className="lg:col-span-5 pr-4">
            <div className="flex items-center gap-3 mb-6">
              <motion.div className="w-10 h-10 rounded-[14px] flex items-center justify-center relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #429AE2, #2D87D4)', boxShadow: '0 4px 16px rgba(66,154,226,0.30)' }}
                whileHover={{ rotate: 5, scale: 1.05 }}>
                <span className="font-bold text-[15px] relative z-10" style={{ color: '#FFFFFF', fontFamily: 'Sora' }}>Q</span>
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 to-white/30" />
              </motion.div>
              <span className="font-bold text-lg" style={{ fontFamily: 'Sora', color: '#0F172A' }}>QApps</span>
            </div>
            <p className="text-sm leading-relaxed mb-8 max-w-sm" style={{ color: '#64748B' }}>
              The official centralized platform for admission to universities in Kazakhstan. One application, dozens of universities, endless possibilities for your future.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://www.instagram.com/qapp.global/" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                style={{ background: '#FFFFFF', color: '#429AE2', border: '1px solid rgba(66,154,226,0.15)', boxShadow: '0 2px 8px rgba(66,154,226,0.05)' }}>
                IG
              </a>
              <a href="https://astanahub.com/" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-medium transition-all duration-300 hover:-translate-y-1"
                style={{ background: 'rgba(66,154,226,0.04)', color: '#475569', border: '1px solid rgba(66,154,226,0.10)' }}>
                Astana Hub <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* Links 1 */}
          <div className="lg:col-span-3 lg:col-start-7">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] mb-6" style={{ color: '#0F172A' }}>Platform</h4>
            <ul className="space-y-4">
              {footerLinks.map(l => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm font-medium transition-colors hover:text-blue-500 inline-block position-relative border-b border-transparent hover:border-blue-500 pb-0.5"
                    style={{ color: '#64748B' }}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links 2 */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] mb-6" style={{ color: '#0F172A' }}>Legal Docs</h4>
            <ul className="space-y-4">
              {legalLinks.map(l => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm font-medium transition-colors hover:text-blue-500 inline-block position-relative border-b border-transparent hover:border-blue-500 pb-0.5"
                    style={{ color: '#64748B' }}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6"
          style={{ borderTop: '1px solid rgba(66,154,226,0.08)' }}>
          <p className="text-xs font-medium" style={{ color: '#94A3B8' }}>© 2025 QApps Global. All rights reserved.</p>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ background: 'rgba(66,154,226,0.04)' }}>
            <span className="text-[11px] font-medium" style={{ color: '#64748B' }}>Built with</span>
            <Heart size={10} fill="#429AE2" color="#429AE2" className="animate-pulse" />
            <span className="text-[11px] font-medium" style={{ color: '#64748B' }}>for students worldwide</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
