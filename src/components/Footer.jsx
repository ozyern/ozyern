import { memo, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { INTEREST_OPTIONS, PROFILE, SOCIALS } from '../data/site'
import { ArrowUpRight, CheckIcon, CopyIcon } from './Icons'

function ProgressiveSketch({ level, reduced }) {
  const show1 = level >= 1
  const show2 = level >= 2
  const show3 = level >= 3

  return (
    <svg className="sketch-fill-svg" viewBox="0 0 240 200" fill="none" aria-hidden="true">
      <motion.rect
        x="26"
        y="34"
        width="188"
        height="136"
        rx="14"
        stroke="#e35342"
        strokeWidth="2.4"
        initial={false}
        animate={{ pathLength: show1 ? 1 : 0, opacity: show1 ? 1 : 0.14 }}
        transition={{ duration: reduced ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.rect
        x="48"
        y="52"
        width="56"
        height="98"
        rx="9"
        stroke="#e35342"
        strokeWidth="2.2"
        initial={false}
        animate={{ pathLength: show1 ? 1 : 0, opacity: show1 ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M126 106v-12a24 24 0 0 1 48 0v12"
        stroke="#e35342"
        strokeWidth="2.3"
        strokeLinecap="round"
        initial={false}
        animate={{ pathLength: show2 ? 1 : 0, opacity: show2 ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.rect
        x="118"
        y="104"
        width="14"
        height="24"
        rx="6"
        fill="#e35342"
        initial={false}
        animate={{ scale: show2 ? 1 : 0, opacity: show2 ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.22 }}
      />
      <motion.rect
        x="168"
        y="104"
        width="14"
        height="24"
        rx="6"
        fill="#e35342"
        initial={false}
        animate={{ scale: show2 ? 1 : 0, opacity: show2 ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.22 }}
      />
      <motion.path
        d="M62 112v-14M70 118v-26M78 115v-20M86 121v-32M94 113v-16"
        stroke="#b63526"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={false}
        animate={{ pathLength: show2 ? 1 : 0, opacity: show2 ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.36 }}
      />
      <motion.path
        d="M16 170c12-26 26-44 46-50-4 20-16 40-46 50Z"
        fill="#e35342"
        fillOpacity="0.22"
        stroke="#e35342"
        strokeWidth="2"
        initial={false}
        animate={{ pathLength: show3 ? 1 : 0, opacity: show3 ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.4 }}
      />
      <motion.path
        d="M224 170c-12-24-24-42-44-48 4 18 16 38 44 48Z"
        fill="#e35342"
        fillOpacity="0.22"
        stroke="#e35342"
        strokeWidth="2"
        initial={false}
        animate={{ pathLength: show3 ? 1 : 0, opacity: show3 ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.4 }}
      />
      <motion.circle
        cx="150"
        cy="60"
        r="9"
        stroke="#e35342"
        strokeWidth="2"
        initial={false}
        animate={{ scale: show3 ? 1 : 0, opacity: show3 ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.25 }}
      />
    </svg>
  )
}

export default memo(function Footer({ copied, onCopyEmail }) {
  const lyricRef = useRef(null)
  const [lyricInView, setLyricInView] = useState(false)
  const [checked, setChecked] = useState(() =>
    Object.fromEntries(INTEREST_OPTIONS.map((opt) => [opt.id, opt.defaultChecked])),
  )
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = lyricRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setLyricInView(entry.isIntersecting)
      },
      { rootMargin: '120px 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const toggleItem = (id) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const checkedCount = Object.values(checked).filter(Boolean).length

  return (
    <footer id="contact" className="site-footer" aria-labelledby="contact-title">
      <motion.div
        className="index-card"
        animate={reduced ? undefined : { rotate: checkedCount === 3 ? -1.4 : 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      >
        <div className="index-card__left">
          <h2 id="contact-title" className="index-card__title">
            What I&apos;m down to build
          </h2>

          <ul className="checklist">
            {INTEREST_OPTIONS.map((item) => {
              const active = Boolean(checked[item.id])
              return (
                <li key={item.id} className="checklist__row">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={active}
                    className={`checklist__btn${active ? ' checklist__btn--checked' : ''}`}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span className="checklist__box" aria-hidden="true">
                      {active && <CheckIcon size={12} />}
                    </span>
                    <span className="checklist__label">{item.label}</span>
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="index-card__actions">
            <button type="button" className="stamp-btn stamp-btn--hand" onClick={onCopyEmail}>
              {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
              <span>{copied ? `Copied ${PROFILE.email}` : `let's chat — ${PROFILE.email}`}</span>
            </button>
          </div>

          <ul className="footer-socials mono">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="footer-social-link"
                >
                  <span>{s.label}</span>
                  <ArrowUpRight size={11} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="index-card__right">
          <a href={`mailto:${PROFILE.email}`} className="hardware-frame">
            <ProgressiveSketch level={checkedCount} reduced={reduced} />
            <span className="hardware-frame__caption">
              {checkedCount === 0
                ? 'Tick checkboxes to sketch'
                : `${checkedCount}/3 layers drawn — say hi at `}
              {checkedCount > 0 && <strong>{PROFILE.email}</strong>}
            </span>
          </a>
        </div>
      </motion.div>

      <AnimatePresence>
        {checkedCount === 3 && (
          <motion.div
            className="aligned-callout"
            initial={reduced ? false : { opacity: 0, y: 12, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -1.5 }}
            exit={reduced ? undefined : { opacity: 0, y: 8 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <span className="aligned-callout__kicker mono">MATCH CONFIRMED</span>
            <p className="aligned-callout__text">&ldquo;We have much to build — shoot an email.&rdquo;</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="footer-signoff">
        <svg className="footer-crt" width="94" height="78" viewBox="0 0 94 78" fill="none" aria-hidden="true">
          <rect x="16" y="8" width="62" height="42" rx="6" stroke="#f2e3cf" strokeWidth="2.2" />
          <rect x="24" y="16" width="46" height="26" rx="3" stroke="#f2e3cf" strokeWidth="1.8" />
          <circle cx="40" cy="27" r="2" fill="#f2e3cf" />
          <circle cx="54" cy="27" r="2" fill="#f2e3cf" />
          <path d="M41 34c3 3.5 9 3.5 12 0" stroke="#f2e3cf" strokeWidth="2" strokeLinecap="round" />
          <path d="M10 62h74l-5-12H15l-5 12Zm24-6h26" stroke="#f2e3cf" strokeWidth="2" strokeLinejoin="round" />
        </svg>

        <div
          ref={lyricRef}
          className={`lyric-marquee${lyricInView ? '' : ' lyric-marquee--paused'}`}
          aria-label="Now playing ticker"
        >
          <div className="lyric-marquee__track">
            {[0, 1].map((dup) => (
              <span key={dup} className="lyric-marquee__item" aria-hidden={dup === 1}>
                <span className="lyric-note">♪</span>
                <span>
                  Now he&apos;s thinkin&apos; &apos;bout me every night, oh — Feather · Espresso ·
                  Exhale v1.0.601 · Official BakaSU Kernel
                </span>
                <span className="lyric-note">♪</span>
              </span>
            ))}
          </div>
        </div>

        <div className="footer-colophon">
          <span className="footer-signature">ozyern :)</span>
          <p className="footer-meta mono">
            © 2026 {PROFILE.name} ({PROFILE.handle}) · about.ozyern.me ·{' '}
            <a href="#top" className="footer-top-link">
              Top ↑
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
})
