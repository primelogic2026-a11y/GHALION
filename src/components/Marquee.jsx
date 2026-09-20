import { useI18n } from '../i18n'

/** Infinite word band that bridges the hero into the story. */
export default function Marquee() {
  const { t } = useI18n()
  const words = t('marquee')
  const run = [...words, ...words]

  return (
    <div
      className="relative overflow-hidden border-y border-white/6 bg-ink py-5"
      style={{
        maskImage: 'linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)',
      }}
    >
      <div className="flex w-max anim-marquee">
        {run.map((w, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="px-7 font-serif text-xl italic text-offwhite/45 sm:text-2xl">{w}</span>
            <span className="h-1 w-1 rounded-full bg-gold/60" />
          </span>
        ))}
      </div>
    </div>
  )
}
