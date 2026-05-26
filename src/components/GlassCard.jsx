import { motion } from 'framer-motion'

export default function GlassCard({ children, className = '', delay = 0, hover = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay }}
      whileHover={hover ? { y: -6, transition: { duration: 0.3 } } : undefined}
      className={`bg-white/60 backdrop-blur-xl border border-primary-50/50 rounded-3xl shadow-[0_8px_32px_rgba(137,0,79,0.06)] ${
        hover ? 'hover:shadow-[0_16px_48px_rgba(137,0,79,0.12)] hover:border-primary-200/30' : ''
      } transition-all duration-500 ${className}`}
    >
      {children}
    </motion.div>
  )
}
