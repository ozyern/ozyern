import { memo, useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { BELIEF_NOTES, HERO_EPHEMERA, PROFILE } from '../data/site'
import { ArrowUpRight, BrandIcon, CheckIcon, CopyIcon } from './Icons'
import IstClock from './IstClock'

const HERO_WORDS = ['software', 'effortless', 'tactile', 'resilient']
const NOTE_TILTS = {
  lined: -2.2,
  grid: 1.9,
  kraft: -1.2,
}

function HeroMorphWord() {
  const [word, setWord] = useState('software')
  const reduced = useReducedMotion()

  useEffect(() => {
    const onWord = (e) => {
      if (e.detail) setWord(e.detail)
    }
    window.addEventListener('ozyern-hero-word', onWord)
    return () => window.removeEventListener('ozyern-hero-word', onWord)
  }, [])

  const cycleWord = () => {
    setWord((prev) => {
      const idx = HERO_WORDS.indexOf(prev)
      return HERO_WORDS[(idx + 1) % HERO_WORDS.length]
    })
  }

  return (
    <span className="hero-title__morph-wrap" onClick={cycleWord}>
      <AnimatePresence mode="wait">
        <motion.em
          key={word}
          className="hero-title__hand"
          initial={reduced ? false : { opacity: 0, y: 8, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -8, rotate: 2 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          {word}
        </motion.em>
      </AnimatePresence>
    </span>
  )
}

function HeroEphemeraPiece({ item, progress, reduced, compact = false }) {
  const isLeft = item.side === 'left'
  const isTop = item.side === 'right-top'

  const xRange = compact
    ? isLeft
      ? [-14, 4, 4]
      : isTop
        ? [14, -4, -4]
        : [-10, 4, 4]
    : isLeft
      ? [-8, 16, 16]
      : [8, -16, -16]

  const yRange = compact
    ? isTop
      ? [-10, 6, 6]
      : [12, -8, -8]
    : isTop
      ? [-12, 22, 22]
      : [16, -28, -28]

  const rotRange = compact
    ? [item.tilt, item.tilt * 0.45, item.tilt * 0.45]
    : [item.tilt, item.tilt * -0.35, item.tilt * -0.35]

  const rawX = useTransform(progress, [0, 0.72, 1], reduced ? [0, 0, 0] : xRange)
  const rawY = useTransform(progress, [0, 0.72, 1], reduced ? [0, 0, 0] : yRange)
  const rawRot = useTransform(
    progress,
    [0, 0.72, 1],
    reduced ? [item.tilt, item.tilt, item.tilt] : rotRange,
  )

  return (
    <motion.div
      data-cutout-id={item.id}
      className={`hero-ephemera hero-ephemera--${item.id}${compact ? ' hero-ephemera--compact' : ''}`}
      style={{ x: rawX, y: rawY, rotate: rawRot }}
      whileHover={reduced ? undefined : { scale: 1.04, rotate: 0 }}
      whileTap={reduced ? undefined : { scale: 1.04, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      aria-hidden="true"
    >
      <span className="mask-tape mask-tape--top" />

      {item.kind === 'vinyl-sleeve' && (
        <div className="print-sleeve-chip">
          <img
            src={item.src}
            alt=""
            width={item.width}
            height={item.height}
            decoding="async"
            className="print-sleeve-chip__disc"
          />
          <div className="print-sleeve-chip__label mono">
            <strong>{item.code}</strong>
            <span>{item.meta}</span>
          </div>
        </div>
      )}

      {item.kind === 'polaroid' && (
        <div className="print-polaroid">
          <div className="print-polaroid__photo">
            <img
              src={item.src}
              alt=""
              width={item.width}
              height={item.height}
              decoding="async"
            />
          </div>
          <div className="print-polaroid__meta mono">
            <strong>{item.code}</strong>
            <span>{item.meta}</span>
          </div>
        </div>
      )}

      {item.kind === 'qc-slip' && (
        <div className="print-qc-slip mono">
          <span className="print-qc-slip__head">{item.code}</span>
          {item.rows.map((row) => (
            <span key={row} className="print-qc-slip__row">
              {row}
            </span>
          ))}
          <span className="rubber-seal">APPROVED · @OZYERN</span>
        </div>
      )}
    </motion.div>
  )
}

function HeroEthosCard({ note, index, progress, reduced }) {
  const start = 0.08 + index * 0.12
  const end = Math.min(0.72, start + 0.34)
  const y = useTransform(progress, [0, start, end, 1], reduced ? [0, 0, 0, 0] : [18, 18, 0, 0])
  const opacity = useTransform(progress, [0, start, end, 1], reduced ? [1, 1, 1, 1] : [0.78, 0.78, 1, 1])
  const baseTilt = NOTE_TILTS[note.variant] ?? 0

  return (
    <motion.li
      className={`pinned-note pinned-note--${note.variant}`}
      style={{ y, opacity, rotate: baseTilt }}
      whileTap={reduced ? undefined : { scale: 0.985, rotate: 0 }}
    >
      {note.variant === 'kraft' && (
        <svg className="paperclip" viewBox="0 0 28 48" fill="none" aria-hidden="true">
          <path
            d="M9 14v21a7 7 0 0 0 14 0V11a5 5 0 0 0-10 0v22a3 3 0 0 0 6 0V16"
            stroke="#6d655e"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
      )}
      <span className="pinned-note__text">{note.text}</span>
    </motion.li>
  )
}

export default memo(function NotebookHero({ copied, onCopyEmail }) {
  const heroRef = useRef(null)
  const [isWide, setIsWide] = useState(true)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  })

  const showcaseY = useTransform(smoothProgress, [0, 0.72, 1], reduced ? [0, 0, 0] : [10, -8, -8])
  const watchFloatY = useTransform(smoothProgress, [0, 0.72, 1], reduced ? [0, 0, 0] : [18, -14, -14])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1120px)')
    const sync = () => setIsWide(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return (
    <section ref={heroRef} id="about" className="notebook-wrap notebook-runway" aria-labelledby="hero-headline">
      <div className="hero-sticky-stage">
        {isWide &&
          HERO_EPHEMERA.map((item) => (
            <HeroEphemeraPiece key={item.id} item={item} progress={smoothProgress} reduced={reduced} />
          ))}

        <div className="notebook">
          <span className="notebook__ribbon notebook__ribbon--left" aria-hidden="true" />
          <span className="notebook__ribbon notebook__ribbon--right" aria-hidden="true" />

          {/* Upper Open Graph-Paper Spread */}
          <div className="notebook__page notebook__page--top">
            <div className="hero-spread">
              <div className="hero-spread__copy">
                <div className="signature-lockup">
                  <span className="signature-wordmark">ozyern</span>
                  <span className="signature-badge mono">Aditya Jha</span>
                </div>

                <p className="hero-role">{PROFILE.role}</p>

                <h1 id="hero-headline" className="hero-title">
                  <span className="hero-title__block">ROMs, kernels, and</span>{' '}
                  <span className="hero-title__line">
                    audio <HeroMorphWord />
                  </span>
                </h1>

                <p className="hero-meta">
                  <span>{PROFILE.location}</span>
                  <span aria-hidden="true">·</span>
                  <IstClock />
                </p>

                <p className="hero-lead">{PROFILE.intro}</p>

                <div className="hero-stamps">
                  <a
                    className="stamp-btn stamp-btn--filled"
                    href="https://github.com/ozyern"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <BrandIcon name="github" size={13} />
                    <span>GitHub</span>
                    <ArrowUpRight size={13} />
                  </a>

                  <a
                    className="stamp-btn"
                    href="https://github.com/ozyern/exhale/releases/tag/v1.0.601"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <BrandIcon name="android" size={13} />
                    <span>Exhale v1.0.601</span>
                    <ArrowUpRight size={13} />
                  </a>

                  <button type="button" className="stamp-btn mono" onClick={onCopyEmail}>
                    {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                    <span>{copied ? `Copied ${PROFILE.email}` : PROFILE.email}</span>
                  </button>
                </div>
              </div>

              {/* Real Exhale v1.0.601 Phone & Wear OS Visual Showcase + Adapted Mobile Ephemera */}
              <motion.div className="hero-spread__art" style={{ y: showcaseY }} aria-hidden="true">
                {!isWide && (
                  <div className="hero-mobile-ephemera">
                    {HERO_EPHEMERA.map((item) => (
                      <HeroEphemeraPiece
                        key={item.id}
                        item={item}
                        progress={smoothProgress}
                        reduced={reduced}
                        compact
                      />
                    ))}
                  </div>
                )}

                <div className="hero-device-stage">
                  <span className="hero-device-stage__tag mono">EXHALE v1.0.601 · LIVE UI</span>
                  <img
                    src="/assets/exhale-device.webp"
                    alt=""
                    width="196"
                    height="367"
                    decoding="async"
                    className="hero-device-stage__phone"
                  />
                  <motion.div className="hero-device-stage__watch-wrap" style={{ y: watchFloatY }}>
                    <img
                      src="/assets/exhale-watch.webp"
                      alt=""
                      width="92"
                      height="92"
                      decoding="async"
                      className="hero-device-stage__watch"
                    />
                    <span className="hero-device-stage__cap mono">WEAR OS</span>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="notebook__crease" aria-hidden="true" />

          {/* Lower Open Cream Page — 3 Core Engineering Ethos Scraps */}
          <div className="notebook__page notebook__page--bottom">
            <div className="beliefs-head">
              <h2 className="beliefs-head__title">3 principles I build around</h2>
              <p className="beliefs-head__aside">{PROFILE.aside}</p>
            </div>

            <ul className="pinned-notes">
              {BELIEF_NOTES.map((note, idx) => (
                <HeroEthosCard
                  key={note.id}
                  note={note}
                  index={idx}
                  progress={smoothProgress}
                  reduced={reduced}
                />
              ))}
            </ul>

            <span className="page-reg page-reg--left mono" aria-hidden="true">+ 01 / ARCH</span>
            <span className="page-reg page-reg--right mono" aria-hidden="true">SM8350 / IST +</span>
          </div>
        </div>
      </div>
    </section>
  )
})
