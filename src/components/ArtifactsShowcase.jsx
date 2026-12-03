import { memo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FLAGSHIPS } from '../data/site'
import { ArrowUpRight } from './Icons'

function ArtifactVisual({ project }) {
  if (project.artifactType === 'wristband') {
    return (
      <div className="artifact-wristband" aria-hidden="true">
        <div className="wristband-end wristband-end--left">
          <span className="wristband-hole" />
          <span className="wristband-hole" />
        </div>
        <div className="wristband-band">
          <svg className="wristband-topo" viewBox="0 0 220 74" fill="none">
            <path
              d="M-10 56c24-28 48-6 74-28s44 10 70-12 52 14 78-4"
              stroke="rgba(245,236,227,0.45)"
              strokeWidth="1.5"
            />
            <path
              d="M-10 68c28-22 52 0 78-22s48 6 72-12 46 16 74-2"
              stroke="rgba(245,236,227,0.3)"
              strokeWidth="1.3"
            />
          </svg>
          <span className="wristband-serial mono">{project.serial}</span>
          <div className="wristband-copy">
            <span className="wristband-title mono">{project.name}</span>
            <span className="wristband-sub mono">Android · Windows · Wear OS · 9,713 DLs</span>
          </div>
        </div>
        <div className="wristband-end wristband-end--right">
          <span className="wristband-hole" />
          <span className="wristband-hole" />
        </div>
      </div>
    )
  }

  if (project.artifactType === 'hangtag') {
    return (
      <div className="artifact-hangtag" aria-hidden="true">
        <span className="hangtag-cord" />
        <div className="hangtag-back" />
        <div className="hangtag-front">
          <span className="hangtag-grommet" />
          <div className="hangtag-icons mono">
            <span>erofs</span>
            <span>smali</span>
            <span>XBL</span>
            <span>A17</span>
          </div>
          <div className="hangtag-brand mono">{project.name}</div>
          <div className="hangtag-desc">ColorOS 16 / 17 &amp; OxygenOS 16 · SM8350 / SM8250</div>
          <div className="hangtag-barcode">
            <span className="barcode-bars" />
            <span className="barcode-num mono">{project.serial}</span>
          </div>
        </div>
      </div>
    )
  }

  if (project.artifactType === 'ticket') {
    return (
      <div className="artifact-ticket" aria-hidden="true">
        <div className="ticket-main">
          <svg className="ticket-woodcut" viewBox="0 0 110 110" fill="none">
            <path d="M6 94 28 44l14 20 18-36 18 28 10-12 16 50H6Z" fill="#e35342" fillOpacity="0.88" />
            <path d="M20 74h72M14 84h84M34 54l12 8M60 44l12 10" stroke="#171717" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          <div className="ticket-body">
            <span className="ticket-stamp mono">OFFICIAL BAKASU KERNEL</span>
            <span className="ticket-sub">OnePlus 9 &amp; 9 Pro (lemonade / lemonadep)</span>
            <span className="ticket-row mono">LINUX 5.4 · SUSFS v2.4.0 · TCP BBR</span>
            <div className="ticket-foot">
              <span className="ticket-title mono">FEATHER</span>
              <span className="ticket-yr mono">v1.5</span>
            </div>
          </div>
        </div>
        <div className="ticket-stub mono">
          <span className="ticket-stub__code">FEATHER-54</span>
          <span className="ticket-stub__seat">{project.serial}</span>
          <span className="ticket-stub__qr" />
        </div>
      </div>
    )
  }

  return (
    <div className="artifact-crt" aria-hidden="true">
      <div className="crt-bezel">
        <div className="crt-screen mono">
          <span className="crt-screen__head">BRINA RECOVERY · RUST</span>
          <span className="crt-screen__sub">aarch64 · API 30 · LZ4-legacy ramdisk</span>
          <div className="crt-screen__btns">
            <span>Install</span>
            <span>Wipe</span>
            <span className="crt-active">ADB Sideload</span>
            <span>OnePlus 9 Pro Haptics</span>
          </div>
        </div>
      </div>
      <div className="crt-vent">
        <span className="crt-led crt-led--red" />
        <span className="crt-slot" />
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
          <li
            key={project.id}
            id={`flagship-${project.id}`}
            className={`artifact-row${idx % 2 === 1 ? ' artifact-row--reverse' : ''}`}
          >
            <motion.button
              type="button"
              className="artifact-prop-btn"
              style={{ '--tilt': project.tilt }}
              whileHover={reduced ? undefined : { rotate: 0, scale: 1.02 }}
              whileTap={reduced ? undefined : { scale: 0.985 }}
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
                    <span>{link.label}</span>
                    <ArrowUpRight size={12} />
                  </a>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
})
