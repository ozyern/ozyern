import { memo } from 'react'
import ArtifactsShowcase from './ArtifactsShowcase'
import SpiralArchive from './SpiralArchive'
import TechMarquee from './TechMarquee'

export default memo(function WorkPage({ onSelectProject, onNavigate }) {
  return (
    <div className="work-route">
      <div className="work-hero">
        <div className="work-seal" aria-hidden="true">
          <svg width="64" height="90" viewBox="0 0 64 90" fill="none">
            <rect x="6" y="4" width="52" height="82" rx="22" fill="#e35342" />
            <rect x="11" y="9" width="42" height="72" rx="18" stroke="#171717" strokeWidth="2" />
            <text
              x="32"
              y="32"
              textAnchor="middle"
              fill="#171717"
              fontSize="12"
              fontWeight="700"
              fontFamily="JetBrains Mono Variable, monospace"
            >
              OZ
            </text>
            <circle cx="32" cy="52" r="12" stroke="#171717" strokeWidth="2" />
            <circle cx="28" cy="50" r="1.5" fill="#171717" />
            <circle cx="36" cy="50" r="1.5" fill="#171717" />
            <path d="M27 56c2.5 3 7.5 3 10 0" stroke="#171717" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

        <h1 className="section-heading">Repositories I&apos;ve shipped, systems I&apos;ve tuned</h1>
        <p className="section-subhint mono">
          Exhale v1.0.601 · BrinaOS · Official BakaSU Feather Kernel · Brina Recovery ·{' '}
          <a
            href="/"
            className="inline-route-link"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/')
            }}
          >
            ← back to desk
          </a>
        </p>
      </div>

      <ArtifactsShowcase onSelectProject={onSelectProject} showHeader={false} />
      <TechMarquee />
      <SpiralArchive />
    </div>
  )
})
