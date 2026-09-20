import { motion } from 'framer-motion'
import { MapPin, Navigation, Car, Users, ExternalLink, Bus } from 'lucide-react'
import { useI18n } from '../i18n'
import { SITE } from '../data/site'
import { inView, EASE } from '../lib/motion'
import { Reveal, SplitText, Magnetic } from './ui/Motion'
import SectionLabel from './ui/SectionLabel'

const STEP_ICONS = [Car, Users, Navigation]

/**
 * Location beat. The map is a hand-drawn dune schematic rather than an embed —
 * it holds the brand and works offline; the CTA hands off to Google Maps.
 */
export default function Location() {
  const { t } = useI18n()
  const how = t('location.how')
  const { lat, lng, mapsUrl } = SITE.location

  return (
    <section id="location" className="paper grain relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <div className="relative mx-auto max-w-[1400px] px-6 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* copy */}
          <div>
            <SectionLabel>{t('location.label')}</SectionLabel>
            <SplitText
              as="h2"
              text={t('location.title')}
              className="mt-5 block font-serif text-[9vw] leading-[1.05] tracking-display text-ink sm:text-[5vw] lg:text-[3.4rem]"
            />
            <Reveal delay={0.12}>
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-ink/60">{t('location.lead')}</p>
            </Reveal>

            {/* coordinates */}
            <Reveal delay={0.2} className="mt-8 inline-flex flex-col gap-1 border-s-2 border-gold/50 ps-4">
              <span className="font-mono text-[9.5px] tracking-micro uppercase text-ink/40">
                {t('location.coords')}
              </span>
              <span className="font-mono text-[15px] tracking-wide-sm text-ink/80">
                {lat.toFixed(4)}° N · {lng.toFixed(4)}° E
              </span>
              <span className="text-[11.5px] leading-snug text-ink/45">{t('location.approx')}</span>
            </Reveal>

            {/* how to get there */}
            <div className="mt-11">
              <p className="font-mono text-[10px] tracking-micro uppercase text-ink/40">{t('location.howTitle')}</p>
              <ul className="mt-5 space-y-5">
                {how.map((step, i) => {
                  const Icon = STEP_ICONS[i] || Navigation
                  return (
                    <motion.li
                      key={i}
                      className="flex gap-4"
                      initial={{ opacity: 0, x: -22 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={inView}
                      transition={{ duration: 0.65, ease: EASE, delay: i * 0.12 }}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-gold">
                        <Icon size={14} strokeWidth={1.5} />
                      </span>
                      <span>
                        <span className="block text-[14.5px] font-medium text-ink/85">{step.t}</span>
                        <span className="mt-1 block max-w-md text-[13.5px] leading-relaxed text-ink/55">{step.d}</span>
                      </span>
                    </motion.li>
                  )
                })}
              </ul>
            </div>

            {/* Transfers belong right after "getting there" — it is the answer
                to the question that list raises. */}
            <Reveal delay={0.1} className="mt-10 rounded-[4px] border border-gold-deep/25 bg-gold/8 p-5 sm:p-6">
              <p className="flex items-center gap-2.5 font-mono text-[10px] tracking-micro uppercase text-gold-deep">
                <Bus size={13} strokeWidth={1.8} />
                {t('transfer.title')}
              </p>
              <p className="mt-3 max-w-lg text-[13.5px] leading-relaxed text-ink/62">{t('transfer.lead')}</p>

              <p className="mt-4 font-mono text-[9.5px] tracking-micro uppercase text-ink/40">
                {t('transfer.privateTitle')}
              </p>
              <p className="mt-1.5 max-w-lg text-[13.5px] leading-relaxed text-ink/62">
                {t('transfer.privateText')}
              </p>

              <p className="mt-4 border-t border-ink/10 pt-3.5 text-[12.5px] leading-relaxed text-ink/48">
                {t('transfer.note')}
              </p>
            </Reveal>

            <Magnetic className="mt-10 block w-fit">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-[12px] tracking-wide-sm uppercase text-offwhite transition-all duration-400 hover:bg-gold hover:text-ink"
              >
                <MapPin size={14} strokeWidth={1.7} />
                {t('location.directions')}
                <ExternalLink size={12} strokeWidth={1.7} className="opacity-60" />
              </a>
            </Magnetic>
          </div>

          {/* dune schematic */}
          <Reveal delay={0.15}>
            <div className="relative aspect-square w-full overflow-hidden rounded-[4px] bg-[#efe8d9] hairline">
              <svg viewBox="0 0 600 600" className="h-full w-full" role="img" aria-label={t('location.title')}>
                {/* dune contour rings */}
                <g fill="none" stroke="#9a7730" strokeOpacity=".5" strokeWidth="1.4">
                  {Array.from({ length: 13 }).map((_, i) => (
                    <motion.path
                      key={i}
                      d={`M-40,${140 + i * 34} C120,${96 + i * 30} 240,${196 + i * 34} 360,${150 + i * 32} C470,${108 + i * 30} 540,${76 + i * 28} 660,${132 + i * 31}`}
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={inView}
                      transition={{ duration: 1.6, ease: EASE, delay: i * 0.07 }}
                    />
                  ))}
                </g>

                {/* sand grain field */}
                <g fill="#8a7a64" fillOpacity=".45">
                  {Array.from({ length: 90 }).map((_, i) => {
                    const x = (i * 137.5) % 600
                    const y = (i * 211.3) % 600
                    return <circle key={i} cx={x} cy={y} r={(i % 4) * 0.5 + 0.6} />
                  })}
                </g>

                {/* camp marker */}
                <motion.g
                  initial={{ opacity: 0, scale: 0.4 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={inView}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
                  style={{ transformOrigin: '300px 300px' }}
                >
                  <circle cx="300" cy="300" r="46" fill="none" stroke="#c9a24d" strokeOpacity=".35">
                    <animate attributeName="r" values="34;58;34" dur="4s" repeatCount="indefinite" />
                    <animate attributeName="stroke-opacity" values=".45;0;.45" dur="4s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="300" cy="300" r="9" fill="#111" />
                  <circle cx="300" cy="300" r="3.4" fill="#c9a24d" />
                  {/* tent glyphs around the pin */}
                  {[[248, 262], [352, 262], [248, 340], [352, 340]].map(([x, y], i) => (
                    <path
                      key={i}
                      d={`M${x - 11},${y + 8} L${x},${y - 9} L${x + 11},${y + 8} Z`}
                      fill="none"
                      stroke="#111"
                      strokeOpacity=".42"
                      strokeWidth="1.2"
                    />
                  ))}
                </motion.g>

                {/* labels */}
                <text x="300" y="378" textAnchor="middle" fill="#111" fillOpacity=".7" fontSize="13" fontFamily="JetBrains Mono, monospace" letterSpacing="4">
                  GHALION CAMP
                </text>
                <text x="300" y="398" textAnchor="middle" fill="#111" fillOpacity=".38" fontSize="9.5" fontFamily="JetBrains Mono, monospace" letterSpacing="2.5">
                  GHROUD SAMAL · FAYOUM
                </text>
              </svg>

              {/* corner ticks */}
              <span className="absolute top-4 start-4 font-mono text-[9px] tracking-micro text-ink/35">N</span>
              <span className="absolute bottom-4 end-4 font-mono text-[9px] tracking-micro text-ink/35">
                {lat.toFixed(2)} / {lng.toFixed(2)}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
