import { memo, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { BELIEF_NOTES, COLLAGE_ITEMS } from '../data/site'

function MiniCollagePreview({ item }) {
  return (
    <div className={`collage-screen collage-screen--${item.accent}`}>
      <div className="collage-screen__top mono">
        <span>{item.kicker}</span>
        <span className="collage-screen__dot" aria-hidden="true" />
      </div>
      <div className="collage-screen__title">{item.title}</div>
      <p className="collage-screen__detail">{item.detail}</p>
    </div>
  )
}

function CollageCard({ item, progress, reduced, onInspect }) {
  const y = useTransform(progress, [0, 1], reduced ? [0, 0] : [item.speed * -1, item.speed])

  return (
    <motion.button
      type="button"
      className={`collage-card collage-card--${item.col}`}
      style={{ y, '--tilt': `${item.tilt}deg` }}
      whileHover={reduced ? undefined : { rotate: 0, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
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

  const note1Y = useTransform(scrollYProgress, [0.22, 0.44], reduced ? [0, 0] : [0, -100])
  const note1Rot = useTransform(scrollYProgress, [0.22, 0.44], reduced ? [-2.5, -2.5] : [-2.5, -14])
  const note1Op = useTransform(scrollYProgress, [0.28, 0.44], reduced ? [1, 1] : [1, 0])

  const note2Y = useTransform(scrollYProgress, [0.46, 0.72], reduced ? [0, 0] : [0, -86])
  const note2Rot = useTransform(scrollYProgress, [0.46, 0.72], reduced ? [2, 2] : [2, 12])
  const note2Op = useTransform(scrollYProgress, [0.54, 0.72], reduced ? [1, 1] : [1, 0])

  const leftItems = COLLAGE_ITEMS.filter((i) => i.col === 'left')
  const rightItems = COLLAGE_ITEMS.filter((i) => i.col === 'right')

  const mapKindToArtifact = (kind) => {
    if (kind === 'connect' || kind === 'wave') return onSelectArtifact('exhale')
    if (kind === 'terminal' || kind === 'badge') return onSelectArtifact('brinaos')
    if (kind === 'kernel') return onSelectArtifact('feather')
    return onSelectArtifact('brina-recovery')
  }

  return (
    <section ref={trackRef} className="collage-band" aria-label="Engineering Collage">
      <div className="sticky-notes-rail" aria-hidden="true">
        <div className="sticky-notes-stack">
          <div className="stack-note pinned-note--kraft">
            <svg className="paperclip" viewBox="0 0 28 48" fill="none">
              <path
                d="M9 14v21a7 7 0 0 0 14 0V11a5 5 0 0 0-10 0v22a3 3 0 0 0 6 0V16"
                stroke="#6d655e"
                strokeWidth="2.4"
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
          {leftItems.map((item) => (
            <CollageCard
              key={item.id}
              item={item}
              progress={scrollYProgress}
              reduced={reduced}
              onInspect={mapKindToArtifact}
            />
          ))}
        </div>

        <div className="collage-col collage-col--right">
          {rightItems.map((item) => (
            <CollageCard
              key={item.id}
              item={item}
              progress={scrollYProgress}
              reduced={reduced}
              onInspect={mapKindToArtifact}
            />
          ))}
        </div>
      </div>
    </section>
  )
})
