import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useI18n, useNum } from '../i18n'
import { MENU } from '../data/site'
import { EASE } from '../lib/motion'
import { Reveal, SplitText, ParallaxImage } from './ui/Motion'
import SectionLabel from './ui/SectionLabel'

/** Bedouin restaurant menu, grouped and tabbed, on the warm paper ground. */
export default function MenuSection() {
  const { t } = useI18n()
  const num = useNum()
  const [group, setGroup] = useState(MENU[0].group)
  const active = MENU.find((g) => g.group === group) || MENU[0]

  return (
    <section id="menu" className="paper grain relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <div className="relative mx-auto max-w-[1400px] px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          {/* left: sticky plate */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionLabel>{t('menu.label')}</SectionLabel>
            <SplitText
              as="h2"
              text={t('menu.title')}
              className="mt-5 block font-serif text-[9vw] leading-[1.05] tracking-display text-ink sm:text-[5vw] lg:text-[3.2rem]"
            />
            <Reveal delay={0.15}>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink/60">{t('menu.lead')}</p>
            </Reveal>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.group}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.55, ease: EASE }}
                className="mt-9"
              >
                <ParallaxImage
                  src={active.image}
                  alt=""
                  speed={36}
                  className="aspect-[5/4] w-full rounded-[3px] shadow-[0_34px_80px_-40px_rgba(0,0,0,.5)] hairline"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* right: the card */}
          <div>
            {/* tabs */}
            <Reveal className="flex flex-wrap gap-2">
              {MENU.map((g) => (
                <button
                  key={g.group}
                  onClick={() => setGroup(g.group)}
                  className={`relative rounded-full px-5 py-2.5 text-[12px] tracking-wide-sm uppercase transition-colors duration-300 ${
                    g.group === group ? 'text-offwhite' : 'text-ink/55 hover:text-ink'
                  }`}
                >
                  {g.group === group && (
                    <motion.span
                      layoutId="menu-pill"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  )}
                  <span className="relative">{t(`menu.groups.${g.group}`)}</span>
                </button>
              ))}
            </Reveal>

            {/* items */}
            <AnimatePresence mode="wait">
              <motion.ul
                key={group}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="mt-9"
              >
                {active.items.map((item, i) => (
                  <motion.li
                    key={item.id}
                    className="group border-b border-ink/10 py-5 first:border-t first:border-ink/10"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, ease: EASE, delay: i * 0.06 }}
                  >
                    <div className="flex items-baseline gap-4">
                      <h3 className="font-serif text-xl text-ink transition-colors duration-300 group-hover:text-gold-deep sm:text-[22px]">
                        {t(`menu.items.${item.id}`)}
                      </h3>
                      <span className="h-px flex-1 translate-y-[-3px] bg-[repeating-linear-gradient(to_right,rgba(17,17,17,.22)_0_3px,transparent_3px_7px)]" />
                      {item.price != null && (
                        <span className="shrink-0 font-mono text-[13px] tracking-wide-sm text-ink/75">
                          {num(item.price)} {t('menu.egp')}
                          {item.unit === 'perKg' && <span className="text-ink/45"> {t('menu.perKg')}</span>}
                        </span>
                      )}
                    </div>

                    {item.includes && (
                      <div className="mt-4">
                        <p className="font-mono text-[9.5px] tracking-micro uppercase text-ink/38">
                          {t('menu.includesLabel')}
                        </p>
                        <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-4">
                          {item.includes.map((s, si) => (
                            <motion.li
                              key={s}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.45, ease: EASE, delay: 0.15 + si * 0.05 }}
                              className="flex items-center gap-2 text-[13px] text-ink/60"
                            >
                              <span className="h-1 w-1 shrink-0 rounded-full bg-gold" />
                              {t(`menu.sides.${s}`)}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {item.sides && (
                      <p className="mt-2.5 text-[13px] leading-relaxed text-ink/52">
                        <span className="font-mono text-[9.5px] tracking-micro uppercase text-ink/38">
                          {t('menu.servedWith')} ·{' '}
                        </span>
                        {item.sides.map((s) => t(`menu.sides.${s}`)).join(' · ')}
                      </p>
                    )}
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
