import { memo, useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { BELIEF_NOTES, HERO_CUTOUTS, PROFILE } from '../data/site'
import { ArrowUpRight, CheckIcon, CopyIcon } from './Icons'
import IstClock from './IstClock'

/* Isolated tiny word morph subscriber so hovering Header links triggers ZERO full-page re-renders */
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

  return (
    <span className="hero-title__morph-wrap">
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

function HeroCutout({ item, progress, reduced }) {
  const isLeft = item.side === 'left'
  const isTop = item.id === 'cutout-exhale' || item.id === 'cutout-bakasu'

  const rawX = useTransform(progress, [0, 1], reduced ? [0, 0] : isLeft ? [0, 92] : [0, -92])
  const rawY = useTransform(progress, [0, 1], reduced ? [0, 0] : isTop ? [0, 118] : [0, -58])
  const rawRot = useTransform(
    progress,
    [0, 1],
    reduced ? [item.tilt, item.tilt] : [item.tilt, isLeft ? item.tilt + 9 : item.tilt - 9],
  )

  const x = useSpring(rawX, { stiffness: 220, damping: 28, mass: 0.4 })
  const y = useSpring(rawY, { stiffness: 220, damping: 28, mass: 0.4 })
  const rotate = useSpring(rawRot, { stiffness: 220, damping: 28, mass: 0.4 })

  return (
    <motion.div
      data-cutout-id={item.id}
      className={`hero-cutout hero-cutout--${item.side} hero-cutout--${item.id}`}
      style={{ x, y, rotate }}
      whileHover={reduced ? undefined : { scale: 1.06, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      aria-hidden="true"
    >
      <span className="hero-cutout__tape" />
      <span className="hero-cutout__label mono">{item.label}</span>
      <span className="hero-cutout__sub mono">{item.sub}</span>
    </motion.div>
  )
}

export default memo(function NotebookHero({ copied, onCopyEmail }) {
  const heroRef = useRef(null)
  const [isWide, setIsWide] = useState(true)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1081px)')
    const sync = () => setIsWide(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return (
    <section ref={heroRef} id="about" className="notebook-wrap" aria-labelledby="hero-headline">
      {/* Scroll-scrubbed cutout hardware/audio stickers (GPU-only translate3d + rotate, no giant container scale) */}
      {isWide &&
        HERO_CUTOUTS.map((item) => (
          <HeroCutout key={item.id} item={item} progress={scrollYProgress} reduced={reduced} />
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
                  <span>GitHub</span>
                  <ArrowUpRight size={13} />
                </a>

                <a
                  className="stamp-btn"
                  href="https://github.com/ozyern/exhale/releases/tag/v1.0.601"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <span>Exhale v1.0.601</span>
                  <ArrowUpRight size={13} />
                </a>

                <button type="button" className="stamp-btn mono" onClick={onCopyEmail}>
                  {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                  <span>{copied ? `Copied ${PROFILE.email}` : PROFILE.email}</span>
                </button>
              </div>
            </div>

            <div className="hero-spread__art" aria-hidden="true">
              <svg
                className="hero-sketch"
                viewBox="0 0 380 320"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M28 295c8-26 32-44 54-46-6 22-24 41-54 46ZM44 274c-4-20-20-34-36-38 2 18 14 34 36 38Z"
                  stroke="#e35342"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M352 295c-8-26-30-42-50-44 6 20 22 39 50 44ZM336 270c5-18 18-30 32-34-3 18-13 31-32 34Z"
                  stroke="#e35342"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M118 46c0-7 6-12 12-12s11 5 11 12H118Zm26 0c0-7 6-12 12-12s11 5 11 12h-23ZM272 46c0-8 6-14 13-14s12 6 12 14h-25Z"
                  stroke="#e35342"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <circle cx="133" cy="40" r="1.3" fill="#e35342" />
                <circle cx="159" cy="40" r="1.3" fill="#e35342" />
                <circle cx="288" cy="39" r="1.3" fill="#e35342" />
                <rect x="76" y="46" width="228" height="242" rx="8" fill="#f5ece3" stroke="#e35342" strokeWidth="2.4" />
                <line x1="76" y1="74" x2="304" y2="74" stroke="#e35342" strokeWidth="2" />
                <rect x="88" y="54" width="12" height="12" rx="2" stroke="#e35342" strokeWidth="1.8" />
                <rect x="278" y="54" width="14" height="12" rx="2" stroke="#e35342" strokeWidth="1.8" />
                <text
                  x="190"
                  y="64"
                  textAnchor="middle"
                  fill="#e35342"
                  fontSize="11"
                  fontFamily="JetBrains Mono Variable, monospace"
                  letterSpacing="2"
                >
                  FEATHER · EXHALE
                </text>
                <rect x="110" y="108" width="96" height="160" rx="14" fill="#f5ece3" stroke="#e35342" strokeWidth="2.3" />
                <rect x="122" y="122" width="72" height="114" rx="6" stroke="#e35342" strokeWidth="1.8" />
                <circle cx="158" cy="115" r="2.2" fill="#e35342" />
                <path
                  d="M132 178v-14M141 184v-26M150 180v-18M159 190v-38M168 182v-22M177 176v-10M184 180v-18"
                  stroke="#e35342"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <text
                  x="158"
                  y="218"
                  textAnchor="middle"
                  fill="#e35342"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono Variable, monospace"
                >
                  FLAC 24-BIT
                </text>
                <rect x="220" y="124" width="68" height="52" rx="7" fill="#f5ece3" stroke="#e35342" strokeWidth="2" />
                <path d="M230 140h34M230 151h46M230 162h28" stroke="#e35342" strokeWidth="2" strokeLinecap="round" />
                <path
                  d="M278 192c-22 2-38 18-44 40 20 2 38-12 44-40Zm-44 40-10 14M240 226l26-26"
                  stroke="#e35342"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M52 290c6-16 20-26 36-22 4-14 22-22 36-12 10-8 26-2 30 10M218 290c6-14 22-22 36-14 8-10 24-8 32 4 10-6 24 0 28 10"
                  stroke="#e35342"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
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
            {BELIEF_NOTES.map((note) => (
              <li key={note.id} className={`pinned-note pinned-note--${note.variant}`}>
                {note.variant === 'kraft' && (
                  <svg className="paperclip" viewBox="0 0 28 48" fill="none" aria-hidden="true">
                    <path
                      d="M9 14v21a7 7 0 0 0 14 0V11a5 5 0 0 0-10 0v22a3 3 0 0 0 6 0V16"
                      stroke="#6d655e"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
                <span className="pinned-note__text">{note.text}</span>
              </li>
            ))}
          </ul>

          <svg className="page-flora page-flora--left" viewBox="0 0 120 70" fill="none" aria-hidden="true">
            <path
              d="M8 64c12-16 24-28 42-34-4 14-14 26-42 34Zm28-8c10-12 24-20 40-18-8 10-20 18-40 18Z"
              stroke="#e35342"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <svg className="page-flora page-flora--right" viewBox="0 0 120 70" fill="none" aria-hidden="true">
            <path
              d="M112 64c-12-18-26-34-44-42 4 16 16 32 44 42Zm-26-8c-8-14-20-24-36-22 6 12 18 22 36 22Z"
              stroke="#e35342"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  )
})
