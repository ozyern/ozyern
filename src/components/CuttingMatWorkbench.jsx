import { memo, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { CUTTING_MAT_ITEMS } from '../data/site'
import { CpuIcon, ResetIcon } from './Icons'

const RULER_NUMS = Array.from({ length: 18 }, (_, i) => String(i + 1))

function MatCardContent({ card }) {
  if (card.kind === 'polaroid') {
    return (
      <div className="mat-polaroid">
        <div className="mat-polaroid__img-wrap">
          <img
            src={card.image}
            alt=""
            width={card.imgW}
            height={card.imgH}
            loading="lazy"
            decoding="async"
            style={card.imgPos ? { objectPosition: card.imgPos } : undefined}
          />
        </div>
        <div className="mat-polaroid__foot">
          <span className="mat-card__badge mono">{card.badge}</span>
          <strong className="mat-card__title">{card.title}</strong>
          <span className="mat-card__sub mono">{card.subtitle}</span>
        </div>
      </div>
    )
  }

  if (card.kind === 'receipt') {
    return (
      <div className="mat-receipt mono">
        <div className="mat-receipt__top">
          <span className="mat-card__badge">{card.badge}</span>
          <CpuIcon size={13} />
        </div>
        <strong className="mat-receipt__title">{card.title}</strong>
        <span className="mat-receipt__sub">{card.subtitle}</span>
        <div className="mat-receipt__rows">
          {card.rows.map((r) => (
            <span key={r}>{r}</span>
          ))}
        </div>
      </div>
    )
  }

  if (card.kind === 'vinyl-stamp') {
    return (
      <div className="mat-vinyl-card">
        <img
          src={card.image}
          alt=""
          width={card.imgW}
          height={card.imgH}
          loading="lazy"
          decoding="async"
          className="mat-vinyl-card__disc"
        />
        <div className="mat-vinyl-card__meta">
          <span className="mat-card__badge mono">{card.badge}</span>
          <strong className="mat-card__title">{card.title}</strong>
          <span className="mat-card__sub mono">{card.subtitle}</span>
        </div>
      </div>
    )
  }

  return (
    <div className="mat-card__frame">
      <span className="mat-card__badge mono">{card.badge}</span>
      <strong className="mat-card__title">{card.title}</strong>
      <span className="mat-card__sub mono">{card.subtitle}</span>
      <p className="mat-card__body">{card.body}</p>
    </div>
  )
}

export default memo(function CuttingMatWorkbench({ onOpenAbout }) {
  const matRef = useRef(null)
  const maskArenaRef = useRef(null)
  const [resetCount, setResetCount] = useState(0)
  const [isDesktop, setIsDesktop] = useState(true)
  const [topZ, setTopZ] = useState(12)
  const [zMap, setZMap] = useState({})
  const [activeCardId, setActiveCardId] = useState(null)
  const [maskPeeled, setMaskPeeled] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 960px)')
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const bringToFront = (id) => {
    setTopZ((prev) => {
      const next = prev + 1
      setZMap((m) => ({ ...m, [id]: next }))
      return next
    })
  }

  const handleReset = () => {
    setResetCount((c) => c + 1)
    setZMap({})
    setTopZ(12)
    setActiveCardId(null)
    setMaskPeeled(false)
  }

  return (
    <section id="workbench" className="mat-section" aria-labelledby="workbench-title">
      {/* Subtle Swiss registration ruler tab on top border of the cutting mat */}
      <div className="mat-registration mono" aria-hidden="true">
        <span>+ GRID 46MM</span>
        <span>18 × 12 IN BENCH</span>
        <span>IST +5:30 +</span>
      </div>

      <div className="mat-stage">
        <div className="mat-backing" aria-hidden="true" />

        <div className="cutting-mat">
          <div className="cutting-mat__ruler mono" aria-hidden="true">
            {RULER_NUMS.map((num) => (
              <span key={num}>{num}</span>
            ))}
          </div>

          <div className="cutting-mat__inner">
            <div className="mat-head">
              <div>
                <span className="mat-head__kicker">Interactive Desk · Drag &amp; Restack</span>
                <h2 id="workbench-title" className="mat-head__title">
                  Cutting Board Workbench
                </h2>
              </div>

              <button type="button" className="mat-reset-btn mono" onClick={handleReset}>
                <ResetIcon size={12} />
                <span>Reset desk</span>
              </button>
            </div>

            <div ref={matRef} key={`${resetCount}-${isDesktop ? 'd' : 'm'}`} className="mat-drag-arena">
              {CUTTING_MAT_ITEMS.map((card, index) => {
                const mobTilt = Number((card.rotate * 0.72).toFixed(2))
                const isActiveMobile = !isDesktop && activeCardId === card.id
                return (
                  <motion.div
                    key={card.id}
                    data-mat-card={card.id}
                    className={`mat-card mat-card--${card.tone || card.kind}${
                      index % 2 === 1 ? ' mat-card--stagger' : ''
                    }${isActiveMobile ? ' mat-card--lifted' : ''}`}
                    drag={isDesktop}
                    dragConstraints={matRef}
                    dragElastic={0.14}
                    dragMomentum={!reduced}
                    initial={
                      isDesktop
                        ? { x: card.x, y: card.y, rotate: card.rotate }
                        : reduced
                          ? { x: 0, y: 0, rotate: mobTilt }
                          : { opacity: 0, x: 0, y: 18, rotate: 0 }
                    }
                    whileInView={
                      isDesktop
                        ? undefined
                        : {
                            opacity: 1,
                            y: isActiveMobile ? -4 : 0,
                            rotate: isActiveMobile ? 0 : mobTilt,
                            scale: isActiveMobile ? 1.02 : 1,
                          }
                    }
                    viewport={{ once: true, amount: 0.12 }}
                    style={{ zIndex: zMap[card.id] ?? index + 1 }}
                    whileHover={isDesktop && !reduced ? { scale: 1.03 } : undefined}
                    whileTap={reduced ? undefined : { scale: 0.98, rotate: 0 }}
                    whileDrag={{ scale: 1.05, cursor: 'grabbing' }}
                    onPointerDown={() => bringToFront(card.id)}
                    onClick={
                      isDesktop
                        ? undefined
                        : () => setActiveCardId((prev) => (prev === card.id ? null : card.id))
                    }
                    transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  >
                    <MatCardContent card={card} />
                  </motion.div>
                )
              })}
            </div>

            <div className="cutting-mat__footer">
              <span className="cutting-mat__hint mono">
                {isDesktop
                  ? 'Grab & toss any card · click to bring forward'
                  : 'Tap any card to lift · tap mask below to reveal'}
              </span>
              <span className="cutting-mat__motto">Built close to the hardware.</span>
            </div>
          </div>
        </div>

        {/* Peek-Out Bio Polaroid Card with real etched portrait + translucent draggable tape mask */}
        <div className="peek-tray">
          <motion.div
            ref={maskArenaRef}
            className="peek-card-wrap"
            initial={false}
            whileInView={isDesktop || reduced ? undefined : { y: 10, rotate: -0.8 }}
            viewport={{ once: true, amount: 0.25 }}
            whileHover={reduced ? undefined : { y: 14, rotate: -1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <span className="peek-card__badge mono">WHAT&apos;S HIS DEAL?</span>

            <div className="peek-avatar-slot">
              <div className="peek-avatar-reveal">
                <img
                  src="/assets/dev-portrait.webp"
                  alt="Monochrome portrait illustration of Aditya Jha"
                  width="320"
                  height="320"
                  loading="lazy"
                  decoding="async"
                  className="peek-avatar-img"
                />
                <span className="peek-avatar-sub mono">ADITYA JHA</span>
              </div>

              <motion.button
                key={`mask-${resetCount}`}
                type="button"
                data-peek-mask
                className="peek-mask-sticker mono"
                drag
                dragConstraints={
                  isDesktop
                    ? { left: -90, right: 90, top: -60, bottom: 70 }
                    : { left: -54, right: 54, top: -36, bottom: 44 }
                }
                dragElastic={0.18}
                dragMomentum={!reduced}
                whileDrag={{ scale: 1.06, rotate: 6, cursor: 'grabbing' }}
                onDragEnd={() => setMaskPeeled(true)}
                onClick={() => setMaskPeeled((v) => !v)}
                animate={
                  maskPeeled
                    ? isDesktop
                      ? { x: 88, y: -32, rotate: 12 }
                      : { x: 54, y: -20, rotate: 10 }
                    : { x: 0, y: 0, rotate: -3 }
                }
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              >
                <span>{maskPeeled ? 'revealed!' : isDesktop ? 'DRAG MASK ↗' : 'TAP MASK ↗'}</span>
              </motion.button>
            </div>

            <a
              href="/about"
              className="peek-card"
              onClick={(e) => {
                e.preventDefault()
                onOpenAbout()
              }}
            >
              <span className="peek-card__face">@ozyern</span>
              <span className="peek-card__cta">About Aditya →</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
})
