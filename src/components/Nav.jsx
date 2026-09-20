import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import { Menu, X, Globe, Check } from 'lucide-react'
import { useI18n, LOCALES, LANG_CODES } from '../i18n'
import { useActiveSection } from '../lib/hooks'
import { navigate } from '../lib/router'
import { EASE } from '../lib/motion'
import { Magnetic } from './ui/Motion'

const LINKS = [
  { id: 'story', key: 'nav.story' },
  { id: 'experience', key: 'nav.stay' },
  { id: 'stay', key: 'nav.stay' },
  { id: 'menu', key: 'nav.dining' },
  { id: 'gallery', key: 'nav.gallery' },
  { id: 'location', key: 'nav.location' },
  { id: 'faq', key: 'nav.faq' },
]

// The nav shows a trimmed set; `stay` covers both experience and packages.
const NAV_ITEMS = [
  { id: 'story', key: 'nav.story' },
  { id: 'stay', key: 'nav.stay' },
  { id: 'menu', key: 'nav.dining' },
  { id: 'gallery', key: 'nav.gallery' },
  { id: 'location', key: 'nav.location' },
  { id: 'faq', key: 'nav.faq' },
]

const SECTION_IDS = ['home', ...LINKS.map((l) => l.id), 'booking']

export default function Nav({ lenisRef, route = 'home' }) {
  const { t, lang, setLang, isRTL } = useI18n()
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)
  const langRef = useRef(null)

  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (v) => setSolid(v > 60))

  useEffect(() => {
    const onClick = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') { setLangOpen(false); setOpen(false) }
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    if (open) lenisRef?.current?.stop()
    else lenisRef?.current?.start()
  }, [open, lenisRef])

  const scrollToId = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    const lenis = lenisRef?.current
    if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.3 })
    else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  /** Section links live on the home page — come back to it first if we left. */
  const go = (id) => {
    setOpen(false)
    if (route !== 'home') {
      navigate('home')
      // The home tree has to mount before its sections can be measured.
      requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(id)))
      return
    }
    scrollToId(id)
  }

  const goSafari = () => {
    setOpen(false)
    navigate('safari')
  }

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[900]"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 0.2 }}
      >
        <div
          className={`transition-all duration-500 ${
            solid
              ? 'border-b border-white/8 bg-ink/85 backdrop-blur-xl'
              : 'border-b border-transparent bg-gradient-to-b from-black/45 to-transparent'
          }`}
        >
          <nav className="mx-auto flex h-[var(--nav-h)] max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8">
            {/* brand */}
            <button onClick={() => go('home')} className="group flex items-center gap-3" aria-label="Ghalion Camp">
              <img src="/img/logo-mark-light.png" alt="" className="h-9 w-9 object-contain transition-transform duration-500 group-hover:scale-110" />
              <span className="hidden leading-none sm:block">
                <span className="block font-serif text-[15px] tracking-display text-offwhite">GHALION</span>
                <span className="block font-mono text-[8px] tracking-micro text-gold/75">CAMP</span>
              </span>
            </button>

            {/* desktop links */}
            <ul className="hidden items-center gap-1 lg:flex">
              <li>
                <button
                  onClick={goSafari}
                  className={`relative px-3.5 py-2 text-[12.5px] tracking-wide-sm uppercase transition-colors duration-300 ${
                    route === 'safari' ? 'text-gold' : 'text-offwhite/65 hover:text-offwhite'
                  }`}
                >
                  {t('safari.navTitle')}
                  {route === 'safari' && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-px h-px bg-gold"
                      transition={{ duration: 0.4, ease: EASE }}
                    />
                  )}
                </button>
              </li>
              {NAV_ITEMS.map((l) => {
                const on = route === 'home' && (active === l.id || (l.id === 'stay' && active === 'experience'))
                return (
                  <li key={l.id}>
                    <button
                      onClick={() => go(l.id)}
                      className={`relative px-3.5 py-2 text-[12.5px] tracking-wide-sm uppercase transition-colors duration-300 ${
                        on ? 'text-gold' : 'text-offwhite/65 hover:text-offwhite'
                      }`}
                    >
                      {t(l.key)}
                      {on && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute inset-x-3 -bottom-px h-px bg-gold"
                          transition={{ duration: 0.4, ease: EASE }}
                        />
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>

            <div className="flex items-center gap-2">
              {/* language */}
              <div ref={langRef} className="relative">
                <button
                  onClick={() => setLangOpen((v) => !v)}
                  className="flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 text-[11px] tracking-wide-sm text-offwhite/80 transition-colors duration-300 hover:border-gold/50 hover:text-gold"
                  aria-haspopup="listbox"
                  aria-expanded={langOpen}
                  aria-label={t('footer.lang')}
                >
                  <Globe size={13} strokeWidth={1.6} />
                  {LOCALES[lang].meta.short}
                </button>
                <AnimatePresence>
                  {langOpen && (
                    <motion.ul
                      role="listbox"
                      initial={{ opacity: 0, y: -8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.97 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className={`absolute top-[calc(100%+10px)] z-10 w-48 overflow-hidden rounded-xl border border-white/10 bg-ink/95 py-1.5 shadow-2xl backdrop-blur-xl ${
                        isRTL ? 'left-0' : 'right-0'
                      }`}
                    >
                      {LANG_CODES.map((code) => (
                        <li key={code}>
                          <button
                            role="option"
                            aria-selected={code === lang}
                            onClick={() => { setLang(code); setLangOpen(false) }}
                            className={`flex w-full items-center justify-between gap-2 px-3.5 py-2 text-[13px] transition-colors ${
                              code === lang ? 'text-gold' : 'text-offwhite/70 hover:bg-white/5 hover:text-offwhite'
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <span aria-hidden="true">{LOCALES[code].meta.flag}</span>
                              {LOCALES[code].meta.name}
                            </span>
                            {code === lang && <Check size={13} strokeWidth={2} />}
                          </button>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              {/* book */}
              <Magnetic className="hidden sm:inline-block">
                <button
                  onClick={() => go('booking')}
                  className="rounded-full bg-gold px-5 py-2 text-[12px] font-medium tracking-wide-sm uppercase text-ink transition-all duration-300 hover:bg-gold-light"
                >
                  {t('nav.book')}
                </button>
              </Magnetic>

              {/* burger */}
              <button
                onClick={() => setOpen(true)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-offwhite/80 transition-colors hover:border-gold/50 hover:text-gold lg:hidden"
                aria-label={t('common.menu')}
              >
                <Menu size={17} strokeWidth={1.6} />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[950] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="absolute inset-0 bg-ink/96 backdrop-blur-xl" onClick={() => setOpen(false)} />
            <motion.div
              className="relative flex h-full flex-col px-7 pt-7"
              initial={{ y: -18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -18, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <div className="flex items-center justify-between">
                <img src="/img/logo-mark-light.png" alt="" className="h-10 w-10 object-contain" />
                <button
                  onClick={() => setOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-offwhite"
                  aria-label={t('common.close')}
                >
                  <X size={18} strokeWidth={1.6} />
                </button>
              </div>

              <ul className="mt-12 flex flex-col gap-1">
                <motion.li
                  initial={{ opacity: 0, x: isRTL ? 26 : -26 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1, duration: 0.5, ease: EASE }}
                >
                  <button
                    onClick={goSafari}
                    className={`w-full border-b border-white/6 py-4 text-start font-serif text-[26px] transition-colors hover:text-gold ${
                      route === 'safari' ? 'text-gold' : 'text-offwhite/85'
                    }`}
                  >
                    {t('safari.navTitle')}
                  </button>
                </motion.li>
                {NAV_ITEMS.map((l, i) => (
                  <motion.li
                    key={l.id}
                    initial={{ opacity: 0, x: isRTL ? 26 : -26 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.16, duration: 0.5, ease: EASE }}
                  >
                    <button
                      onClick={() => go(l.id)}
                      className="w-full border-b border-white/6 py-4 text-start font-serif text-[26px] text-offwhite/85 transition-colors hover:text-gold"
                    >
                      {t(l.key)}
                    </button>
                  </motion.li>
                ))}
              </ul>

              <motion.button
                onClick={() => go('booking')}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5, ease: EASE }}
                className="mt-10 rounded-full bg-gold py-3.5 text-[13px] font-medium tracking-wide-sm uppercase text-ink"
              >
                {t('nav.book')}
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
