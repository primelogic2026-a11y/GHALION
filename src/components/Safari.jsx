import { useCallback, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowLeft, ArrowRight, Clock, Truck, Mountain, Flame, Ticket,
  Info, Play, MessageCircle, Bus,
} from 'lucide-react'
import { useI18n, useNum } from '../i18n'
import { SAFARI, SAFARI_INCLUDES, SAFARI_GALLERY, SAFARI_VIDEOS, SITE } from '../data/site'
import { inView, EASE } from '../lib/motion'
import { navigate } from '../lib/router'
import { useReducedMotion } from '../lib/hooks'
import { Reveal, SplitText, ParallaxImage, Magnetic } from './ui/Motion'
import SectionLabel from './ui/SectionLabel'
import Starfield from './ui/Starfield'

const INCLUDE_ICONS = { truck: Truck, mountain: Mountain, flame: Flame, ticket: Ticket }

const HERO_POSTER = '/img/safari/hero-poster.jpg'
// The convoy sits ~60% down the portrait source; a centred cover-crop lands it
// in the lower fifth of a wide hero, clear of the headline and the button.
const HERO_MEDIA = 'h-full w-full object-cover object-center'

/**
 * A clip that only loads once it is scrolled to, and that hides itself if the
 * file is not there yet — the MP4s are dropped in separately from the code.
 */
function Clip({ src, poster }) {
  const [gone, setGone] = useState(false)
  if (gone) return null
  return (
    <motion.div
      className="relative mx-auto w-full max-w-[340px] overflow-hidden rounded-[3px] hairline-dark"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <video
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay
        preload="none"
        onError={() => setGone(true)}
        className="aspect-[9/16] w-full object-cover"
      />
      <span className="pointer-events-none absolute bottom-3 start-3 flex h-7 w-7 items-center justify-center rounded-full bg-ink/60 text-gold backdrop-blur-sm">
        <Play size={11} strokeWidth={2} />
      </span>
    </motion.div>
  )
}

/** The 4x4 safari page — its own route at `#/safari`. */
export default function Safari({ onScrollTo }) {
  const { t, isRTL } = useI18n()
  const num = useNum()

  // The hero plays a clip; reduced motion (or a missing file) falls back to the
  // poster frame, so the page never depends on the video loading.
  const reduced = useReducedMotion()
  const [clipFailed, setClipFailed] = useState(false)
  const stillHero = reduced || clipFailed

  /**
   * React sets `muted` as a property, not an attribute, so a browser can reach
   * the autoplay check before it lands and block an apparently-unmuted clip.
   * Setting it on the node itself — and nudging play() — closes that gap.
   */
  const armClip = useCallback((el) => {
    if (!el) return
    el.muted = true
    el.defaultMuted = true
    const p = el.play()
    if (p?.catch) p.catch(() => { /* a blocked clip just shows its poster */ })
  }, [])

  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const plateY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const plateScale = useTransform(scrollYProgress, [0, 1], [1, 1.14])
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  /** Ask about one program over WhatsApp, with the program already named. */
  const askHref = (id) => {
    const lines = [
      t('booking.waMessage'),
      '',
      `• ${t('safari.label')}: ${t(`safari.programs.${id}.name`)}`,
      `• ${t('safari.from')}: ${num(SAFARI.find((p) => p.id === id).price)} ${t('stay.egp')}`,
    ]
    return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
  }

  return (
    <>
      {/* ── hero ── */}
      <section ref={heroRef} className="relative h-[86svh] min-h-[560px] w-full overflow-hidden bg-ink">
        {/* Portrait phone footage filling a wide frame: the crop sits low so the
            convoy, not the empty sky, carries the shot. */}
        <motion.div className="absolute inset-0" style={{ y: plateY, scale: plateScale }}>
          {stillHero ? (
            <motion.img
              src={HERO_POSTER}
              alt=""
              fetchPriority="high"
              className={HERO_MEDIA}
              initial={{ scale: 1.12, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 2.2, ease: EASE }}
            />
          ) : (
            <motion.video
              ref={armClip}
              src="/video/safari-hero.mp4"
              poster={HERO_POSTER}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onError={() => setClipFailed(true)}
              aria-hidden="true"
              className={HERO_MEDIA}
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 2.2, ease: EASE }}
            />
          )}
        </motion.div>

        {/* Graded so the title stays legible without crushing the convoy in the
            lower third — only the last stretch fades into the section below. */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(17,17,17,.74),rgba(17,17,17,.18)_38%,rgba(17,17,17,.25)_82%,#111_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_28%,rgba(0,0,0,.5)_100%)]" />

        <motion.div
          className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col items-center justify-center px-6 text-center"
          style={{ opacity: textOpacity }}
        >
          <motion.button
            onClick={() => navigate('home')}
            className="group mb-8 flex items-center gap-2 font-mono text-[10px] tracking-micro uppercase text-offwhite/55 transition-colors hover:text-gold"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
          >
            <ArrowLeft
              size={13}
              strokeWidth={1.7}
              className={`transition-transform duration-400 group-hover:-translate-x-1 ${isRTL ? 'rotate-180 group-hover:translate-x-1' : ''}`}
            />
            {t('safari.back')}
          </motion.button>

          <motion.p
            className="font-mono text-[10px] tracking-micro text-gold/85 sm:text-[11px]"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.45 }}
          >
            {t('safari.label')}
          </motion.p>

          <SplitText
            as="h1"
            text={t('safari.title')}
            delay={0.7}
            className="mt-5 font-serif text-[13vw] leading-[0.96] tracking-display text-offwhite sm:text-[8vw] lg:text-[6.5rem]"
          />

          <motion.p
            className="mt-7 max-w-2xl text-[15px] leading-relaxed text-offwhite/70 sm:text-base"
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.1, ease: EASE, delay: 1.1 }}
          >
            {t('safari.lead')}
          </motion.p>

          <motion.div
            className="mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.35 }}
          >
            <Magnetic>
              <button
                onClick={() => onScrollTo('safari-programs')}
                className="group flex items-center gap-2.5 rounded-full bg-gold px-8 py-3.5 text-[12.5px] font-medium tracking-wide-sm uppercase text-ink transition-all duration-400 hover:bg-gold-light hover:shadow-[0_0_44px_-8px] hover:shadow-gold/60"
              >
                {t('safari.viewAll')}
                <ArrowRight
                  size={15}
                  strokeWidth={1.8}
                  className={`transition-transform duration-400 group-hover:translate-x-1 ${isRTL ? 'rotate-180 group-hover:-translate-x-1' : ''}`}
                />
              </button>
            </Magnetic>
          </motion.div>
        </motion.div>
      </section>

      {/* ── programs ── */}
      <section id="safari-programs" className="relative overflow-hidden bg-ink py-24 sm:py-32 lg:py-40">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <Starfield density={0.00009} shooting={false} />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_at_50%_100%,rgba(201,162,77,.12),transparent_65%)]" />

        <div className="relative mx-auto max-w-[1400px] px-6 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <SectionLabel tone="light" className="justify-center">{t('safari.label')}</SectionLabel>
            <SplitText
              as="h2"
              text={t('safari.viewAll')}
              className="mt-5 block font-serif text-[9vw] leading-tight tracking-display text-offwhite sm:text-[4.6vw] lg:text-[3.2rem]"
            />
          </div>

          {/* The programs read as a price list, so they are a real table: one
              row per program, with the itinerary folded under the name on
              phones instead of forcing a sideways scroll. */}
          <Reveal className="mt-16 overflow-hidden rounded-[4px] bg-[#141312]/75 ring-1 ring-white/10 backdrop-blur-sm">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-start">
                  <th scope="col" className="px-5 py-4 text-start font-mono text-[9px] tracking-micro uppercase text-gold/60 sm:px-7">
                    {t('safari.colProgram')}
                  </th>
                  <th scope="col" className="hidden px-5 py-4 text-start font-mono text-[9px] tracking-micro uppercase text-gold/60 md:table-cell">
                    {t('safari.colItinerary')}
                  </th>
                  <th scope="col" className="hidden px-5 py-4 text-start font-mono text-[9px] tracking-micro uppercase text-gold/60 sm:table-cell">
                    {t('safari.duration')}
                  </th>
                  <th scope="col" className="px-5 py-4 text-end font-mono text-[9px] tracking-micro uppercase text-gold/60 sm:px-7">
                    {t('safari.from')}
                  </th>
                  <th scope="col" className="w-0 px-0">
                    <span className="sr-only">{t('safari.book')}</span>
                  </th>
                </tr>
              </thead>

              <tbody>
                {SAFARI.map((p, i) => (
                  <motion.tr
                    key={p.id}
                    className={`group border-b border-white/6 align-top transition-colors duration-500 last:border-0 ${
                      p.featured ? 'bg-gold/6' : 'hover:bg-white/3'
                    }`}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={inView}
                    transition={{ duration: 0.6, ease: EASE, delay: Math.min(i * 0.07, 0.3) }}
                  >
                    {/* name (+ thumbnail, + itinerary on phones) */}
                    <th scope="row" className="px-5 py-5 text-start font-normal sm:px-7 sm:py-6">
                      <span className="flex items-start gap-3.5">
                        <img
                          src={p.image}
                          alt=""
                          loading="lazy"
                          className="hidden h-12 w-16 shrink-0 rounded-[2px] object-cover opacity-70 transition-opacity duration-500 group-hover:opacity-100 sm:block"
                        />
                        <span className="min-w-0">
                          <span className="block font-serif text-[17px] leading-snug text-offwhite sm:text-lg">
                            {t(`safari.programs.${p.id}.name`)}
                          </span>
                          <span className="mt-1.5 block font-mono text-[9px] tracking-micro uppercase text-offwhite/30">
                            {String(i + 1).padStart(2, '0')} · {t(`safari.daysLabel.${p.days}`)}
                          </span>
                          {/* the two columns that are hidden on small screens */}
                          <span className="mt-2.5 block text-[13px] leading-relaxed text-offwhite/50 md:hidden">
                            {t(`safari.programs.${p.id}.itinerary`)}
                          </span>
                          <span className="mt-2 flex items-center gap-1.5 font-mono text-[10px] tracking-wide-sm uppercase text-gold/65 sm:hidden">
                            <Clock size={10} strokeWidth={1.7} />
                            {t(`safari.programs.${p.id}.duration`)}
                          </span>
                        </span>
                      </span>
                    </th>

                    {/* itinerary */}
                    <td className="hidden max-w-sm px-5 py-6 text-[13.5px] leading-relaxed text-offwhite/55 md:table-cell">
                      {t(`safari.programs.${p.id}.itinerary`)}
                    </td>

                    {/* duration */}
                    <td className="hidden whitespace-nowrap px-5 py-6 sm:table-cell">
                      <span className="flex items-center gap-1.5 font-mono text-[11px] tracking-wide-sm text-offwhite/65">
                        <Clock size={11} strokeWidth={1.7} className="text-gold/60" />
                        {t(`safari.programs.${p.id}.duration`)}
                      </span>
                    </td>

                    {/* price */}
                    <td className="whitespace-nowrap px-5 py-5 text-end sm:px-7 sm:py-6">
                      <span className="block font-serif text-[1.7rem] leading-none text-gold-light tabular-nums sm:text-[2rem]">
                        {num(p.price)}
                      </span>
                      <span className="mt-1.5 block font-mono text-[9.5px] tracking-wide-sm text-offwhite/40">
                        {t('stay.egp')} · {t('safari.perProgram')}
                      </span>
                    </td>

                    {/* book */}
                    <td className="px-5 py-5 text-end sm:py-6 sm:pe-7 sm:ps-0">
                      <a
                        href={askHref(p.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t('safari.book')} — ${t(`safari.programs.${p.id}.name`)}`}
                        className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-[11px] font-medium tracking-wide-sm uppercase transition-all duration-400 ${
                          p.featured
                            ? 'bg-gold text-ink hover:bg-gold-light'
                            : 'border border-white/18 text-offwhite/75 hover:border-gold/60 hover:text-gold'
                        }`}
                      >
                        <MessageCircle size={12} strokeWidth={1.8} />
                        <span className="hidden sm:inline">{t('safari.book')}</span>
                      </a>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          {/* The two things that change the final number: food and the transfer. */}
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <Reveal delay={0.15} className="flex items-start gap-3.5 rounded-[4px] border border-ember/30 bg-ember/8 p-5 sm:p-6">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ember/20 text-ember">
                <Info size={13} strokeWidth={1.9} />
              </span>
              <span>
                <span className="block font-mono text-[10px] tracking-micro uppercase text-ember">
                  {t('safari.noteTitle')}
                </span>
                <span className="mt-2 block text-[13.5px] leading-relaxed text-offwhite/60">
                  {t('safari.note')}
                </span>
              </span>
            </Reveal>

            <Reveal delay={0.22} className="flex items-start gap-3.5 rounded-[4px] border border-gold/25 bg-gold/6 p-5 sm:p-6">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold">
                <Bus size={13} strokeWidth={1.8} />
              </span>
              <span>
                <span className="block font-mono text-[10px] tracking-micro uppercase text-gold">
                  {t('transfer.title')}
                </span>
                <span className="mt-2 block text-[13.5px] leading-relaxed text-offwhite/60">
                  {t('transfer.privateText')}
                </span>
                <span className="mt-2.5 block text-[12.5px] leading-relaxed text-offwhite/45">
                  {t('transfer.note')}
                </span>
              </span>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── what is included ── */}
      <section className="paper grain relative overflow-hidden py-24 sm:py-32">
        <div className="relative mx-auto max-w-[1400px] px-6 sm:px-8">
          <div className="max-w-2xl">
            <SectionLabel>{t('safari.includesTitle')}</SectionLabel>
            <SplitText
              as="h2"
              text={t('safari.includesTitle')}
              className="mt-5 block font-serif text-[8.5vw] leading-[1.05] tracking-display text-ink sm:text-[4.6vw] lg:text-[3rem]"
            />
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SAFARI_INCLUDES.map((inc, i) => {
              const Icon = INCLUDE_ICONS[inc.icon]
              return (
                <motion.div
                  key={inc.id}
                  className="group rounded-[3px] border border-ink/10 bg-white/35 p-6 transition-colors duration-500 hover:border-gold/45"
                  initial={{ opacity: 0, y: 34 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={inView}
                  transition={{ duration: 0.7, ease: EASE, delay: i * 0.09 }}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-deep/35 text-gold-deep transition-all duration-500 group-hover:border-gold-deep group-hover:bg-gold-deep group-hover:text-offwhite">
                    <Icon size={16} strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-5 font-serif text-xl text-ink">{t(`safari.includes.${inc.id}.title`)}</h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink/58">
                    {t(`safari.includes.${inc.id}.text`)}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── clips ── */}
      {SAFARI_VIDEOS.length > 0 && (
        <section className="relative overflow-hidden bg-ink py-24 sm:py-32">
          <div className="relative mx-auto max-w-[1400px] px-6 sm:px-8">
            <SectionLabel tone="light">{t('safari.videoTitle')}</SectionLabel>
            <SplitText
              as="h2"
              text={t('safari.videoTitle')}
              className="mt-5 block font-serif text-[8.5vw] leading-tight tracking-display text-offwhite sm:text-[4.4vw] lg:text-[2.8rem]"
            />
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {SAFARI_VIDEOS.filter((v) => v.src).map((v) => (
                <Clip key={v.src} src={v.src} poster={v.poster} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── gallery ── */}
      <section className="relative overflow-hidden bg-[#0d0d0c] py-24 sm:py-32 lg:py-40">
        <div className="relative mx-auto max-w-[1500px] px-6 sm:px-8">
          <SectionLabel tone="light">{t('safari.galleryTitle')}</SectionLabel>
          <SplitText
            as="h2"
            text={t('safari.galleryTitle')}
            className="mt-5 block font-serif text-[9vw] leading-tight tracking-display text-offwhite sm:text-[4.6vw] lg:text-[3rem]"
          />

          <div className="mt-14 columns-2 gap-4 md:columns-3 [&>*]:mb-4">
            {SAFARI_GALLERY.map((shot, i) => (
              <motion.div
                key={shot.src + i}
                className="group relative overflow-hidden rounded-[3px] break-inside-avoid hairline-dark"
                initial={{ opacity: 0, scale: 0.94, y: 26 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={inView}
                transition={{ duration: 0.65, ease: EASE, delay: Math.min(i * 0.06, 0.4) }}
              >
                <img
                  src={shot.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full object-cover transition-transform duration-[1.3s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
                />
              </motion.div>
            ))}
          </div>

          <Reveal delay={0.15} className="mt-9 text-center">
            <span className="font-mono text-[9.5px] tracking-micro uppercase text-offwhite/30">
              {t('gallery.credit')} — {SITE.photoCredit}
            </span>
          </Reveal>
        </div>
      </section>

      {/* ── closing CTA ── */}
      <section className="relative overflow-hidden bg-ink py-24 sm:py-32">
        <div className="pointer-events-none absolute inset-0 opacity-50">
          <Starfield density={0.00011} />
        </div>
        <ParallaxImage
          src="/img/safari/convoy-horizon.jpg"
          alt=""
          speed={50}
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />

        <div className="relative mx-auto max-w-2xl px-6 text-center sm:px-8">
          <SectionLabel tone="light" className="justify-center">{t('safari.label')}</SectionLabel>
          <SplitText
            as="h2"
            text={t('safari.ctaTitle')}
            className="mt-5 block font-serif text-[10vw] leading-tight tracking-display text-offwhite sm:text-[5vw] lg:text-[3.4rem]"
          />
          <Reveal delay={0.12}>
            <p className="mt-5 text-[15px] leading-relaxed text-offwhite/55">{t('safari.ctaLead')}</p>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Magnetic>
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-full bg-gold px-8 py-3.5 text-[12.5px] font-medium tracking-wide-sm uppercase text-ink transition-all duration-400 hover:bg-gold-light"
              >
                <MessageCircle size={14} strokeWidth={1.8} />
                {t('booking.waCta')}
              </a>
            </Magnetic>
            <Magnetic>
              <button
                onClick={() => navigate('home')}
                className="rounded-full border border-offwhite/25 px-8 py-3.5 text-[12.5px] tracking-wide-sm uppercase text-offwhite/85 transition-all duration-400 hover:border-gold/60 hover:text-gold"
              >
                {t('safari.back')}
              </button>
            </Magnetic>
          </Reveal>
        </div>
      </section>
    </>
  )
}
