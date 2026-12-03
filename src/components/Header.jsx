import { memo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { NAV_LINKS } from '../data/site'

function HoverDoodle({ id }) {
  if (id === 'about') {
    return (
      <svg className="nav-doodle" width="64" height="44" viewBox="0 0 64 44" fill="none" aria-hidden="true">
        <motion.path
          d="M21 26c0-8 5-14 11-14s11 6 11 14c0 7-5 12-11 12s-11-5-11-12Z"
          stroke="#f2e3cf"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.3 }}
        />
        <motion.path
          d="M22 15l4-6 5 5 5-6 5 7"
          stroke="#f2e3cf"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.3, delay: 0.06 }}
        />
        <circle cx="29" cy="24" r="1.4" fill="#f2e3cf" />
        <circle cx="36" cy="24" r="1.4" fill="#f2e3cf" />
        <path d="M29 29c2 2.2 5 2.2 7 0" stroke="#f2e3cf" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M9 18l3 3-3 3-3-3 3-3ZM54 14l2.5 2.5L54 19l-2.5-2.5L54 14Z" stroke="#ee6b5b" strokeWidth="1.5" />
      </svg>
    )
  }

  if (id === 'work') {
    return (
      <svg className="nav-doodle" width="58" height="46" viewBox="0 0 58 46" fill="none" aria-hidden="true">
        <motion.path
          d="M25 2v12M33 2v12"
          stroke="#f2e3cf"
          strokeWidth="2.2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.25 }}
        />
        <motion.rect
          x="15"
          y="13"
          width="28"
          height="28"
          rx="4"
          stroke="#f2e3cf"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.3, delay: 0.04 }}
        />
        <circle cx="25" cy="25" r="1.5" fill="#f2e3cf" />
        <circle cx="33" cy="25" r="1.5" fill="#f2e3cf" />
        <path d="M25 31c2.5 2.4 5.5 2.4 8 0" stroke="#ee6b5b" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }

  return (
    <svg className="nav-doodle" width="60" height="46" viewBox="0 0 60 46" fill="none" aria-hidden="true">
      <motion.circle
        cx="26"
        cy="28"
        r="11"
        stroke="#f2e3cf"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.3 }}
      />
      <circle cx="23" cy="26" r="1.4" fill="#f2e3cf" />
      <circle cx="29" cy="26" r="1.4" fill="#f2e3cf" />
      <path d="M22 31c2.2 2 5.8 2 8 0" stroke="#f2e3cf" strokeWidth="1.6" strokeLinecap="round" />
      <motion.path
        d="M39 10l8 8M47 10l-8 8"
        stroke="#ee6b5b"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.25, delay: 0.06 }}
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

  const handleEnter = (link) => {
    setHovered(link.id)
    broadcastHeroWord(link.heroWord)
  }

  const handleLeave = () => {
    setHovered(null)
    broadcastHeroWord('software')
  }

  const handleNavClick = (e, link) => {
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
          className={`top-nav__face${currentRoute === '/' ? ' top-nav__face--active' : ''}`}
          href="/"
          aria-label="Home desk overview"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('/')
          }}
        >
          <svg width="26" height="24" viewBox="0 0 26 24" fill="none" aria-hidden="true">
            <circle cx="9" cy="9" r="1.7" fill="currentColor" />
            <circle cx="17" cy="9" r="1.7" fill="currentColor" />
            <path
              d="M6.5 13.5c2 4.5 11 4.5 13 0"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </a>

        <ul className="top-nav__list">
          {NAV_LINKS.map((link) => {
            const isActiveRoute = link.route && currentRoute === link.route
            const showOval = hovered === link.id || isActiveRoute
            return (
              <li
                key={link.id}
                className="top-nav__item"
                onMouseEnter={() => handleEnter(link)}
                onMouseLeave={handleLeave}
              >
                <AnimatePresence>
                  {hovered === link.id && (
                    <motion.div
                      className="top-nav__popup"
                      initial={{ opacity: 0, y: 8, scale: 0.88 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.9 }}
                      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <HoverDoodle id={link.id} />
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
                      strokeWidth="2"
                      strokeLinecap="round"
                      initial={false}
                      animate={{
                        pathLength: showOval ? 1 : 0,
                        opacity: showOval ? 1 : 0,
                      }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>
                </a>

                <AnimatePresence>
                  {hovered === link.id && (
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
