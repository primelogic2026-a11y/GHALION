import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Camera } from 'lucide-react'
import { useI18n } from '../i18n'
import { GALLERY, GALLERY_CATS, SITE } from '../data/site'
import { EASE } from '../lib/motion'
import { Reveal, SplitText } from './ui/Motion'
import SectionLabel from './ui/SectionLabel'
import { useScrollLock } from '../lib/hooks'

/** Filterable masonry gallery with a keyboard-driven lightbox. */
export default function Gallery({ lenisRef }) {
  const { t, isRTL } = useI18n()
  const [cat, setCat] = useState('all')
  const [index, setIndex] = useState(-1)

  const shots = cat === 'all' ? GALLERY : GALLERY.filter((g) => g.cat === cat)
  const open = index >= 0 && index < shots.length

  useScrollLock(open, lenisRef)

  const close = useCallback(() => setIndex(-1), [])
  const step = useCallback(
    (d) => setIndex((i) => (i + d + shots.length) % shots.length),
    [shots.length],
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(isRTL ? -1 : 1)
      if (e.key === 'ArrowLeft') step(isRTL ? 1 : -1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close, step, isRTL])

  return (
    <section id="gallery" className="relative overflow-hidden bg-ink py-24 sm:py-32 lg:py-40">
      <div className="relative mx-auto max-w-[1500px] px-6 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <SectionLabel tone="light">{t('gallery.label')}</SectionLabel>
            <SplitText
              as="h2"
              text={t('gallery.title')}
              className="mt-5 block font-serif text-[10vw] leading-tight tracking-display text-offwhite sm:text-[5vw] lg:text-[3.4rem]"
            />
            <Reveal delay={0.12}>
              <p className="mt-4 text-[15px] leading-relaxed text-offwhite/50">{t('gallery.lead')}</p>
            </Reveal>
          </div>

          {/* filters */}
          <Reveal delay={0.1} className="flex flex-wrap gap-2">
            {GALLERY_CATS.map((c) => (
              <button
                key={c}
                onClick={() => { setCat(c); setIndex(-1) }}
                className={`relative rounded-full border px-4 py-2 text-[11.5px] tracking-wide-sm uppercase transition-colors duration-300 ${
                  c === cat
                    ? 'border-gold text-gold'
                    : 'border-white/12 text-offwhite/50 hover:border-white/28 hover:text-offwhite/80'
                }`}
              >
                {t(`gallery.cats.${c}`)}
              </button>
            ))}
          </Reveal>
        </div>

        {/* masonry */}
        <motion.div layout className="mt-14 columns-2 gap-4 md:columns-3 xl:columns-4 [&>*]:mb-4">
          <AnimatePresence mode="popLayout">
            {shots.map((shot, i) => (
              <motion.button
                key={shot.src}
                layout
                initial={{ opacity: 0, scale: 0.92, y: 26 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.6, ease: EASE, delay: Math.min(i * 0.04, 0.4) }}
                onClick={() => setIndex(i)}
                className="group relative block w-full overflow-hidden rounded-[3px] break-inside-avoid hairline-dark"
                aria-label={t('gallery.open')}
              >
                <img
                  src={shot.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full object-cover transition-transform duration-[1.3s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-108"
                />
                <span className="absolute inset-0 bg-ink/45 opacity-0 backdrop-blur-[1px] transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/70 text-gold">
                    <Camera size={15} strokeWidth={1.5} />
                  </span>
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.15} className="mt-9 text-center">
          <span className="font-mono text-[9.5px] tracking-micro uppercase text-offwhite/32">
            {t('gallery.credit')} — {SITE.photoCredit}
          </span>
        </Reveal>
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[970] flex items-center justify-center bg-black/94 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
          >
            <motion.img
              key={shots[index].src}
              src={shots[index].src}
              alt=""
              className="max-h-[86vh] max-w-[92vw] rounded-[3px] object-contain shadow-2xl"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            />

            <button
              onClick={close}
              className="absolute top-5 end-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/18 text-offwhite transition-colors hover:border-gold hover:text-gold"
              aria-label={t('common.close')}
            >
              <X size={18} strokeWidth={1.6} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); step(-1) }}
              className="absolute start-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/18 text-offwhite transition-colors hover:border-gold hover:text-gold sm:start-8"
              aria-label={t('common.prev')}
            >
              <ChevronLeft size={20} strokeWidth={1.6} className={isRTL ? 'rotate-180' : ''} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); step(1) }}
              className="absolute end-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/18 text-offwhite transition-colors hover:border-gold hover:text-gold sm:end-8"
              aria-label={t('common.next')}
            >
              <ChevronRight size={20} strokeWidth={1.6} className={isRTL ? 'rotate-180' : ''} />
            </button>

            <span className="absolute bottom-6 font-mono text-[11px] tracking-wide-sm text-offwhite/45">
              {index + 1} / {shots.length}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
