import { memo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FLAGSHIPS } from '../data/site'
import { ArrowUpRight, BrandIcon, DiscIcon, TerminalIcon } from './Icons'

function ArtifactVisual({ project }) {
  /* 01 Exhale: Crisp square album sleeve + peeking Espresso vinyl record */
  if (project.artifactType === 'vinyl-sleeve') {
    return (
      <div className="artifact-sleeve-wrap" aria-hidden="true">
        <img
          src="/assets/espresso-vinyl.webp"
          alt=""
          width="260"
          height="260"
          loading="lazy"
          decoding="async"
          className="artifact-sleeve__disc"
        />
        <div className="artifact-sleeve">
          <div className="artifact-sleeve__top mono">
            <span>24-BIT / 192KHZ</span>
            <DiscIcon size={14} />
          </div>
          <div className="artifact-sleeve__art">
            <img
              src="/assets/exhale-logo.webp"
              alt=""
              width="74"
              height="74"
              loading="lazy"
              decoding="async"
              className="artifact-sleeve__logo"
            />
            <img
              src="/assets/exhale-phone-player.webp"
              alt=""
              width="340"
              height="759"
              loading="lazy"
              decoding="async"
              className="artifact-sleeve__shot"
            />
          </div>
          <div className="artifact-sleeve__foot">
            <strong className="artifact-sleeve__title">EXHALE</strong>
            <span className="artifact-sleeve__meta mono">ANDROID · WIN · WEAR OS</span>
          </div>
        </div>
      </div>
    )
  }

  /* 02 BrinaOS: ColorOS build-tag / firmware manifest hangtag with real ColorOS badge & barcode */
  if (project.artifactType === 'hangtag') {
    return (
      <div className="artifact-hangtag" aria-hidden="true">
        <span className="hangtag-cord" />
        <div className="hangtag-back" />
        <div className="hangtag-front">
          <span className="hangtag-grommet" />
          <div className="hangtag-head-row">
            <div className="hangtag-meta mono">
              <span>COS 16 / 17</span>
              <span>SM8350 · SM8250</span>
            </div>
            <img
              src="/assets/coloros-16.webp"
              alt=""
              width="52"
              height="45"
              loading="lazy"
              decoding="async"
              className="hangtag-cos-badge"
            />
          </div>
          <div className="hangtag-icons mono">
            <span>erofs</span>
            <span>smali</span>
            <span>XBL</span>
            <span>SE30</span>
          </div>
          <div className="hangtag-brand mono">{project.name}</div>
          <div className="hangtag-desc">brina.sh · caffeine.sh · Feather Engine</div>
          <div className="hangtag-barcode">
            <span className="barcode-bars" />
            <span className="barcode-num mono">{project.serial}</span>
          </div>
        </div>
      </div>
    )
  }

  /* 03 Feather Kernel: Industrial hardware QC inspection ticket + real OnePlus 9 Pro hardware */
  if (project.artifactType === 'ticket') {
    return (
      <div className="artifact-ticket" aria-hidden="true">
        <div className="ticket-main">
          <div className="ticket-device-frame">
            <img
              src="/assets/oneplus-9pro.webp"
              alt=""
              width="90"
              height="106"
              loading="lazy"
              decoding="async"
              className="ticket-device-img"
            />
          </div>
          <div className="ticket-body">
            <span className="ticket-stamp mono">OFFICIAL BAKASU KERNEL</span>
            <span className="ticket-sub">OnePlus 9 &amp; 9 Pro (lemonade / lemonadep)</span>
            <span className="ticket-row mono">LINUX 5.4 · SUSFS v2.4.0 · FEATHER_A17</span>
            <div className="ticket-foot">
              <span className="ticket-title mono">FEATHER</span>
              <span className="ticket-yr mono">v1.5</span>
            </div>
          </div>
        </div>
        <div className="ticket-stub mono">
          <span className="ticket-stub__code">BAKASU-54</span>
          <span className="ticket-stub__seat">{project.serial}</span>
          <span className="ticket-stub__qr" />
        </div>
      </div>
    )
  }

  /* 04 Brina Recovery: Authentic Rust ramdisk serial/build terminal console (no cartoon buttons) */
  return (
    <div className="artifact-terminal mono" aria-hidden="true">
      <div className="term-titlebar">
        <span className="term-titlebar__left">
          <TerminalIcon size={13} />
          <span>brina-pack — SM8350</span>
        </span>
        <BrandIcon name="rust" size={14} />
      </div>
      <div className="term-body">
        <div className="term-cmd">$ cargo ndk -t aarch64 build --release</div>
        <div className="term-row">
          <span className="term-key">TARGET</span>
          <span>lemonade / lemonadep · API 30</span>
        </div>
        <div className="term-row">
          <span className="term-key">RAMDISK</span>
          <span>boot.img (LZ4-legacy)</span>
        </div>
        <div className="term-row">
          <span className="term-key">MODULES</span>
          <span>adb_root · sideload · qcom_haptics</span>
        </div>
        <div className="term-status">
          <span className="term-pill">READY · GPL-3.0</span>
          <span>SHA256 VERIFIED</span>
        </div>
      </div>
    </div>
  )
}

export default memo(function ArtifactsShowcase({ onSelectProject, onOpenWorkRoute, showHeader = true }) {
  const reduced = useReducedMotion()

  return (
    <section id="work" className="artifacts-section" aria-labelledby={showHeader ? 'work-title' : undefined}>
      {showHeader && (
        <div className="section-label-row">
          <span className="section-kicker">Selected Work</span>
          <h2 id="work-title" className="section-heading">
            Four flagships, built like physical kit
          </h2>
          <p className="section-subhint mono">
            Hover to lift · click any artifact to inspect specs ·{' '}
            {onOpenWorkRoute && (
              <a
                href="/work"
                className="inline-route-link"
                onClick={(e) => {
                  e.preventDefault()
                  onOpenWorkRoute()
                }}
              >
                open /work view →
              </a>
            )}
          </p>
        </div>
      )}

      <ol className="artifacts-list">
        {FLAGSHIPS.map((project, idx) => (
          <motion.li
            key={project.id}
            id={`flagship-${project.id}`}
            className={`artifact-row${idx % 2 === 1 ? ' artifact-row--reverse' : ''}`}
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.button
              type="button"
              className="artifact-prop-btn"
              style={{ rotate: project.tilt }}
              whileHover={reduced ? undefined : { rotate: 0, scale: 1.02 }}
              whileTap={reduced ? undefined : { rotate: 0, scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              onClick={() => onSelectProject(project)}
            >
              <span className="sr-only">Inspect {project.name}</span>
              <ArtifactVisual project={project} />
            </motion.button>

            <div className="artifact-notes">
              <div className="artifact-notes__head">
                <span className="artifact-notes__index mono">{project.index}</span>
                <h3 className="artifact-notes__name">{project.name}</h3>
                <span className="artifact-notes__ver mono">{project.version}</span>
                <span className="artifact-notes__period mono">{project.period}</span>
              </div>

              <div className="artifact-notes__badges mono">
                {project.badges.map((badge, bIdx) => (
                  <span
                    key={badge}
                    className={`paper-badge${
                      project.id === 'feather' && bIdx === 0 ? ' paper-badge--stamp' : ''
                    }`}
                  >
                    {badge}
                  </span>
                ))}
                {project.brands?.map((brand) => (
                  <span key={brand} className="brand-chip" title={brand}>
                    <BrandIcon name={brand} size={12} />
                  </span>
                ))}
              </div>

              <p className="artifact-notes__thesis">{project.thesis}</p>

              <ul className="artifact-notes__highlights">
                {project.highlights.slice(0, 2).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="artifact-notes__actions">
                <button
                  type="button"
                  className="desk-btn mono"
                  onClick={() => onSelectProject(project)}
                >
                  Inspect {project.name}
                </button>
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    className="desk-link mono"
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {link.brand && <BrandIcon name={link.brand} size={12} />}
                    <span>{link.label}</span>
                    <ArrowUpRight size={12} />
                  </a>
                ))}
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  )
})
