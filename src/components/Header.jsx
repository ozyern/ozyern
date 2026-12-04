import { memo, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { NAV_LINKS } from '../data/site'

/* Minimal single-stroke Muji pen marks only — zero cartoon faces or nested SVGs */
function HoverStroke({ id }) {
  const paths = {
    about: 'M6 15c7-8 14 8 21-1s14 7 21-1',
    work: 'M12 16V6h24v10M18 11h12',
    contact: 'M8 15c10-9 20-9 32 0M36 9l4 6-7 1',
  }

  return (
    <svg className="nav-stroke" width="54" height="22" viewBox="0 0 54 22" fill="none" aria-hidden="true">
      <motion.path
        d={paths[id] || paths.about}
        stroke="#ee6b5b"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  )
}

function broadcastHeroWord(word) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('ozyern-hero-word', { detail: word }))
  }
}

export default memo(function Header({ currentRoute, onNavigate }) {
  const [hovered, setHovered] = useState(null)
  const [tapped, setTapped] = useState(null)
  const tapTimerRef = useRef(0)

  useEffect(() => {
    return () => {
      if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current)
    }
  }, [])

  const handleEnter = (link) => {
    setHovered(link.id)
    broadcastHeroWord(link.heroWord)
  }

  const handleLeave = () => {
    setHovered(null)
    broadcastHeroWord('software')
  }

  const flashTapStroke = (link) => {
    setTapped(link.id)
    broadcastHeroWord(link.heroWord)
    if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current)
    tapTimerRef.current = window.setTimeout(() => {
      setTapped(null)
    }, 950)
  }

  const handleNavClick = (e, link) => {
    flashTapStroke(link)
    if (link.route) {
      e.preventDefault()
      onNavigate(link.route)
      return
    }
    if (link.href.startsWith('#')) {
      e.preventDefault()
      document.getElementById(link.href.slice(1))?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="site-header">
      <nav className="top-nav" aria-label="Primary navigation">
        <a
          className={`top-nav__mark mono${currentRoute === '/' ? ' top-nav__mark--active' : ''}`}
          href="/"
          aria-label="Home desk overview"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('/')
          }}
        >
          <span className="top-nav__mark-dot" aria-hidden="true" />
          <span>oz</span>
        </a>

        <ul className="top-nav__list">
          {NAV_LINKS.map((link) => {
            const isActiveRoute = link.route && currentRoute === link.route
            const showAccent = hovered === link.id || tapped === link.id
            const showOval = showAccent || isActiveRoute
            return (
              <li
                key={link.id}
                className="top-nav__item"
                onMouseEnter={() => handleEnter(link)}
                onMouseLeave={handleLeave}
              >
                <AnimatePresence>
                  {showAccent && (
                    <motion.div
                      className="top-nav__popup"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <HoverStroke id={link.id} />
                    </motion.div>
                  )}
                </AnimatePresence>

                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`top-nav__link${isActiveRoute ? ' top-nav__link--active' : ''}`}
                  aria-current={isActiveRoute ? 'page' : undefined}
                >
                  <span>{link.label}</span>

                  <svg className="top-nav__oval" viewBox="0 0 88 42" fill="none" aria-hidden="true">
                    <motion.path
                      d="M44 5c24-1 38 7 38 16s-16 16-39 16S6 30 6 20 19 6 44 5Z"
                      stroke="currentColor"
                      strokeWidth="1.65"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={false}
                      animate={{
                        pathLength: showOval ? 1 : 0,
                        opacity: showOval ? 1 : 0,
                      }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>
                </a>

                <AnimatePresence>
                  {showAccent && (
                    <motion.span
                      className="top-nav__tag mono"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -3 }}
                      transition={{ duration: 0.14 }}
                      aria-hidden="true"
                    >
                      {link.tag}
                    </motion.span>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
})
