import { Phone, Mail, ArrowUp } from 'lucide-react'
import { Instagram, Facebook, WhatsApp } from './ui/BrandIcons'
import { useI18n, LOCALES, LANG_CODES } from '../i18n'
import { SITE } from '../data/site'
import { navigate } from '../lib/router'
import { Reveal, Magnetic } from './ui/Motion'

const LINKS = [
  { id: 'story', key: 'nav.story' },
  { id: 'stay', key: 'nav.stay' },
  { id: 'menu', key: 'nav.dining' },
  { id: 'gallery', key: 'nav.gallery' },
  { id: 'location', key: 'nav.location' },
  { id: 'faq', key: 'nav.faq' },
]

export default function Footer({ onScrollTo, route = 'home' }) {
  const { t, lang, setLang } = useI18n()
  const year = new Date().getFullYear()

  /** Section links only resolve on the home page — go back there first. */
  const go = (id) => {
    if (route !== 'home') {
      navigate('home')
      requestAnimationFrame(() => requestAnimationFrame(() => onScrollTo(id)))
      return
    }
    onScrollTo(id)
  }

  const socials = [
    SITE.instagram && { href: SITE.instagram, Icon: Instagram, label: 'Instagram' },
    SITE.facebook && { href: SITE.facebook, Icon: Facebook, label: 'Facebook' },
    SITE.whatsapp && { href: `https://wa.me/${SITE.whatsapp}`, Icon: WhatsApp, label: 'WhatsApp' },
  ].filter(Boolean)

  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-[#0b0b0a] pt-20 pb-10">
      {/* dune line */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 w-full text-gold/8"
        aria-hidden="true"
      >
        <path fill="currentColor" d="M0,92 C280,42 520,132 800,86 C1040,46 1200,18 1440,68 L1440,0 L0,0 Z" />
      </svg>

      <div className="relative mx-auto max-w-[1400px] px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* brand */}
          <Reveal>
            <div className="flex items-center gap-3.5">
              <img src="/img/logo-mark-light.png" alt="" className="h-12 w-12 object-contain" />
              <span className="leading-none">
                <span className="block font-serif text-lg tracking-display text-offwhite">GHALION</span>
                <span className="block font-mono text-[9px] tracking-micro text-gold/75">CAMP</span>
              </span>
            </div>
            <p className="mt-6 max-w-xs text-[13.5px] leading-relaxed text-offwhite/45">{t('footer.tagline')}</p>
          </Reveal>

          {/* explore */}
          <Reveal delay={0.08}>
            <p className="font-mono text-[9.5px] tracking-micro uppercase text-gold/70">{t('footer.quick')}</p>
            <ul className="mt-5 space-y-2.5">
              {LINKS.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => go(l.id)}
                    className="text-[13.5px] text-offwhite/50 transition-colors duration-300 hover:text-gold"
                  >
                    {t(l.key)}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => navigate('safari')}
                  className={`text-[13.5px] transition-colors duration-300 hover:text-gold ${
                    route === 'safari' ? 'text-gold' : 'text-offwhite/50'
                  }`}
                >
                  {t('safari.navTitle')}
                </button>
              </li>
            </ul>
          </Reveal>

          {/* contact */}
          <Reveal delay={0.14}>
            <p className="font-mono text-[9.5px] tracking-micro uppercase text-gold/70">{t('footer.contact')}</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-2.5 text-[13.5px] text-offwhite/50 transition-colors duration-300 hover:text-gold"
                >
                  <Phone size={13} strokeWidth={1.6} />
                  <span dir="ltr">{SITE.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-2.5 text-[13.5px] text-offwhite/50 transition-colors duration-300 hover:text-gold"
                >
                  <Mail size={13} strokeWidth={1.6} />
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13.5px] text-offwhite/50 transition-colors duration-300 hover:text-gold"
                >
                  {t('location.title')}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex gap-2.5">
              {socials.map(({ href, Icon, label }) => (
                <Magnetic key={label} strength={0.35}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-offwhite/55 transition-all duration-300 hover:border-gold hover:bg-gold hover:text-ink"
                  >
                    <Icon size={14} strokeWidth={1.6} />
                  </a>
                </Magnetic>
              ))}
            </div>
          </Reveal>

          {/* language */}
          <Reveal delay={0.2}>
            <p className="font-mono text-[9.5px] tracking-micro uppercase text-gold/70">{t('footer.lang')}</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {LANG_CODES.map((code) => (
                <li key={code}>
                  <button
                    onClick={() => setLang(code)}
                    className={`flex items-center gap-2 text-[13px] transition-colors duration-300 ${
                      code === lang ? 'text-gold' : 'text-offwhite/45 hover:text-offwhite/80'
                    }`}
                  >
                    <span aria-hidden="true">{LOCALES[code].meta.flag}</span>
                    {LOCALES[code].meta.short}
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-white/8 pt-7 sm:flex-row">
          <p className="font-mono text-[10.5px] tracking-wide-sm text-offwhite/32">
            © {year} {SITE.name}. {t('footer.rights')}
          </p>
          <div className="flex items-center gap-5">
            <span className="font-mono text-[10.5px] tracking-wide-sm text-offwhite/25">
              {t('gallery.credit')} — {SITE.photoCredit}
            </span>
            <Magnetic strength={0.35}>
              <button
                onClick={() => go('home')}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-offwhite/55 transition-all duration-300 hover:border-gold hover:text-gold"
                aria-label="Top"
              >
                <ArrowUp size={14} strokeWidth={1.6} />
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
    </footer>
  )
}
