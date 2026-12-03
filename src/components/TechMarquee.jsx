import { memo, useEffect, useRef, useState } from 'react'
import { TECH_MARQUEE } from '../data/site'

export default memo(function TechMarquee() {
  const bandRef = useRef(null)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const el = bandRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setInView(entry.isIntersecting)
      },
      { rootMargin: '120px 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={bandRef}
      className={`marquee-band${inView ? '' : ' marquee-band--paused'}`}
      aria-label="Technologies and hardware tags"
    >
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <ul key={dup} className="marquee-list mono" aria-hidden={dup === 1}>
            {TECH_MARQUEE.map((tag) => (
              <li key={`${dup}-${tag}`} className="marquee-item">
                <span>{tag}</span>
                <span className="marquee-sep" aria-hidden="true">
                  ✦
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
})
