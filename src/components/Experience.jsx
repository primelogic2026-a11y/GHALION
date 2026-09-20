import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Check } from 'lucide-react'
import { useI18n } from '../i18n'
import { inView, EASE } from '../lib/motion'
import { Reveal, SplitText, ParallaxImage } from './ui/Motion'
import SectionLabel from './ui/SectionLabel'

const TENT_IMAGES = ['/img/tent-interior.jpg', '/img/tents-sunset-2.jpg', '/img/aerial-wide.jpg']

/**
 * Two movements: "life at the camp" as a checklist against a pinned photo,
 * then the three tent cards with a horizontal drift on scroll.
 */
export default function Experience() {
  const { t } = useI18n()
  const life = t('experience.life')
  const tents = t('experience.tents')

  const trackRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start end', 'end start'] })
  const drift = useTransform(scrollYProgress, [0, 1], [40, -40])

  return (
    <section id="experience" className="relative overflow-hidden bg-sand-light py-24 grain sm:py-32">
      <div className="relative mx-auto max-w-[1400px] px-6 sm:px-8">
        {/* ── movement 1 ── */}
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionLabel>{t('experience.label')}</SectionLabel>
            <SplitText
              as="h2"
              text={t('experience.title')}
              className="mt-5 block font-serif text-[9vw] leading-[1.05] tracking-display text-ink sm:text-[5vw] lg:text-[3.6rem]"
            />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-lg font-serif text-xl italic leading-relaxed text-ink/70">
                {t('experience.lead')}
              </p>
            </Reveal>

            <ul className="mt-10 space-y-0.5">
              {life.map((l, i) => (
                <motion.li
                  key={i}
                  className="group flex items-start gap-3.5 border-b border-ink/8 py-3.5"
                  initial={{ opacity: 0, x: -22 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={inView}
                  transition={{ duration: 0.6, ease: EASE, delay: i * 0.07 }}
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-deep transition-colors duration-400 group-hover:bg-gold group-hover:text-ink">
                    <Check size={11} strokeWidth={2.4} />
                  </span>
                  <span className="text-[14.5px] leading-relaxed text-ink/70">{l}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <ParallaxImage
              src="/img/dining-red-1.jpg"
              alt=""
              speed={70}
              className="aspect-[4/5] w-full rounded-[3px] shadow-[0_40px_90px_-40px_rgba(0,0,0,.55)]"
            />
            <motion.div
              className="absolute -bottom-8 start-6 w-44 overflow-hidden rounded-[3px] shadow-[0_30px_60px_-25px_rgba(0,0,0,.6)] sm:-bottom-10 sm:start-10 sm:w-56"
              initial={{ opacity: 0, y: 40, rotate: -4 }}
              whileInView={{ opacity: 1, y: 0, rotate: -3 }}
              viewport={inView}
              transition={{ duration: 1, ease: EASE, delay: 0.3 }}
            >
              <img src="/img/dj-night.jpg" alt="" loading="lazy" className="aspect-[3/4] w-full object-cover" />
            </motion.div>
          </div>
        </div>

        {/* ── movement 2: the tents ── */}
        <div ref={trackRef} className="mt-32 sm:mt-40">
          <div className="max-w-2xl">
            <SectionLabel>{t('experience.tentsTitle')}</SectionLabel>
            <Reveal delay={0.1}>
              <p className="mt-5 font-serif text-[7vw] leading-tight tracking-display text-ink sm:text-[3.4vw] lg:text-[2.6rem]">
                {t('experience.tentsLead')}
              </p>
            </Reveal>
          </div>

          <motion.div className="mt-14 grid gap-6 md:grid-cols-3" style={{ x: drift }}>
            {tents.map((tent, i) => (
              <motion.article
                key={i}
                className="group"
                initial={{ opacity: 0, y: 54 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={inView}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.14 }}
                style={{ marginTop: i === 1 ? '2.5rem' : 0 }}
              >
                <div className="relative overflow-hidden rounded-[3px]">
                  <img
                    src={TENT_IMAGES[i]}
                    alt=""
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/15" />
                  <span className="absolute top-4 start-4 font-mono text-[10px] tracking-micro text-offwhite/85 mix-blend-difference">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-2xl text-ink">{tent.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink/58">{tent.text}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
