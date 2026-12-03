import { memo, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { CUTTING_MAT_ITEMS } from '../data/site'

const RULER_NUMS = Array.from({ length: 18 }, (_, i) => String(i + 1))

export default memo(function CuttingMatWorkbench({ onOpenAbout }) {
  const matRef = useRef(null)
  const maskArenaRef = useRef(null)
  const [resetCount, setResetCount] = useState(0)
  const [isDesktop, setIsDesktop] = useState(true)
  const [topZ, setTopZ] = useState(12)
  const [zMap, setZMap] = useState({})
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
    setMaskPeeled(false)
  }

  return (
    <section id="workbench" className="mat-section" aria-labelledby="workbench-title">
      {/* Campfire guitarist perched on top of cutting mat border */}
      <div className="mat-campfire-wrap" aria-hidden="true">
        <svg className="mat-campfire" width="170" height="82" viewBox="0 0 170 82" fill="none">
          <path d="M18 74c8-16 20-20 34-10" stroke="#e35342" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M46 74c12-10 24 0 36 0" stroke="#e35342" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M62 72l16-6M64 66l14 6" stroke="#e35342" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M70 64c-4-7 0-14 4-18 2 5 6 8 4 18Z" stroke="#e35342" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="106" cy="24" r="11" stroke="#e35342" strokeWidth="2" />
          <circle cx="96" cy="15" r="5" stroke="#e35342" strokeWidth="1.8" />
          <circle cx="116" cy="15" r="5" stroke="#e35342" strokeWidth="1.8" />
          <path
            d="M95 38l-24 12 28 8 18-16M90 54l12 18h20"
            stroke="#e35342"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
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
                Reset desk
              </button>
            </div>

            <div ref={matRef} key={`${resetCount}-${isDesktop ? 'd' : 'm'}`} className="mat-drag-arena">
              {CUTTING_MAT_ITEMS.map((card, index) => (
                <motion.div
                  key={card.id}
                  data-mat-card={card.id}
                  className={`mat-card mat-card--${card.tone}`}
                  drag={isDesktop}
                  dragConstraints={matRef}
                  dragElastic={0.14}
                  dragMomentum={!reduced}
                  initial={
                    isDesktop
                      ? { x: card.x, y: card.y, rotate: card.rotate }
                      : { x: 0, y: 0, rotate: 0 }
                  }
                  style={{ zIndex: zMap[card.id] ?? index + 1 }}
                  whileHover={isDesktop && !reduced ? { scale: 1.03 } : undefined}
                  whileDrag={{ scale: 1.05, cursor: 'grabbing' }}
                  onPointerDown={() => bringToFront(card.id)}
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                >
                  <div className="mat-card__frame">
                    <span className="mat-card__badge mono">{card.badge}</span>
                    <strong className="mat-card__title">{card.title}</strong>
                    <span className="mat-card__sub mono">{card.subtitle}</span>
                    <p className="mat-card__body">{card.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="cutting-mat__footer">
              <span className="cutting-mat__hint mono">
                Grab &amp; toss any card · click to bring forward
              </span>
              <span className="cutting-mat__motto">Built close to the hardware.</span>
            </div>
          </div>
        </div>

        {/* Peek-Out Bio Polaroid Card + Draggable Sticker Mask Over Avatar Badge */}
        <div className="peek-tray">
          <motion.div
            ref={maskArenaRef}
            className="peek-card-wrap"
            initial={false}
            whileHover={reduced ? undefined : { y: 14, rotate: -1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <span className="peek-card__badge mono">WHAT&apos;S HIS DEAL?</span>

            {/* Visual badge slot with draggable sticker mask covering portrait */}
            <div className="peek-avatar-slot">
              <div className="peek-avatar-reveal" aria-hidden="true">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                  <rect x="6" y="6" width="52" height="52" rx="12" stroke="#b63526" strokeWidth="2.2" />
                  <circle cx="24" cy="27" r="2.6" fill="#b63526" />
                  <circle cx="40" cy="27" r="2.6" fill="#b63526" />
                  <path d="M22 39c4 5 16 5 20 0" stroke="#b63526" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
                <span className="peek-avatar-sub mono">ADITYA JHA</span>
              </div>

              <motion.button
                key={`mask-${resetCount}`}
                type="button"
                data-peek-mask
                className="peek-mask-sticker mono"
                drag
                dragConstraints={{ left: -90, right: 90, top: -60, bottom: 70 }}
                dragElastic={0.18}
                dragMomentum={!reduced}
                whileDrag={{ scale: 1.06, rotate: 6, cursor: 'grabbing' }}
                onDragEnd={() => setMaskPeeled(true)}
                onClick={() => setMaskPeeled((v) => !v)}
                animate={maskPeeled ? { x: 88, y: -32, rotate: 12 } : { x: 0, y: 0, rotate: -3 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              >
                <span>{maskPeeled ? 'revealed!' : 'DRAG MASK ↗'}</span>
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
              <span className="peek-card__face">@ozyern :)</span>
              <span className="peek-card__cta">About Aditya →</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
})
