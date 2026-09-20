import { Flame, Utensils, Sparkles, Wind } from 'lucide-react'
import { motion } from 'framer-motion'
import { useI18n } from '../i18n'
import { PILLARS } from '../data/site'
import { inView, EASE } from '../lib/motion'
import { Reveal, SplitText } from './ui/Motion'
import SectionLabel from './ui/SectionLabel'
import Starfield from './ui/Starfield'

const ICONS = { flame: Flame, utensils: Utensils, stars: Sparkles, wind: Wind }

/** Dark counterweight to the paper sections — four tall image cards. */
export default function Pillars() {
  const { t } = useI18n()

  return (
    <section className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-45">
        <Starfield density={0.00009} shooting={false} />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel tone="light" className="justify-center">{t('pillars.label')}</SectionLabel>
          <SplitText
            as="h2"
            text={t('pillars.title')}
            className="mt-5 block font-serif text-[8vw] leading-tight tracking-display text-offwhite sm:text-[4.4vw] lg:text-[3rem]"
          />
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => {
            const Icon = ICONS[p.icon]
            return (
              <motion.article
                key={p.id}
                className="group relative h-[420px] overflow-hidden rounded-[3px] hairline-dark"
                initial={{ opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={inView}
                transition={{ duration: 0.85, ease: EASE, delay: i * 0.1 }}
              >
                <img
                  src={p.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-transparent transition-opacity duration-700 group-hover:from-ink/95" />

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                    <Icon size={16} strokeWidth={1.5} />
                  </span>
                  <h3 className="font-serif text-2xl text-offwhite">{t(`pillars.${p.id}.title`)}</h3>
                  <p className="mt-2.5 max-h-0 overflow-hidden text-[13.5px] leading-relaxed text-offwhite/0 transition-all duration-[700ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:max-h-40 group-hover:text-offwhite/65">
                    {t(`pillars.${p.id}.text`)}
                  </p>
                </div>

                {/* hairline sweep on hover */}
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
              </motion.article>
            )
          })}
        </div>

        {/* mobile fallback: cards are tap-only, so show the text unconditionally below */}
        <Reveal delay={0.2} className="mt-8 grid gap-3 sm:hidden">
          {PILLARS.map((p) => (
            <p key={p.id} className="text-[13.5px] leading-relaxed text-offwhite/55">
              <span className="text-gold">{t(`pillars.${p.id}.title`)} — </span>
              {t(`pillars.${p.id}.text`)}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
