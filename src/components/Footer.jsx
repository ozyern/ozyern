import { memo, useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { INTEREST_OPTIONS, PROFILE, SOCIALS } from '../data/site'
import { ArrowUpRight, BrandIcon, CheckIcon, CopyIcon, DiscIcon } from './Icons'

/* Minimal Muji-style single-stroke architectural schematic (fill="none", uniform strokeWidth=1.65) */
function ProgressiveSketch({ level, reduced }) {
  const svgRef = useRef(null)
  const inView = useInView(svgRef, { once: true, amount: 0.15 })
  const active = reduced || inView
  const show1 = active && level >= 1
  const show2 = active && level >= 2
  const show3 = active && level >= 3
  const ease = [0.22, 1, 0.36, 1]

  return (
    <svg ref={svgRef} className="sketch-fill-svg" viewBox="0 0 240 190" fill="none" aria-hidden="true">
      {/* Layer 1: Architectural open notebook / drafting plane */}
      <motion.path
        d="M36 44h168v104H36z"
        stroke="#e35342"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.16 }}
        animate={{ pathLength: show1 ? 1 : 0, opacity: show1 ? 1 : 0.16 }}
        transition={{ duration: reduced ? 0 : 0.48, ease }}
      />
      <motion.path
        d="M120 44v104"
        stroke="#e35342"
        strokeWidth="1.65"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: show1 ? 1 : 0, opacity: show1 ? 0.65 : 0 }}
        transition={{ duration: reduced ? 0 : 0.38, delay: reduced ? 0 : 0.08, ease }}
      />

      {/* Layer 2: Precision acoustic waveform + calibrated device chassis line */}
      <motion.path
        d="M54 96h12l7-24 9 48 9-36 7 24 6-12h10"
        stroke="#b63526"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={{ pathLength: show2 ? 1 : 0, opacity: show2 ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.44, ease }}
      />
      <motion.path
        d="M140 64h44v64h-44z"
        stroke="#e35342"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={{ pathLength: show2 ? 1 : 0, opacity: show2 ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.38, ease }}
      />

      {/* Layer 3: Calibration radial dial arc + corner drafting registration marks */}
      <motion.path
        d="M162 82a14 14 0 1 1-9.9 4.1"
        stroke="#b63526"
        strokeWidth="1.65"
        strokeLinecap="round"
        initial={false}
        animate={{ pathLength: show3 ? 1 : 0, opacity: show3 ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.42, ease }}
      />
      <motion.path
        d="M24 32h8M24 32v8M216 32h-8M216 32v8M24 160h8M24 160v-8M216 160h-8M216 160v-8"
        stroke="#e35342"
        strokeWidth="1.65"
        strokeLinecap="round"
        initial={false}
        animate={{ pathLength: show3 ? 1 : 0, opacity: show3 ? 1 : 0 }}
        transition={{ duration: reduced ? 0 : 0.34, ease }}
      />
    </svg>
  )
}

export default memo(function Footer({ copied, onCopyEmail }) {
  const footerRef = useRef(null)
  const lyricRef = useRef(null)
  const [lyricInView, setLyricInView] = useState(false)
  const [checked, setChecked] = useState(() =>
    Object.fromEntries(INTEREST_OPTIONS.map((opt) => [opt.id, opt.defaultChecked])),
  )
  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  })
  const smoothFooter = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  })
  const leftSlipY = useTransform(smoothFooter, [0, 1], reduced ? [0, 0] : [18, -6])
  const rightSealY = useTransform(smoothFooter, [0, 1], reduced ? [0, 0] : [-14, 6])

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
    <footer ref={footerRef} id="contact" className="site-footer" aria-labelledby="contact-title">
      <motion.div
        style={{ y: leftSlipY, rotate: -3 }}
        className="footer-ephemera footer-ephemera--left print-qc-slip mono"
        aria-hidden="true"
      >
        <span className="print-qc-slip__head">TIMEZONE · IST</span>
        <span className="print-qc-slip__row">UTC +05:30 INDIA</span>
        <span className="print-qc-slip__row">STACK: KMP / C / RUST</span>
      </motion.div>

      <motion.div
        style={{ y: rightSealY, rotate: 7 }}
        className="footer-ephemera footer-ephemera--right postal-seal mono"
        aria-hidden="true"
      >
        <span>DISPATCHED</span>
        <strong>OZYERN</strong>
        <span>2025 — 2026</span>
      </motion.div>

      <motion.div
        className="index-card"
        initial={reduced ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        animate={reduced ? undefined : { rotate: checkedCount === 3 ? -1.2 : 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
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
                  {s.brand && <BrandIcon name={s.brand} size={12} />}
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
        <div
          ref={lyricRef}
          className={`lyric-marquee${lyricInView ? '' : ' lyric-marquee--paused'}`}
          aria-label="Now playing ticker"
        >
          <div className="lyric-marquee__track">
            {[0, 1].map((dup) => (
              <span key={dup} className="lyric-marquee__item" aria-hidden={dup === 1}>
                <DiscIcon size={14} className="lyric-note" />
                <span>
                  Now he&apos;s thinkin&apos; &apos;bout me every night, oh — Feather · Espresso ·
                  Exhale v1.0.601 · Official BakaSU Kernel
                </span>
                <DiscIcon size={14} className="lyric-note" />
              </span>
            ))}
          </div>
        </div>

        <div className="footer-colophon">
          <span className="footer-signature">ozyern</span>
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
