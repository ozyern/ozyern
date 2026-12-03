import { memo } from 'react'
import ArtifactsShowcase from './ArtifactsShowcase'
import { ArrowLeft } from './Icons'
import SpiralArchive from './SpiralArchive'
import TechMarquee from './TechMarquee'

export default memo(function WorkPage({ onSelectProject, onNavigate }) {
  return (
    <div className="work-route">
      <div className="work-hero">
        <div className="work-stamp mono" aria-hidden="true">
          <span>ARCHIVE INDEX</span>
          <strong>@OZYERN · 01—08</strong>
          <span>SM8350 · EXHALE</span>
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
            <ArrowLeft size={12} /> back to desk
          </a>
        </p>
      </div>

      <ArtifactsShowcase onSelectProject={onSelectProject} showHeader={false} />
      <TechMarquee />
      <SpiralArchive />
    </div>
  )
})
