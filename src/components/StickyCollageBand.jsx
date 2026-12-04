import { memo, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { BELIEF_NOTES, COLLAGE_ITEMS } from '../data/site'
import { BrandIcon, TerminalIcon } from './Icons'

function MiniCollagePreview({ item }) {
  return (
    <div className={`collage-screen collage-screen--${item.accent}`}>
      <div className="collage-screen__top mono">
        <span>{item.kicker}</span>
        {item.brands && (
          <span className="collage-screen__brands" aria-hidden="true">
            {item.brands.map((b) => (
              <BrandIcon key={b} name={b} size={11} />
            ))}
          </span>
        )}
      </div>

      {item.shot ? (
        <div className="collage-screen__media">
          <img
            src={item.shot}
            alt=""
            width={item.shotWidth}
            height={item.shotHeight}
            loading="lazy"
            decoding="async"
            style={item.shotPos ? { objectPosition: item.shotPos } : undefined}
          />
        </div>
      ) : (
        <div className="collage-screen__term mono" aria-hidden="true">
          <div className="collage-screen__term-head">
            <TerminalIcon size={12} />
            <span>shell</span>
          </div>
          {item.terminalLines?.map((line) => (
            <code key={line}>{line}</code>
          ))}
        </div>
      )}

      <div className="collage-screen__title">{item.title}</div>
      <p className="collage-screen__detail">{item.detail}</p>
    </div>
  )
}

function CollageCard({ item, mobOrder, progress, reduced, onInspect }) {
  const y = useTransform(progress, [0, 1], reduced ? [0, 0] : [item.speed * -1.2, item.speed * 1.2])

  return (
    <motion.button
      type="button"
      className={`collage-card collage-card--${item.col}`}
      style={{ y, rotate: item.tilt, '--mob-order': mobOrder }}
      initial={reduced ? false : { opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={reduced ? undefined : { rotate: 0, scale: 1.02 }}
      whileTap={reduced ? undefined : { rotate: 0, scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      onClick={() => onInspect?.(item.previewKind)}
    >
      <span className="collage-card__tape" aria-hidden="true" />
      <MiniCollagePreview item={item} />
    </motion.button>
  )
}

export default memo(function StickyCollageBand({ onSelectArtifact }) {
  const trackRef = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  })

  const note1Y = useTransform(smoothProgress, [0.16, 0.46], reduced ? [0, 0] : [0, -110])
  const note1Rot = useTransform(smoothProgress, [0.16, 0.46], reduced ? [-2.5, -2.5] : [-2.5, -14])
  const note1Op = useTransform(smoothProgress, [0.22, 0.46], reduced ? [1, 1] : [1, 0])

  const note2Y = useTransform(smoothProgress, [0.48, 0.78], reduced ? [0, 0] : [0, -96])
  const note2Rot = useTransform(smoothProgress, [0.48, 0.78], reduced ? [2, 2] : [2, 12])
  const note2Op = useTransform(smoothProgress, [0.56, 0.78], reduced ? [1, 1] : [1, 0])

  const peekShotY = useTransform(smoothProgress, [0, 1], reduced ? [0, 0] : [-12, 16])
  const marginSlipY = useTransform(smoothProgress, [0, 1], reduced ? [0, 0] : [36, -36])
  const stampSealY = useTransform(smoothProgress, [0, 1], reduced ? [0, 0] : [-28, 32])

  const leftItems = COLLAGE_ITEMS.filter((i) => i.col === 'left')
  const rightItems = COLLAGE_ITEMS.filter((i) => i.col === 'right')

  const mapKindToArtifact = (kind) => {
    if (kind === 'connect' || kind === 'wave') return onSelectArtifact('exhale')
    if (kind === 'terminal') return onSelectArtifact('brinaos')
    if (kind === 'kernel') return onSelectArtifact('feather')
    return onSelectArtifact('brina-recovery')
  }

  return (
    <section ref={trackRef} className="collage-band" aria-label="Engineering Collage">
      <motion.div className="collage-peek-shot" style={{ y: peekShotY, rotate: -6 }} aria-hidden="true">
        <span className="mask-tape mask-tape--top" />
        <img
          src="/assets/exhale-phone-home.webp"
          alt=""
          width="320"
          height="715"
          loading="lazy"
          decoding="async"
        />
      </motion.div>

      <motion.div
        style={{ y: marginSlipY, rotate: -4 }}
        className="collage-ephemera collage-ephemera--left print-qc-slip mono"
        aria-hidden="true"
      >
        <span className="print-qc-slip__head">BRINAOS · LOG</span>
        <span className="print-qc-slip__row">EROFS: MOUNTED</span>
        <span className="print-qc-slip__row">SMALI: PATCHED</span>
        <span className="print-qc-slip__row">XBL: DDR5 SAFE</span>
      </motion.div>

      <motion.div
        style={{ y: stampSealY, rotate: -8 }}
        className="collage-ephemera collage-ephemera--right postal-seal mono"
        aria-hidden="true"
      >
        <span>OFFICIAL BAKASU</span>
        <strong>FEATHER</strong>
        <span>OP9 · OP9 PRO</span>
      </motion.div>

      <div className="sticky-notes-rail" aria-hidden="true">
        <div className="sticky-notes-stack">
          <div className="stack-note pinned-note--kraft">
            <svg className="paperclip" viewBox="0 0 28 48" fill="none">
              <path
                d="M9 14v21a7 7 0 0 0 14 0V11a5 5 0 0 0-10 0v22a3 3 0 0 0 6 0V16"
                stroke="#6d655e"
                strokeWidth="1.65"
                strokeLinecap="round"
              />
            </svg>
            <span className="pinned-note__text">{BELIEF_NOTES[2].text}</span>
          </div>

          <motion.div
            className="stack-note pinned-note--grid"
            style={{ y: note2Y, rotate: note2Rot, opacity: note2Op }}
          >
            <span className="pinned-note__text">{BELIEF_NOTES[1].text}</span>
          </motion.div>

          <motion.div
            className="stack-note pinned-note--lined"
            style={{ y: note1Y, rotate: note1Rot, opacity: note1Op }}
          >
            <span className="pinned-note__text">{BELIEF_NOTES[0].text}</span>
          </motion.div>
        </div>
      </div>

      <div className="collage-columns">
        <div className="collage-col collage-col--left">
          {leftItems.map((item, idx) => (
            <CollageCard
              key={item.id}
              item={item}
              mobOrder={idx * 2}
              progress={smoothProgress}
              reduced={reduced}
              onInspect={mapKindToArtifact}
            />
          ))}
        </div>

        <div className="collage-col collage-col--right">
          {rightItems.map((item, idx) => (
            <CollageCard
              key={item.id}
              item={item}
              mobOrder={idx * 2 + 1}
              progress={smoothProgress}
              reduced={reduced}
              onInspect={mapKindToArtifact}
            />
          ))}
        </div>
      </div>
    </section>
  )
})
