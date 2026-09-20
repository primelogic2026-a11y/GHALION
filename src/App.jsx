import { useCallback, useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { I18nProvider, useI18n } from './i18n'
import { SITE } from './data/site'
import { useSmoothScroll, useReducedMotion } from './lib/hooks'
import { useRoute } from './lib/router'

import Preloader from './components/Preloader'
import Cursor from './components/ui/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Story from './components/Story'
import Pillars from './components/Pillars'
import Experience from './components/Experience'
import Stay from './components/Stay'
import MenuSection from './components/MenuSection'
import Gallery from './components/Gallery'
import Location from './components/Location'
import Booking from './components/Booking'
import Safari from './components/Safari'
import Faq from './components/Faq'
import Footer from './components/Footer'

function Site() {
  const { t } = useI18n()
  const route = useRoute()
  const reduced = useReducedMotion()
  const lenisRef = useSmoothScroll(!reduced)
  const [ready, setReady] = useState(false)
  const [preselect, setPreselect] = useState(null)

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })

  const scrollTo = useCallback(
    (id) => {
      const el = document.getElementById(id)
      if (!el) return
      const lenis = lenisRef.current
      if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.3 })
      else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    },
    [lenisRef],
  )

  // A route change is a new page, not a scroll position to keep.
  useEffect(() => {
    const lenis = lenisRef.current
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [route, lenisRef])

  const bookPackage = useCallback(
    (pkgId) => {
      setPreselect(pkgId)
      scrollTo('booking')
    },
    [scrollTo],
  )

  return (
    <>
      <Preloader onDone={() => setReady(true)} />
      <Cursor />

      {/* scroll progress rail */}
      <motion.div
        className="fixed inset-x-0 top-0 z-[999] h-[2px] origin-left bg-gold"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />

      <Nav lenisRef={lenisRef} route={route} />

      <main>
        {route === 'safari' ? (
          <Safari onScrollTo={scrollTo} />
        ) : (
          <>
            <Hero onScrollTo={scrollTo} />
            <Marquee />
            <Story />
            <Pillars />
            <Experience />
            <Stay onBook={bookPackage} />
            <MenuSection />
            <Gallery lenisRef={lenisRef} />
            <Location />
            <Booking preselect={preselect} />
            <Faq />
          </>
        )}
      </main>

      <Footer onScrollTo={scrollTo} route={route} />

      {/* floating WhatsApp */}
      <motion.a
        href={`https://wa.me/${SITE.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('booking.waCta')}
        className="fixed bottom-5 end-5 z-[880] flex h-13 w-13 items-center justify-center rounded-full bg-gold text-ink shadow-[0_10px_34px_-8px_rgba(201,162,77,.7)] transition-colors duration-300 hover:bg-gold-light sm:bottom-7 sm:end-7"
        style={{ height: 52, width: 52 }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: ready ? 1 : 0, scale: ready ? 1 : 0.6 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <MessageCircle size={21} strokeWidth={1.7} />
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-gold/40" />
      </motion.a>
    </>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <Site />
    </I18nProvider>
  )
}
