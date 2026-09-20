import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { EASE } from '../lib/motion'
import { useReducedMotion } from '../lib/hooks'

/**
 * Dune-sweep intro. Holds until the hero image is decoded (capped at 2.6s so a
 * slow connection never traps the visitor behind a curtain).
 */
export default function Preloader({ onDone }) {
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(!reduced)
  const [pct, setPct] = useState(0)

  useEffect(() => {
    if (reduced) {
      onDone?.()
      return
    }
    let done = false
    const finish = () => {
      if (done) return
      done = true
      setPct(100)
      setTimeout(() => {
        setOpen(false)
        onDone?.()
      }, 520)
    }

    const img = new Image()
    img.src = '/img/tents-stars.jpg'
    img.decode?.().then(finish).catch(finish)
    img.onload = finish
    img.onerror = finish

    const tick = setInterval(() => setPct((p) => (p < 92 ? p + Math.random() * 9 : p)), 130)
    const cap = setTimeout(finish, 2600)
    return () => {
      clearInterval(tick)
      clearTimeout(cap)
    }
  }, [reduced, onDone])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[9998] flex flex-col items-center justify-center bg-ink"
          exit={{ y: '-100%', transition: { duration: 1, ease: EASE } }}
        >
          {/* dune silhouette sweeping up */}
          <motion.svg
            viewBox="0 0 1440 320"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[42vh] w-full text-gold/15"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.4, ease: EASE }}
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M0,224 C220,150 380,270 620,214 C860,158 1010,70 1240,128 C1330,151 1390,180 1440,196 L1440,320 L0,320 Z"
            />
          </motion.svg>

          <motion.div
            className="relative z-10 flex flex-col items-center gap-6"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          >
            <img src="/img/logo-mark-light.png" alt="" className="h-24 w-24 object-contain anim-float" />
            <div className="text-center">
              <p className="font-serif text-2xl tracking-display text-offwhite sm:text-3xl">GHALION</p>
              <p className="mt-1 font-mono text-[10px] tracking-micro text-gold/80">CAMP</p>
            </div>
            <div className="h-px w-44 overflow-hidden bg-white/12">
              <motion.div
                className="h-full bg-gold"
                animate={{ width: `${Math.min(100, pct)}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
