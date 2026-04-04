import { useState, useRef } from 'react'
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    question: 'Is QApps free to use?',
    answer: 'Yes, QApps is 100% free for students. You can create your profile, browse universities, and submit applications at no cost. There are no hidden fees or premium tiers — our service is funded by partner universities.',
  },
  {
    question: 'How many universities can I apply to?',
    answer: 'You can apply to as many universities as you want with a single profile. There is no limit. Many students apply to 3–5 universities to maximize their chances of acceptance and scholarship opportunities.',
  },
  {
    question: 'Do I need to know Russian or Kazakh to study in Kazakhstan?',
    answer: 'Not at all! We offer 100+ English-taught programs across all partner universities. Many universities also offer foundation programs to help international students learn Russian or Kazakh if they choose to.',
  },
  {
    question: 'What documents do I need to apply?',
    answer: 'Typically you need: a valid passport, high school transcript (or equivalent), standardized test scores (if applicable), a personal statement, and a recommendation letter. Upload everything once — QApps handles the rest for each university.',
  },
  {
    question: 'How long does the application process take?',
    answer: 'Creating your profile takes about 15 minutes. Once submitted, most universities respond within 2–4 weeks. QApps provides real-time tracking so you always know the status of every application.',
  },
  {
    question: 'Are scholarships available for international students?',
    answer: 'Absolutely! Many of our partner universities offer scholarships covering 50–100% of tuition. QApps automatically matches you with scholarships you qualify for based on your profile and academic record.',
  },
  {
    question: 'How much does it cost to study and live in Kazakhstan?',
    answer: 'Tuition ranges from $2,000–4,000 per year. Monthly living costs (rent, food, transport) average $300–500 depending on the city. Almaty and Astana are the most popular choices, offering a high quality of life at a fraction of Western prices.',
  },
]

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      className="rounded-2xl transition-all relative group"
      style={{
        background: open ? '#F8FBFF' : '#FFFFFF',
        border: `1px solid ${open ? 'rgba(66,154,226,0.2)' : 'rgba(66,154,226,0.08)'}`,
      }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ borderColor: 'rgba(66,154,226,0.2)' }}
    >
      {open && (
        <motion.div
          className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
          style={{ background: 'linear-gradient(to bottom, #429AE2, #2D87D4)' }}
          layoutId="activeBorder"
        />
      )}
      <button
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
        onClick={() => setOpen(!open)}
      >
        <span
          className="text-[15px] font-bold transition-colors duration-200"
          style={{ color: open ? '#0F172A' : '#1E293B', fontFamily: 'Sora, sans-serif' }}
        >
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0, backgroundColor: open ? 'rgba(66,154,226,0.1)' : 'rgba(241,245,249,0.5)' }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors group-hover:bg-blue-50"
        >
          <ChevronDown size={16} strokeWidth={3} style={{ color: open ? '#429AE2' : '#64748B' }} />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 text-[15px] leading-relaxed" style={{ color: '#475569' }}>
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} id="faq" className="py-28 relative overflow-hidden bg-white">
      <div className="absolute inset-0 bg-dot-pattern opacity-15 pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-5 sm:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6 badge-shimmer"
            style={{ color: '#2D87D4', border: '1px solid rgba(66,154,226,0.15)' }}>
            <HelpCircle size={12} /> Got Questions?
          </div>
          <h2 className="font-bold mb-5 tracking-tight" style={{
            fontFamily: 'Sora, sans-serif',
            color: '#0F172A',
            fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
            letterSpacing: '-0.025em',
          }}>
            Frequently Asked Questions
          </h2>
          <p className="text-lg max-w-lg mx-auto" style={{ color: '#475569' }}>
            Everything you need to know about studying in Kazakhstan through QApps.
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="space-y-3 relative z-10">
          {inView && faqs.map((faq, i) => <FAQItem key={i} faq={faq} index={i} />)}
        </div>

        {/* Support CTA */}
        <motion.div
          className="mt-12 text-center p-8 rounded-3xl"
          style={{ background: 'linear-gradient(135deg, #F8FBFF, #EFF6FF)', border: '1px solid rgba(66,154,226,0.1)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
        >
          <div className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center bg-white shadow-sm border border-blue-100">
            <MessageCircle size={20} color="#429AE2" />
          </div>
          <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Sora', color: '#0F172A' }}>Still have questions?</h3>
          <p className="text-sm mb-5 max-w-sm mx-auto" style={{ color: '#64748B' }}>Can't find the answer you're looking for? Please chat with our friendly team.</p>
          <a href="#contact"
             className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold transition-all hover:-translate-y-0.5 shadow-sm hover:shadow-md"
             style={{ background: '#FFFFFF', color: '#429AE2', border: '1px solid rgba(66,154,226,0.2)' }}>
            Get in touch
          </a>
        </motion.div>
      </div>
    </section>
  )
}
