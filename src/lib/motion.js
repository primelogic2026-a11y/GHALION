/**
 * Shared motion primitives so every section animates from the same vocabulary.
 * Tuned to the "desert" easing curve defined in index.css.
 */

export const EASE = [0.16, 1, 0.3, 1]
export const EASE_SOFT = [0.33, 1, 0.68, 1]

export const fadeUp = {
  hidden: { opacity: 0, y: 34, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE } },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1.1, ease: EASE } },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.93 },
  show: { opacity: 1, scale: 1, transition: { duration: 1, ease: EASE } },
}

/** Stagger container — children use `fadeUp` / `fadeIn`. */
export const stagger = (delayChildren = 0, staggerChildren = 0.09) => ({
  hidden: {},
  show: { transition: { delayChildren, staggerChildren } },
})

/** Per-character reveal used by <SplitText>. */
export const charVariant = {
  hidden: { opacity: 0, y: '0.6em', rotateX: -55 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.75, ease: EASE, delay: i * 0.022 },
  }),
}

/** Viewport config reused by every scroll reveal. */
export const inView = { once: true, amount: 0.25, margin: '0px 0px -12% 0px' }
