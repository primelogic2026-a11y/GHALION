import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { useI18n } from '../i18n'
import { EASE } from '../lib/motion'
import { SplitText, Magnetic } from './ui/Motion'
import Starfield from './ui/Starfield'

/**
 * Full-bleed cinematic hero: slow Ken-Burns plate, a live starfield over the
 * sky half, parallax dune silhouette, and a staged text entrance.
 */
export default function Hero({ onScrollTo }) {
  const { t, isRTL } = useI18n()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const plateY = useTransform(scrollYProgress, [0, 1], ['0%', '24%'])
  const plateScale = useTransform(scrollYProgress, [0, 1], [1, 1.16])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '52%'])
  const textOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])
  const duneY = useTransform(scrollYProgress, [0, 1], ['0%', '-16%'])
  const skyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.15])

  return (
    <section id="home" ref={ref} className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-ink">
      {/* photographic plate */}
      <motion.div className="absolute inset-0" style={{ y: plateY, scale: plateScale }}>
        <motion.img
          src="/img/tents-stars.jpg"
          alt=""
          fetchPriority="high"
          className="h-full w-full object-cover"
          initial={{ scale: 1.14, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.6, ease: EASE }}
        />
      </motion.div>

      {/* live sky */}
      <motion.div className="absolute inset-x-0 top-0 h-[68%] mix-blend-screen" style={{ opacity: skyOpacity }}>
        <Starfield density={0.00013} />
      </motion.div>

      {/* grading */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/25 to-ink" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,transparent_25%,rgba(0,0,0,.55)_100%)]" />

      {/* parallax dune silhouette */}
      <motion.svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[26vh] w-full text-ink"
        style={{ y: duneY }}
        aria-hidden="true"
      >
        <path fill="currentColor" d="M0,150 C260,96 420,190 700,146 C940,108 1090,44 1440,118 L1440,220 L0,220 Z" />
      </motion.svg>

      {/* content */}
      <motion.div
        className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col items-center justify-center px-6 text-center"
        style={{ y: textY, opacity: textOpacity }}
      >
        <motion.p
          className="font-mono text-[10px] tracking-micro text-gold/85 sm:text-[11px]"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.5 }}
        >
          {t('hero.eyebrow')}
        </motion.p>

        <motion.div
          className="mt-6 flex items-center gap-5"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.65 }}
        >
          <span className="h-px w-10 bg-gold/40 sm:w-16" />
          <img src="/img/logo-mark-light.png" alt="" className="h-14 w-14 object-contain sm:h-16 sm:w-16" />
          <span className="h-px w-10 bg-gold/40 sm:w-16" />
        </motion.div>

        <SplitText
          as="h1"
          text={t('hero.title')}
          delay={0.9}
          className="mt-5 font-serif text-[13vw] leading-[0.95] tracking-display text-offwhite sm:text-[9vw] lg:text-[7.5rem]"
        />

        <motion.p
          className="mt-7 max-w-2xl font-serif text-lg italic leading-relaxed text-offwhite/80 sm:text-xl lg:text-2xl"
          initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, ease: EASE, delay: 1.25 }}
        >
          {t('hero.tagline')}
        </motion.p>

        <motion.div
          className="mt-11 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 1.55 }}
        >
          <Magnetic>
            <button
              onClick={() => onScrollTo('booking')}
              className="group flex items-center gap-2.5 rounded-full bg-gold px-8 py-3.5 text-[12.5px] font-medium tracking-wide-sm uppercase text-ink transition-all duration-400 hover:bg-gold-light hover:shadow-[0_0_44px_-8px] hover:shadow-gold/60"
            >
              {t('hero.ctaBook')}
              <ArrowRight size={15} strokeWidth={1.8} className={`transition-transform duration-400 group-hover:translate-x-1 ${isRTL ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
            </button>
          </Magnetic>
          <Magnetic>
            <button
              onClick={() => onScrollTo('story')}
              className="rounded-full border border-offwhite/25 px-8 py-3.5 text-[12.5px] tracking-wide-sm uppercase text-offwhite/85 backdrop-blur-sm transition-all duration-400 hover:border-gold/60 hover:text-gold"
            >
              {t('hero.ctaExplore')}
            </button>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <motion.button
        onClick={() => onScrollTo('story')}
        className="absolute inset-x-0 bottom-7 z-10 mx-auto flex w-fit flex-col items-center gap-2 text-offwhite/45 transition-colors hover:text-gold"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.1 }}
        style={{ opacity: textOpacity }}
        aria-label={t('hero.scroll')}
      >
        <span className="font-mono text-[9px] tracking-micro uppercase">{t('hero.scroll')}</span>
        <motion.span animate={{ y: [0, 7, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
          <ArrowDown size={14} strokeWidth={1.4} />
        </motion.span>
      </motion.button>
    </section>
  )
}
