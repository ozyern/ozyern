import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ABOUT_MODAL } from '../data/site'
import { ArrowUpRight, BrandIcon, CloseIcon } from './Icons'

export default function DrawerModal({ project, showAbout, onClose }) {
  const reduced = useReducedMotion()
  const open = Boolean(project || showAbout)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project ? `${project.name} details` : ABOUT_MODAL.title}
        >
          <motion.div
            className="modal-sheet"
            initial={reduced ? false : { opacity: 0, y: 24, rotate: -1.5, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close mono"
              onClick={onClose}
              aria-label="Close detail sheet"
            >
              <span>Close</span>
              <CloseIcon size={13} />
            </button>

            {project ? (
              <div className="modal-body">
                <span className="modal-kicker mono">
                  {project.index} · {project.period}
                </span>
                <h2 className="modal-title">{project.name}</h2>
                <div className="modal-badges mono">
                  <span className="paper-badge">{project.version}</span>
                  {project.badges.map((b, idx) => (
                    <span
                      key={b}
                      className={`paper-badge${
                        project.id === 'feather' && idx === 0 ? ' paper-badge--stamp' : ''
                      }`}
                    >
                      {b}
                    </span>
                  ))}
                </div>
                <p className="modal-lead">{project.thesis}</p>
                <ul className="modal-list">
                  {project.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="modal-foot">
                  <span className="modal-stack mono">{project.stack}</span>
                  <div className="modal-links">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        className="stamp-btn stamp-btn--filled"
                        href={link.href}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        {link.brand && <BrandIcon name={link.brand} size={13} />}
                        <span>{link.label}</span>
                        <ArrowUpRight size={13} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="modal-body modal-body--about">
                <span className="modal-kicker mono">ABOUT THE ENGINEER</span>
                <h2 className="modal-title">{ABOUT_MODAL.title}</h2>
                <p className="modal-lead">{ABOUT_MODAL.tagline}</p>

                <div className="about-sticky">
                  <span className="about-sticky__tape" aria-hidden="true" />
                  <p className="about-sticky__title">{ABOUT_MODAL.stickyTitle}</p>
                  <ul>
                    {ABOUT_MODAL.stickyLines.map((line) => (
                      <li key={line}>· {line}</li>
                    ))}
                  </ul>
                </div>

                <div className="about-mini-grid">
                  {ABOUT_MODAL.cards.map((c) => (
                    <div key={c.heading} className="about-mini-card">
                      <h3>{c.heading}</h3>
                      <ul>
                        {c.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
