import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useFinePointer, useReducedMotion } from '../../lib/hooks'

/**
 * Two-part cursor: a fast dot and a lagging ring that swells over anything
 * interactive. Only mounts on fine-pointer devices without reduced motion.
 *
 * Both layers pin themselves to `top/left: 0` and are driven purely by
 * transforms — without that, an RTL document puts their static position at the
 * right edge and the translate carries them off-screen.
 */
export default function Cursor() {
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const enabled = fine && !reduced

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 })

  const [hot, setHot] = useState(false)
  const [down, setDown] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('cursor-host')
      return
    }
    document.body.classList.add('cursor-host')

    const SELECTOR = 'a, button, [role="button"], input, select, textarea, label, summary, [data-cursor]'

    const onMove = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      if (!visible) setVisible(true)
      setHot(Boolean(e.target.closest?.(SELECTOR)))
    }
    const onDown = () => setDown(true)
    const onUp = () => setDown(false)
    const onLeave = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.addEventListener('pointerleave', onLeave)
    return () => {
      document.body.classList.remove('cursor-host')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled, x, y, visible])

  if (!enabled) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden="true">
      <motion.div
        className="absolute rounded-full bg-gold"
        style={{ top: 0, left: 0, x, y, width: 6, height: 6, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: visible ? 1 : 0, scale: down ? 0.5 : 1 }}
        transition={{ duration: 0.18 }}
      />
      <motion.div
        className="absolute rounded-full border border-gold/70"
        style={{ top: 0, left: 0, x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hot ? 54 : 30,
          height: hot ? 54 : 30,
          opacity: visible ? (hot ? 0.95 : 0.5) : 0,
          scale: down ? 0.86 : 1,
        }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  )
}
