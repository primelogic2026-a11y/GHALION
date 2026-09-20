import { motion } from 'framer-motion'
import { inView, EASE } from '../../lib/motion'

/** The small gold rule + caps label that opens every section. */
export default function SectionLabel({ children, tone = 'dark', className = '' }) {
  const text = tone === 'dark' ? 'text-gold-deep' : 'text-gold'
  const rule = tone === 'dark' ? 'bg-gold-deep/45' : 'bg-gold/50'
  return (
    <motion.div
      className={`flex items-center gap-3 ${className}`}
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={inView}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <motion.span
        className={`block h-px ${rule}`}
        initial={{ width: 0 }}
        whileInView={{ width: 34 }}
        viewport={inView}
        transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
      />
      <span className={`font-mono text-[10px] tracking-micro uppercase ${text}`}>{children}</span>
    </motion.div>
  )
}
