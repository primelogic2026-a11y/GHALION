import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useI18n } from '../i18n'
import { inView, EASE } from '../lib/motion'
import { SplitText, ParallaxImage } from './ui/Motion'
import SectionLabel from './ui/SectionLabel'

/** Accordion — one open at a time. */
export default function Faq() {
  const { t } = useI18n()
  const items = t('faq.items')
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="paper grain relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <div className="relative mx-auto max-w-[1400px] px-6 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionLabel>{t('faq.label')}</SectionLabel>
            <SplitText
              as="h2"
              text={t('faq.title')}
              className="mt-5 block font-serif text-[10vw] leading-[1.05] tracking-display text-ink sm:text-[5vw] lg:text-[3.4rem]"
            />
            <ParallaxImage
              src="/img/sunset-people.jpg"
              alt=""
              speed={40}
              className="mt-9 hidden aspect-[4/5] w-full rounded-[3px] shadow-[0_34px_80px_-40px_rgba(0,0,0,.5)] hairline lg:block"
            />
          </div>

          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {items.map((item, i) => {
              const isOpen = open === i
              return (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={inView}
                  transition={{ duration: 0.6, ease: EASE, delay: i * 0.07 }}
                >
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="group flex w-full items-center justify-between gap-5 py-6 text-start"
                    aria-expanded={isOpen}
                  >
                    <span
                      className={`font-serif text-lg leading-snug transition-colors duration-300 sm:text-xl ${
                        isOpen ? 'text-gold-deep' : 'text-ink/85 group-hover:text-gold-deep'
                      }`}
                    >
                      {item.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isOpen ? 'border-gold bg-gold text-ink' : 'border-ink/18 text-ink/55 group-hover:border-gold/60'
                      }`}
                    >
                      <Plus size={14} strokeWidth={1.8} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-7 text-[14.5px] leading-[1.8] text-ink/58">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
