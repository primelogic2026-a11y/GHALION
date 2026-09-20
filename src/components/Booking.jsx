import { useCallback, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Minus, Plus, ExternalLink, MessageCircle, RotateCcw, CreditCard,
  Copy, Check, Send, Wallet, Landmark, QrCode, AlertCircle,
} from 'lucide-react'
import { useI18n, useNum } from '../i18n'
import { PACKAGES, MENU, PAYMENT, SITE } from '../data/site'
import { EASE } from '../lib/motion'
import { Reveal, SplitText, Magnetic } from './ui/Motion'
import SectionLabel from './ui/SectionLabel'
import Starfield from './ui/Starfield'

const DINNERS = MENU.find((g) => g.group === 'dinner')?.items ?? []

/** The Google Form link is optional — hide the card until a real one is set. */
const HAS_FORM = !/PLACEHOLDER/i.test(SITE.bookingFormUrl || '')

/** Today as `YYYY-MM-DD` in the visitor's own timezone, for the date floor. */
function todayISO() {
  const d = new Date()
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 10)
}

/** −/+ number control. Declared at module scope so it never remounts. */
function Stepper({ value, onChange, min = 1, max = 40, label, format }) {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-offwhite/70 transition-colors hover:border-gold hover:text-gold disabled:opacity-30"
        disabled={value <= min}
        aria-label={`${label} −`}
      >
        <Minus size={14} strokeWidth={1.8} />
      </button>
      <span className="w-12 text-center font-serif text-2xl text-offwhite tabular-nums">{format(value)}</span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-offwhite/70 transition-colors hover:border-gold hover:text-gold disabled:opacity-30"
        disabled={value >= max}
        aria-label={`${label} +`}
      >
        <Plus size={14} strokeWidth={1.8} />
      </button>
    </div>
  )
}

/** Labelled dark-theme field wrapper. */
function Field({ label, hint, htmlFor, children }) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="flex items-baseline gap-2">
        <span className="font-mono text-[9.5px] tracking-micro uppercase text-offwhite/35">{label}</span>
        {hint && <span className="font-mono text-[9px] tracking-wide-sm text-offwhite/22">{hint}</span>}
      </span>
      <span className="mt-2.5 block">{children}</span>
    </label>
  )
}

const INPUT =
  'w-full rounded-[3px] border border-white/12 bg-[#0e0d0c] px-3.5 py-2.5 text-[13.5px] text-offwhite/85 outline-none transition-colors placeholder:text-offwhite/25 focus:border-gold/60'

/**
 * One copyable payment detail. Values are forced `ltr` so an IBAN or a phone
 * number never renders scrambled inside the Arabic layout.
 */
function PayRow({ label, value, copied, onCopy, copyLabel, copiedLabel }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-white/6 py-3 last:border-0">
      <span className="min-w-0">
        <span className="block font-mono text-[9px] tracking-micro uppercase text-offwhite/32">{label}</span>
        <span dir="ltr" className="mt-1 block text-start font-mono text-[12.5px] break-all text-offwhite/85">
          {value}
        </span>
      </span>
      <button
        type="button"
        onClick={onCopy}
        className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/12 px-2.5 py-1.5 font-mono text-[9px] tracking-micro uppercase text-offwhite/45 transition-colors hover:border-gold/60 hover:text-gold"
        aria-label={`${copyLabel} — ${label}`}
      >
        {copied ? <Check size={10} strokeWidth={2.2} /> : <Copy size={10} strokeWidth={1.8} />}
        {copied ? copiedLabel : copyLabel}
      </button>
    </div>
  )
}

/**
 * Booking request form + price estimator + the deposit channels.
 *
 * There is no backend: submitting composes a structured WhatsApp message and
 * hands it to the guest's own WhatsApp to send, so the request always arrives
 * from a number the team can reply to.
 */
export default function Booking({ preselect }) {
  const { t, isRTL } = useI18n()
  const num = useNum()

  const [pkgId, setPkgId] = useState(PACKAGES[2].id)
  const [people, setPeople] = useState(2)
  const [extraId, setExtraId] = useState('')
  const [extraQty, setExtraQty] = useState(0)

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState('')
  const [notes, setNotes] = useState('')

  const [showErrors, setShowErrors] = useState(false)
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState('')

  // A package card deep-links into the calculator. Adjusting state during
  // render (rather than in an effect) keeps the jump and the selection in the
  // same paint — the card never flashes the old package.
  const [lastPreselect, setLastPreselect] = useState(null)
  if (preselect !== lastPreselect) {
    setLastPreselect(preselect)
    if (preselect && PACKAGES.some((p) => p.id === preselect)) setPkgId(preselect)
  }

  const pkg = PACKAGES.find((p) => p.id === pkgId) || PACKAGES[0]
  const extra = DINNERS.find((d) => d.id === extraId)

  const { pkgTotal, extrasTotal, total } = useMemo(() => {
    const a = pkg.price * people
    const b = extra ? extra.price * extraQty : 0
    return { pkgTotal: a, extrasTotal: b, total: a + b }
  }, [pkg, people, extra, extraQty])

  const missing = {
    name: !name.trim(),
    phone: !phone.trim(),
    date: !date,
  }
  const invalid = missing.name || missing.phone || missing.date

  const reset = () => {
    setPkgId(PACKAGES[2].id)
    setPeople(2)
    setExtraId('')
    setExtraQty(0)
    setName('')
    setPhone('')
    setDate('')
    setNotes('')
    setShowErrors(false)
    setSent(false)
  }

  const copy = useCallback((key, value) => {
    const done = () => {
      setCopied(key)
      setTimeout(() => setCopied((c) => (c === key ? '' : c)), 1600)
    }
    // Clipboard API needs a secure context; fall back to a throwaway textarea.
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(value).then(done).catch(done)
      return
    }
    const ta = document.createElement('textarea')
    ta.value = value
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    try { document.execCommand('copy') } catch { /* nothing else to try */ }
    document.body.removeChild(ta)
    done()
  }, [])

  /** The message the guest sends us. Dates go out as ISO so they never read as ambiguous. */
  const waHref = useMemo(() => {
    const lines = [
      t('booking.waMessage'),
      '',
      `• ${t('booking.form.name')}: ${name.trim()}`,
      `• ${t('booking.form.phone')}: ${phone.trim()}`,
      `• ${t('booking.form.date')}: ${date}`,
      `• ${t('booking.pkg')}: ${t(`stay.plans.${pkg.id}.name`)}`,
      `• ${t('booking.people')}: ${num(people)}`,
    ]
    if (extra && extraQty > 0) {
      lines.push(`• ${t('booking.extras')}: ${t(`menu.items.${extra.id}`)} × ${num(extraQty)}`)
    }
    if (notes.trim()) lines.push(`• ${t('booking.form.notes')} ${notes.trim()}`)
    lines.push('', `• ${t('booking.total')}: ${num(total)} ${t('stay.egp')}`)
    return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
  }, [t, num, name, phone, date, notes, pkg, people, extra, extraQty, total])

  const submit = (e) => {
    e.preventDefault()
    if (invalid) {
      setShowErrors(true)
      return
    }
    setSent(true)
    window.open(waHref, '_blank', 'noopener,noreferrer')
  }

  const bank = PAYMENT.bank

  return (
    <section id="booking" className="relative overflow-hidden bg-ink py-24 sm:py-32 lg:py-40">
      <div className="pointer-events-none absolute inset-0 opacity-55">
        <Starfield density={0.00011} />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(ellipse_at_50%_110%,rgba(201,162,77,.16),transparent_60%)]" />

      <div className="relative mx-auto max-w-[1400px] px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel tone="light" className="justify-center">{t('booking.label')}</SectionLabel>
          <SplitText
            as="h2"
            text={t('booking.title')}
            className="mt-5 block font-serif text-[11vw] leading-tight tracking-display text-offwhite sm:text-[5.5vw] lg:text-[4rem]"
          />
          <Reveal delay={0.12}>
            <p className="mt-5 text-[15px] leading-relaxed text-offwhite/55">{t('booking.lead')}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          {/* ── the form ── */}
          <Reveal className="rounded-[4px] bg-[#141312]/85 p-7 ring-1 ring-white/10 backdrop-blur-sm sm:p-9">
            <form onSubmit={submit} noValidate>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl text-offwhite">{t('booking.form.title')}</h3>
                  <p className="mt-1.5 text-[13px] text-offwhite/45">{t('booking.form.lead')}</p>
                </div>
                <button
                  type="button"
                  onClick={reset}
                  className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 font-mono text-[9.5px] tracking-micro uppercase text-offwhite/50 transition-colors hover:border-gold/50 hover:text-gold"
                >
                  <RotateCcw size={10} strokeWidth={1.8} />
                  {t('booking.reset')}
                </button>
              </div>

              {/* who + when */}
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <Field label={t('booking.form.name')} htmlFor="bk-name">
                  <input
                    id="bk-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t('booking.form.namePh')}
                    autoComplete="name"
                    aria-invalid={showErrors && missing.name}
                    className={`${INPUT} ${showErrors && missing.name ? 'border-ember/70' : ''}`}
                  />
                </Field>

                <Field label={t('booking.form.phone')} htmlFor="bk-phone">
                  <input
                    id="bk-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t('booking.form.phonePh')}
                    autoComplete="tel"
                    aria-invalid={showErrors && missing.phone}
                    className={`${INPUT} text-start ${showErrors && missing.phone ? 'border-ember/70' : ''}`}
                  />
                </Field>

                <Field label={t('booking.form.date')} htmlFor="bk-date">
                  <input
                    id="bk-date"
                    type="date"
                    dir="ltr"
                    value={date}
                    min={todayISO()}
                    onChange={(e) => setDate(e.target.value)}
                    aria-invalid={showErrors && missing.date}
                    className={`${INPUT} text-start [color-scheme:dark] ${showErrors && missing.date ? 'border-ember/70' : ''}`}
                  />
                </Field>

                <div className="flex flex-col justify-between">
                  <span className="flex items-baseline gap-2">
                    <span className="font-mono text-[9.5px] tracking-micro uppercase text-offwhite/35">
                      {t('booking.people')}
                    </span>
                    <span className="font-mono text-[9px] tracking-wide-sm text-offwhite/22">
                      {t('booking.perPersonNote')}
                    </span>
                  </span>
                  <div className="mt-2.5">
                    <Stepper value={people} onChange={setPeople} min={1} max={40} label={t('booking.people')} format={num} />
                  </div>
                </div>
              </div>

              {/* package picker */}
              <p className="mt-8 font-mono text-[9.5px] tracking-micro uppercase text-offwhite/35">{t('booking.pkg')}</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {PACKAGES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPkgId(p.id)}
                    aria-pressed={p.id === pkgId}
                    className={`relative rounded-[3px] border p-3.5 text-start transition-all duration-300 ${
                      p.id === pkgId ? 'border-gold/70 bg-gold/8' : 'border-white/10 hover:border-white/25'
                    }`}
                  >
                    <span className="block text-[13px] leading-snug text-offwhite/85">
                      {t(`stay.plans.${p.id}.name`)}
                    </span>
                    <span className="mt-1.5 block font-mono text-[11px] tracking-wide-sm text-gold/85">
                      {num(p.price)} {t('stay.egp')} / {t('stay.perPerson')}
                    </span>
                  </button>
                ))}
              </div>

              {/* extras */}
              <div className="mt-8 border-t border-white/8 pt-7">
                <p className="font-mono text-[9.5px] tracking-micro uppercase text-offwhite/35">{t('booking.extras')}</p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <select
                    value={extraId}
                    onChange={(e) => {
                      setExtraId(e.target.value)
                      setExtraQty(e.target.value ? Math.max(1, extraQty) : 0)
                    }}
                    aria-label={t('booking.extras')}
                    className={`${INPUT} min-w-0 flex-1`}
                  >
                    <option value="">{t('booking.none')}</option>
                    {DINNERS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {t(`menu.items.${d.id}`)} — {num(d.price)} {t('menu.egp')}
                      </option>
                    ))}
                  </select>
                  {extraId && (
                    <Stepper value={extraQty} onChange={setExtraQty} min={1} max={40} label={t('booking.extras')} format={num} />
                  )}
                </div>
              </div>

              {/* notes */}
              <div className="mt-7">
                <Field label={t('booking.form.notes')} hint={t('booking.form.optional')} htmlFor="bk-notes">
                  <textarea
                    id="bk-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t('booking.form.notesPh')}
                    className={`${INPUT} resize-y`}
                  />
                </Field>
              </div>

              {/* total */}
              <div className="mt-8 border-t border-white/8 pt-7">
                <div className="flex items-end justify-between gap-4">
                  <div className="space-y-1 font-mono text-[11px] tracking-wide-sm text-offwhite/40">
                    <p>
                      {t(`stay.plans.${pkg.id}.name`)} × {num(people)} = {num(pkgTotal)}
                    </p>
                    {extrasTotal > 0 && (
                      <p>
                        {t(`menu.items.${extra.id}`)} × {num(extraQty)} = {num(extrasTotal)}
                      </p>
                    )}
                  </div>
                  <div className={isRTL ? 'text-start' : 'text-end'}>
                    <p className="font-mono text-[9.5px] tracking-micro uppercase text-offwhite/35">
                      {t('booking.total')}
                    </p>
                    <AnimatePresence mode="popLayout">
                      <motion.p
                        key={total}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="mt-1 font-serif text-[2.8rem] leading-none text-gold-light tabular-nums"
                      >
                        {num(total)}
                      </motion.p>
                    </AnimatePresence>
                    <p className="mt-1 font-mono text-[11px] tracking-wide-sm text-offwhite/45">{t('stay.egp')}</p>
                  </div>
                </div>
              </div>

              {/* submit */}
              <AnimatePresence>
                {showErrors && invalid && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    role="alert"
                    className="mt-6 flex items-center gap-2 overflow-hidden text-[12.5px] text-ember"
                  >
                    <AlertCircle size={13} strokeWidth={1.8} />
                    {t('booking.form.missing')}
                  </motion.p>
                )}
              </AnimatePresence>

              <Magnetic strength={0.16} className="mt-6 block">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2.5 rounded-full bg-gold py-3.5 text-[12px] font-medium tracking-wide-sm uppercase text-ink transition-all duration-400 hover:bg-gold-light"
                >
                  <Send size={14} strokeWidth={1.8} className={isRTL ? 'scale-x-[-1]' : ''} />
                  {t('booking.form.submit')}
                </button>
              </Magnetic>

              <AnimatePresence>
                {sent && (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 text-center text-[12.5px] leading-relaxed text-gold/85"
                  >
                    {t('booking.form.sent')}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>

          {/* ── channels + payment ── */}
          <div className="flex flex-col gap-5">
            {HAS_FORM && (
              <Reveal delay={0.1} className="rounded-[4px] bg-gradient-to-b from-[#1d1a15] to-[#131211] p-7 ring-1 ring-gold/30 sm:p-8">
                <h3 className="font-serif text-xl text-offwhite">{t('booking.formTitle')}</h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-offwhite/50">{t('booking.formLead')}</p>
                <Magnetic strength={0.16} className="mt-7 block">
                  <a
                    href={SITE.bookingFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2.5 rounded-full bg-gold py-3.5 text-[12px] font-medium tracking-wide-sm uppercase text-ink transition-all duration-400 hover:bg-gold-light"
                  >
                    {t('booking.formCta')}
                    <ExternalLink size={13} strokeWidth={1.8} />
                  </a>
                </Magnetic>
              </Reveal>
            )}

            <Reveal delay={0.12} className="rounded-[4px] bg-[#141312]/85 p-7 ring-1 ring-white/10 sm:p-8">
              <h3 className="font-serif text-xl text-offwhite">{t('booking.waTitle')}</h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-offwhite/50">{t('booking.waLead')}</p>
              <Magnetic strength={0.16} className="mt-7 block">
                <a
                  href={`https://wa.me/${SITE.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2.5 rounded-full border border-white/18 py-3.5 text-[12px] tracking-wide-sm uppercase text-offwhite/85 transition-all duration-400 hover:border-gold hover:bg-gold hover:text-ink"
                >
                  <MessageCircle size={14} strokeWidth={1.7} />
                  {t('booking.waCta')}
                </a>
              </Magnetic>
            </Reveal>

            {/* ── deposit channels ── */}
            <Reveal delay={0.2} className="rounded-[4px] bg-[#141312]/85 p-7 ring-1 ring-white/10 sm:p-8">
              <p className="flex items-center gap-2 font-mono text-[9.5px] tracking-micro uppercase text-gold/70">
                <CreditCard size={11} strokeWidth={1.7} />
                {t('booking.pay.title')}
              </p>
              <p className="mt-3 text-[13px] leading-relaxed text-offwhite/45">{t('booking.pay.lead')}</p>

              {/* mobile wallet */}
              <div className="mt-7 rounded-[3px] border border-white/8 p-4">
                <p className="flex items-center gap-2 font-mono text-[9.5px] tracking-micro uppercase text-offwhite/50">
                  <Wallet size={11} strokeWidth={1.7} />
                  {t('booking.pay.wallet')}
                </p>
                <p className="mt-1.5 text-[11.5px] text-offwhite/32">{t('booking.pay.walletNote')}</p>
                <div className="mt-2">
                  <PayRow
                    label={t('booking.pay.wallet')}
                    value={PAYMENT.wallet.number}
                    copied={copied === 'wallet'}
                    onCopy={() => copy('wallet', PAYMENT.wallet.number)}
                    copyLabel={t('booking.pay.copy')}
                    copiedLabel={t('booking.pay.copied')}
                  />
                </div>
              </div>

              {/* instapay */}
              <div className="mt-4 rounded-[3px] border border-white/8 p-4">
                <p className="flex items-center gap-2 font-mono text-[9.5px] tracking-micro uppercase text-offwhite/50">
                  <QrCode size={11} strokeWidth={1.7} />
                  {t('booking.pay.instapay')}
                </p>
                <div className="mt-2">
                  <PayRow
                    label={t('booking.pay.instapay')}
                    value={PAYMENT.instapay.handle}
                    copied={copied === 'instapay'}
                    onCopy={() => copy('instapay', PAYMENT.instapay.handle)}
                    copyLabel={t('booking.pay.copy')}
                    copiedLabel={t('booking.pay.copied')}
                  />
                </div>
                <a
                  href={PAYMENT.instapay.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-gold/40 py-2.5 font-mono text-[10px] tracking-micro uppercase text-gold transition-colors hover:bg-gold hover:text-ink"
                >
                  {t('booking.pay.instapayCta')}
                  <ExternalLink size={11} strokeWidth={1.8} />
                </a>
                {PAYMENT.instapay.qr && (
                  <figure className="mt-4">
                    <img
                      src={PAYMENT.instapay.qr}
                      alt={`${t('booking.pay.instapay')} — ${PAYMENT.instapay.handle}`}
                      loading="lazy"
                      className="mx-auto w-40 rounded-[3px] bg-white p-2"
                      onError={(e) => { e.currentTarget.closest('figure').hidden = true }}
                    />
                    <figcaption className="mt-2.5 text-center font-mono text-[9px] tracking-micro uppercase text-offwhite/30">
                      {t('booking.pay.scan')}
                    </figcaption>
                  </figure>
                )}
              </div>

              {/* bank transfer */}
              {bank.show && (
                <div className="mt-4 rounded-[3px] border border-white/8 p-4">
                  <p className="flex items-center gap-2 font-mono text-[9.5px] tracking-micro uppercase text-offwhite/50">
                    <Landmark size={11} strokeWidth={1.7} />
                    {t('booking.pay.bank')} · {bank.name}
                  </p>
                  <div className="mt-2">
                    <PayRow
                      label={t('booking.pay.holder')}
                      value={bank.holder}
                      copied={copied === 'holder'}
                      onCopy={() => copy('holder', bank.holder)}
                      copyLabel={t('booking.pay.copy')}
                      copiedLabel={t('booking.pay.copied')}
                    />
                    <PayRow
                      label={t('booking.pay.account')}
                      value={bank.account}
                      copied={copied === 'account'}
                      onCopy={() => copy('account', bank.account)}
                      copyLabel={t('booking.pay.copy')}
                      copiedLabel={t('booking.pay.copied')}
                    />
                    <PayRow
                      label={t('booking.pay.iban')}
                      value={bank.iban}
                      copied={copied === 'iban'}
                      onCopy={() => copy('iban', bank.iban)}
                      copyLabel={t('booking.pay.copy')}
                      copiedLabel={t('booking.pay.copied')}
                    />
                    <PayRow
                      label={t('booking.pay.swift')}
                      value={bank.swift}
                      copied={copied === 'swift'}
                      onCopy={() => copy('swift', bank.swift)}
                      copyLabel={t('booking.pay.copy')}
                      copiedLabel={t('booking.pay.copied')}
                    />
                  </div>
                </div>
              )}

              <p className="mt-5 text-[12px] leading-relaxed text-offwhite/38">{t('booking.pay.note')}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
