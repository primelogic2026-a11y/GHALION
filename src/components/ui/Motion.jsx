import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { fadeUp, stagger, inView, charVariant, EASE } from '../../lib/motion'

/* ── Reveal ──────────────────────────────────────────────────────────────
 * One-shot scroll reveal. Wraps anything.
 */
export function Reveal({ children, delay = 0, y = 34, className = '', as = 'div', ...rest }) {
  const M = motion[as] || motion.div
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={inView}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

/* ── Stagger group ───────────────────────────────────────────────────── */
export function StaggerGroup({ children, className = '', delay = 0, gap = 0.09, ...rest }) {
  return (
    <motion.div
      className={className}
      variants={stagger(delay, gap)}
      initial="hidden"
      whileInView="show"
      viewport={inView}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = '', ...rest }) {
  return (
    <motion.div variants={fadeUp} className={className} {...rest}>
      {children}
    </motion.div>
  )
}

/* ── SplitText ───────────────────────────────────────────────────────────
 * Staged text reveal. Latin/CJK animate per character; Arabic animates per
 * word, because splitting a connected script into separate elements breaks
 * its contextual letter shaping.
 */
const CONNECTED_SCRIPT = /[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿ऀ-ॿ]/

export function SplitText({ text, className = '', delay = 0, as: Tag = 'span' }) {
  const str = String(text)
  const words = str.split(' ')
  const byWord = CONNECTED_SCRIPT.test(str)
  let i = 0

  return (
    <Tag className={className} style={{ perspective: 800 }}>
      <span className="sr-only">{str}</span>
      <motion.span
        aria-hidden="true"
        initial="hidden"
        whileInView="show"
        viewport={inView}
        style={{ display: 'inline' }}
      >
        {words.map((word, w) => {
          const tail = w < words.length - 1 ? <span key="sp">&nbsp;</span> : null
          if (byWord) {
            return (
              <span key={w} style={{ display: 'inline-block' }}>
                <motion.span
                  custom={i++ * 3 + delay * 40}
                  variants={charVariant}
                  style={{ display: 'inline-block', transformOrigin: '50% 100%' }}
                >
                  {word}
                </motion.span>
                {tail}
              </span>
            )
          }
          return (
            <span key={w} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
              {Array.from(word).map((ch) => (
                <motion.span
                  key={i}
                  custom={i++ + delay * 40}
                  variants={charVariant}
                  style={{ display: 'inline-block', transformOrigin: '50% 100%' }}
                >
                  {ch}
                </motion.span>
              ))}
              {tail}
            </span>
          )
        })}
      </motion.span>
    </Tag>
  )
}

/* ── Parallax ────────────────────────────────────────────────────────────
 * Moves a layer against the scroll. `speed` is the total travel in px.
 */
export function Parallax({ children, speed = 90, className = '', style }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const raw = useTransform(scrollYProgress, [0, 1], [speed, -speed])
  const y = useSpring(raw, { stiffness: 90, damping: 24, mass: 0.4 })
  return (
    <motion.div ref={ref} className={className} style={{ y, ...style }}>
      {children}
    </motion.div>
  )
}

/* ── ParallaxImage ───────────────────────────────────────────────────────
 * Image that drifts inside a fixed frame — no gaps at the edges because the
 * inner image is oversized.
 */
export function ParallaxImage({ src, alt = '', speed = 60, className = '', imgClass = '', priority = false }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const raw = useTransform(scrollYProgress, [0, 1], [-speed, speed])
  const y = useSpring(raw, { stiffness: 80, damping: 26, mass: 0.5 })
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        style={{ y }}
        className={`absolute inset-0 h-[128%] w-full -top-[14%] object-cover ${imgClass}`}
      />
    </div>
  )
}

/* ── Magnetic ────────────────────────────────────────────────────────────
 * Button/link that leans toward the cursor.
 */
export function Magnetic({ children, strength = 0.28, className = '', ...rest }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - (r.left + r.width / 2)) * strength
    const y = (e.clientY - (r.top + r.height / 2)) * strength
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }
  const onLeave = () => {
    const el = ref.current
    if (el) el.style.transform = 'translate3d(0,0,0)'
  }
  return (
    <span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`inline-block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${className}`}
      {...rest}
    >
      {children}
    </span>
  )
}

/* ── Counter ─────────────────────────────────────────────────────────────
 * Counts a numeric string up on first view; passes non-numeric values through.
 */
export function Counter({ value, className = '' }) {
  const numeric = /^[\d٠-٩]+/.test(String(value))
  if (!numeric) {
    return (
      <Reveal as="span" className={className}>
        {value}
      </Reveal>
    )
  }
  return (
    <motion.span
      className={className}
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={inView}
      transition={{ duration: 0.8, ease: EASE }}
    >
      {value}
    </motion.span>
  )
}
