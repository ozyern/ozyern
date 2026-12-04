import { memo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ARCHIVE, SPECS } from '../data/site'
import { ArrowUpRight, BrandIcon } from './Icons'

const SPIRAL_RINGS = Array.from({ length: 18 }, (_, i) => i)

export default memo(function SpiralArchive() {
  const reduced = useReducedMotion()

  return (
    <section id="archive" className="spiral-section" aria-labelledby="archive-title">
      <div className="section-label-row">
        <span className="section-kicker">Side Quests &amp; Bench</span>
        <h2 id="archive-title" className="section-heading">
          08 shipped repositories
        </h2>
      </div>

      <div className="spiral-notebook">
        <div className="spiral-wire-row" aria-hidden="true">
          {SPIRAL_RINGS.map((ring) => (
            <span key={ring} className="spiral-ring">
              <span className="spiral-hole" />
            </span>
          ))}
        </div>

        <ul className="spiral-list">
          {ARCHIVE.map((item, idx) => (
            <motion.li
              key={item.name}
              className="spiral-row"
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="spiral-row__copy">
                <h3 className="spiral-row__name">{item.name}</h3>
                <span className="spiral-row__tag mono">{item.tag}</span>
                <p className="spiral-row__stack">{item.stack}</p>
                <p className="spiral-row__summary">{item.summary}</p>
              </div>

              <a
                className="spiral-thumb"
                href={item.href}
                target="_blank"
                rel="noreferrer noopener"
                style={{ '--thumb-tilt': idx % 2 === 0 ? '-1.4deg' : '1.4deg' }}
              >
                <span className="spiral-thumb__bar mono">
                  <span className="spiral-thumb__name">
                    {item.brand && <BrandIcon name={item.brand} size={12} />}
                    <span>{item.name}</span>
                  </span>
                  <ArrowUpRight size={12} />
                </span>
                <span className="spiral-thumb__body mono">{item.linkLabel}</span>
              </a>
            </motion.li>
          ))}
        </ul>

        <div id="specs" className="spiral-specs" aria-labelledby="specs-title">
          <h3 id="specs-title" className="spiral-specs__title">
            Environment &amp; Hardware Bench
          </h3>
          <dl className="spiral-specs__grid">
            {SPECS.map((spec) => (
              <div key={spec.label} className="spiral-spec-cell">
                <dt className="spiral-spec-cell__key mono">{spec.label}</dt>
                <dd className="spiral-spec-cell__val">
                  <strong>{spec.value}</strong>
                  <span>{spec.detail}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
})
