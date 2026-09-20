import { useI18n } from '../i18n'
import { Reveal, SplitText, ParallaxImage, Parallax, Counter } from './ui/Motion'
import SectionLabel from './ui/SectionLabel'

/**
 * The narrative beat: a stacked photo column that drifts against the copy,
 * closing on three counters.
 */
export default function Story() {
  const { t } = useI18n()
  const body = t('story.body')
  const stats = t('story.stats')

  return (
    <section id="story" className="paper grain relative overflow-hidden py-24 sm:py-32 lg:py-40">
      {/* faint dune line watermark */}
      <svg
        viewBox="0 0 1440 320"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 w-full text-sand/25"
        aria-hidden="true"
      >
        <path fill="none" stroke="currentColor" strokeWidth="1" d="M0,210 C300,140 520,250 780,196 C1020,146 1180,96 1440,160" />
        <path fill="none" stroke="currentColor" strokeWidth="1" d="M0,258 C280,196 560,288 820,238 C1060,192 1220,150 1440,206" />
      </svg>

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 px-6 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* copy */}
        <div className="order-2 lg:order-1">
          <SectionLabel>{t('story.label')}</SectionLabel>

          <SplitText
            as="h2"
            text={t('story.title')}
            className="mt-5 block font-serif text-[8.5vw] leading-[1.06] tracking-display text-ink sm:text-[5vw] lg:text-[3.4rem]"
          />

          <Reveal delay={0.15}>
            <p className="mt-7 font-serif text-xl italic leading-relaxed text-ink/75 sm:text-2xl">{t('story.lead')}</p>
          </Reveal>

          {body.map((p, i) => (
            <Reveal key={i} delay={0.25 + i * 0.1}>
              <p className="mt-5 max-w-xl text-[15px] leading-[1.85] text-ink/62 sm:text-base">{p}</p>
            </Reveal>
          ))}

          {/* counters */}
          <div className="mt-12 grid grid-cols-3 gap-4 border-t border-ink/10 pt-8">
            {stats.map((s, i) => (
              <Reveal key={i} delay={0.35 + i * 0.12}>
                <Counter value={s.value} className="block font-serif text-4xl text-gold-deep sm:text-5xl" />
                <span className="mt-2 block font-mono text-[9.5px] leading-snug tracking-micro uppercase text-ink/45">
                  {s.label}
                </span>
              </Reveal>
            ))}
          </div>
        </div>

        {/* image stack */}
        <div className="order-1 grid grid-cols-5 grid-rows-6 gap-4 lg:order-2 lg:h-[620px]">
          <ParallaxImage
            src="/img/aerial-camp-2.jpg"
            alt=""
            speed={44}
            className="col-span-3 row-span-4 rounded-[3px] shadow-[0_30px_70px_-30px_rgba(0,0,0,.5)] hairline"
          />
          <Parallax speed={56} className="col-span-2 row-span-3 col-start-4 row-start-2">
            <img
              src="/img/campfire-night.jpg"
              alt=""
              loading="lazy"
              className="h-full w-full rounded-[3px] object-cover shadow-[0_24px_60px_-28px_rgba(0,0,0,.6)]"
            />
          </Parallax>
          <ParallaxImage
            src="/img/tent-interior.jpg"
            alt=""
            speed={30}
            className="col-span-3 row-span-2 col-start-2 row-start-5 rounded-[3px] shadow-[0_24px_60px_-28px_rgba(0,0,0,.45)] hairline"
          />
        </div>
      </div>
    </section>
  )
}
