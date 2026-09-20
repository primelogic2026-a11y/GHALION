import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'
import en from './locales/en'
import ar from './locales/ar'
import fr from './locales/fr'
import de from './locales/de'
import es from './locales/es'
import el from './locales/el'
import ja from './locales/ja'

export const LOCALES = { en, ar, fr, de, es, el, ja }
export const LANG_CODES = Object.keys(LOCALES)

const STORAGE_KEY = 'ghalion.lang'

/** Pick the best starting language: saved choice → browser → English. */
function detectLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && LOCALES[saved]) return saved
  } catch { /* private mode / blocked storage */ }
  const nav = typeof navigator !== 'undefined' ? navigator.languages || [navigator.language] : []
  for (const raw of nav) {
    const code = String(raw || '').slice(0, 2).toLowerCase()
    if (LOCALES[code]) return code
  }
  return 'en'
}

const I18nContext = createContext(null)

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(detectLang)

  const dict = LOCALES[lang] || en
  const dir = dict.meta.dir

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = dir
    try { localStorage.setItem(STORAGE_KEY, lang) } catch { /* ignore */ }
  }, [lang, dir])

  const setLang = useCallback((code) => {
    if (LOCALES[code]) setLangState(code)
  }, [])

  /**
   * t('stay.plans.oneNight.name') → string
   * t('stay.capacity', { n: 3 })  → interpolates {n}
   * Falls back through English so a missing key never blanks the UI.
   */
  const t = useCallback((path, vars) => {
    const read = (src) => path.split('.').reduce((acc, k) => (acc == null ? acc : acc[k]), src)
    let v = read(dict)
    if (v === undefined) v = read(en)
    if (v === undefined) return path
    if (typeof v === 'string' && vars) {
      return v.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? String(vars[k]) : m))
    }
    return v
  }, [dict])

  const value = useMemo(() => ({ lang, setLang, dir, t, dict, isRTL: dir === 'rtl' }), [lang, setLang, dir, t, dict])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>')
  return ctx
}

/** Locale-aware number formatting (Arabic gets Eastern-Arabic digits). */
export function useNum() {
  const { lang } = useI18n()
  return useCallback(
    (n) => new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : lang).format(n),
    [lang],
  )
}
