import { motion } from 'framer-motion'
import { Check, Moon, Users, ArrowRight, Tag } from 'lucide-react'
import { useI18n, useNum } from '../i18n'
import { PACKAGES, SITE } from '../data/site'
import { inView, EASE } from '../lib/motion'
import { Reveal, SplitText, Magnetic } from './ui/Motion'
import SectionLabel from './ui/SectionLabel'

/** The four accommodation packages, priced per person. */
export default function Stay({ onBook }) {
  const { t, isRTL } = useI18n()
  const num = useNum()

  return (
    <section id="stay" className="relative overflow-hidden bg-ink py-24 sm:py-32 lg:py-40">
      {/* warm floor glow */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_at_50%_100%,rgba(201,162,77,.13),transparent_65%)]" />

      <div className="relative mx-auto max-w-[1400px] px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel tone="light" className="justify-center">{t('stay.label')}</SectionLabel>
          <SplitText
            as="h2"
            text={t('stay.title')}
            className="mt-5 block font-serif text-[10vw] leading-tight tracking-display text-offwhite sm:text-[5vw] lg:text-[3.6rem]"
          />
          <Reveal delay={0.15}>
            <p className="mt-5 text-[15px] leading-relaxed text-offwhite/55">{t('stay.lead')}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((pkg, i) => {
            const base = `stay.plans.${pkg.id}`
            const features = t(`${base}.features`)
            const saving = pkg.compareAt ? pkg.compareAt - pkg.price : 0

            return (
              <motion.article
                key={pkg.id}
                className={`group relative flex flex-col overflow-hidden rounded-[4px] transition-all duration-700 ${
                  pkg.featured
                    ? 'bg-gradient-to-b from-[#1d1a15] to-[#121110] ring-1 ring-gold/45'
                    : 'bg-[#141312] ring-1 ring-white/8 hover:ring-white/16'
                }`}
                initial={{ opacity: 0, y: 54 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={inView}
                transition={{ duration: 0.85, ease: EASE, delay: i * 0.1 }}
              >
                {/* badge */}
                {(pkg.featured || pkg.offer) && (
                  <span
                    className={`absolute top-4 z-10 flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[9px] tracking-micro uppercase ${
                      isRTL ? 'start-4' : 'end-4'
                    } ${pkg.featured ? 'bg-gold text-ink' : 'bg-ember text-white'}`}
                  >
                    {pkg.offer && <Tag size={9} strokeWidth={2.2} />}
                    {pkg.featured ? t('stay.featured') : t('stay.offer')}
                  </span>
                )}

                {/* image */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover opacity-70 transition-all duration-[1.3s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110 group-hover:opacity-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141312] via-transparent to-transparent" />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-[9px] tracking-micro uppercase text-gold/70">{t(`${base}.tag`)}</p>
                  <h3 className="mt-2.5 font-serif text-[22px] leading-tight text-offwhite">{t(`${base}.name`)}</h3>

                  {/* price */}
                  <div className="mt-5 flex items-end gap-2">
                    <span className="font-serif text-[2.6rem] leading-none text-gold-light">{num(pkg.price)}</span>
                    <span className="pb-1.5 font-mono text-[11px] tracking-wide-sm text-offwhite/50">
                      {t('stay.egp')} · {t('stay.perPerson')}
                    </span>
                  </div>
                  {saving > 0 && (
                    <p className="mt-1.5 font-mono text-[10px] tracking-wide-sm text-ember">
                      {t('stay.save', { n: num(saving) })}
                    </p>
                  )}

                  {/* meta chips */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 font-mono text-[9.5px] tracking-wide-sm text-offwhite/60">
                      <Moon size={10} strokeWidth={1.6} />
                      {t(`stay.nightsLabel.${pkg.nights}`)}
                    </span>
                    {pkg.capacity && (
                      <span className="flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 font-mono text-[9.5px] tracking-wide-sm text-offwhite/60">
                        <Users size={10} strokeWidth={1.6} />
                        {t('stay.capacity', { n: num(pkg.capacity) })}
                      </span>
                    )}
                  </div>

                  <p className="mt-5 text-[13.5px] leading-relaxed text-offwhite/52">{t(`${base}.desc`)}</p>

                  {/* features */}
                  <p className="mt-6 font-mono text-[9px] tracking-micro uppercase text-offwhite/35">
                    {t('stay.includes')}
                  </p>
                  <ul className="mt-3 flex-1 space-y-2">
                    {features.map((f, fi) => (
                      <li key={fi} className="flex items-start gap-2.5 text-[13px] leading-snug text-offwhite/62">
                        <Check size={12} strokeWidth={2} className="mt-0.5 shrink-0 text-gold/75" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Magnetic strength={0.15} className="mt-7 block">
                    <button
                      onClick={() => onBook(pkg.id)}
                      className={`flex w-full items-center justify-center gap-2 rounded-full py-3 text-[12px] font-medium tracking-wide-sm uppercase transition-all duration-400 ${
                        pkg.featured
                          ? 'bg-gold text-ink hover:bg-gold-light'
                          : 'border border-white/18 text-offwhite/80 hover:border-gold/60 hover:text-gold'
                      }`}
                    >
                      {t('stay.book')}
                      <ArrowRight size={13} strokeWidth={1.8} className={isRTL ? 'rotate-180' : ''} />
                    </button>
                  </Magnetic>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* payment strip */}
        <Reveal delay={0.2} className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <span className="font-mono text-[9.5px] tracking-micro uppercase text-offwhite/35">
            {t('booking.payTitle')}
          </span>
          {SITE.payments.map((p) => (
            <span key={p} className="font-mono text-[11px] tracking-wide-sm text-offwhite/60">
              {p}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
