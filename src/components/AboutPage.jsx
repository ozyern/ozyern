import { memo, useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ABOUT_MODAL, PROFILE, SPECS } from '../data/site'
import { ArrowLeft, ArrowUpRight } from './Icons'

export default memo(function AboutPage({ onNavigate }) {
  const [maskPeeled, setMaskPeeled] = useState(false)
  const [isDesktop, setIsDesktop] = useState(true)
  const reduced = useReducedMotion()

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 721px)')
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return (
    <section className="about-route" aria-labelledby="about-route-title">
      <div className="torn-notebook">
        <div className="torn-notebook__back" aria-hidden="true" />

        <div className="torn-notebook__page">
          <div className="about-route__top">
            <span className="about-level mono">SYSTEMS &amp; AUDIO LEVEL</span>
            <a
              href="/"
              className="desk-btn mono"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/')
              }}
            >
              <ArrowLeft size={12} />
              <span>Back to desk</span>
            </a>
          </div>

          <h1 id="about-route-title" className="about-route__headline">
            Building close to the silicon — ColorOS ports, Linux kernels, Rust recovery &amp; Hi-Res
            audio software.
          </h1>

          <div className="about-route__spread">
            <div className="about-sticky">
              <span className="about-sticky__tape" aria-hidden="true" />
              <p className="about-sticky__title">{ABOUT_MODAL.stickyTitle}</p>
              <ul>
                {ABOUT_MODAL.stickyLines.map((line) => (
                  <li key={line}>· {line}</li>
                ))}
              </ul>
            </div>

            {/* Interactive Portrait Polaroid with Real Etched Artwork + Draggable Mask */}
            <div className="about-polaroid-wrap">
              <div className="about-polaroid-base">
                <img
                  src="/assets/dev-portrait.webp"
                  alt="Etched portrait illustration of Aditya Jha"
                  width="320"
                  height="320"
                  decoding="async"
                  className="about-polaroid-img"
                />
                <span className="signature-wordmark">ozyern</span>
                <span className="mono about-polaroid-meta">
                  {PROFILE.handle} · {PROFILE.location}
                </span>
              </div>

              <motion.button
                type="button"
                className="about-polaroid-mask mono"
                drag
                dragConstraints={
                  isDesktop
                    ? { left: -120, right: 120, top: -90, bottom: 90 }
                    : { left: -60, right: 60, top: -48, bottom: 48 }
                }
                dragElastic={0.2}
                dragMomentum={!reduced}
                whileDrag={{ scale: 1.04, cursor: 'grabbing' }}
                onClick={() => setMaskPeeled((v) => !v)}
                animate={
                  maskPeeled
                    ? isDesktop
                      ? { x: 132, y: -26, rotate: 14 }
                      : { x: 64, y: -18, rotate: 10 }
                    : { x: 0, y: 0, rotate: -2 }
                }
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              >
                <span>{maskPeeled ? 'Peek Revealed' : isDesktop ? 'Drag Mask Aside ↗' : 'Tap Mask Aside ↗'}</span>
              </motion.button>
            </div>
          </div>

          <div className="about-mini-grid">
            {ABOUT_MODAL.cards.map((c) => (
              <div key={c.heading} className="about-mini-card">
                <h2>{c.heading}</h2>
                <ul>
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="about-bench-strip">
            <h2 className="spiral-specs__title">Bench Hardware &amp; Stack</h2>
            <dl className="spiral-specs__grid">
              {SPECS.map((s) => (
                <div key={s.label} className="spiral-spec-cell">
                  <dt className="spiral-spec-cell__key mono">{s.label}</dt>
                  <dd className="spiral-spec-cell__val">
                    <strong>{s.value}</strong>
                    <span>{s.detail}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="about-route__cta">
            <a
              href="/work"
              className="stamp-btn stamp-btn--filled"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/work')
              }}
            >
              <span>Browse /work Artifacts &amp; Archive</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
})
