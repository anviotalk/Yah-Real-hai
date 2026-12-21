import { ArrowRight, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { ArchitecturalProject } from '../data/studioData';

interface HeroBannerProps {
  project: ArchitecturalProject;
  onExploreWorks: () => void;
  onStartCommission: () => void;
  onOpenFeatured: (project: ArchitecturalProject) => void;
}

export function HeroBanner({
  project,
  onExploreWorks,
  onStartCommission,
  onOpenFeatured,
}: HeroBannerProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative h-[calc(100dvh-3.5rem)] min-h-[560px] w-full overflow-hidden bg-[#1d1d1f]">
      {!imgFailed ? (
        <img
          src={project.imageUrl}
          alt={project.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="h-full w-full bg-[#1d1d1f]" />
      )}

      {/* Measured contrast gradient scrim for crisp Apple typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10"
      />

      {/* Full-Screen Hero Foreground Content */}
      <div className="absolute inset-x-0 bottom-0 z-10 pb-10 sm:pb-12 lg:pb-16">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-6 lg:flex-row lg:items-end lg:px-8">
          <div className="max-w-2xl text-white">
            <p className="text-[13px] font-medium text-white/80">
              Delhi · Patna
            </p>
            <h1 className="mt-2.5 text-[clamp(2.25rem,4.8vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-white [text-wrap:balance]">
              Space, distilled to light and form.
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-[1.55] text-white/85 sm:text-[17px]">
              Global Architects designs civic museums, net-zero towers, and private sanctuaries
              shaped by daylight, structure, and quiet permanence.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreWorks}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-6 py-2.5 text-sm font-semibold text-[#1d1d1f] whitespace-nowrap shrink-0 transition-colors hover:bg-[#c81e1e] hover:text-white focus-visible:outline-2 focus-visible:outline-white"
              >
                Explore Works
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onStartCommission}
                className="inline-flex min-h-[44px] items-center gap-0.5 px-3 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:text-[#fca5a5] focus-visible:outline-2 focus-visible:outline-white"
              >
                Start a Commission
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Minimal Featured Work Caption */}
          <button
            type="button"
            onClick={() => onOpenFeatured(project)}
            className="group shrink-0 border-t border-white/20 pt-4 text-left text-white transition-opacity hover:opacity-90 lg:border-t-0 lg:pt-0 lg:text-right focus-visible:outline-2 focus-visible:outline-white"
          >
            <p className="font-mono text-xs text-white/75 tabular-nums">
              {project.code} · {project.year}
            </p>
            <p className="mt-1 text-sm font-medium text-white">{project.title}</p>
            <p className="mt-0.5 inline-flex items-center gap-0.5 text-xs text-white/75 group-hover:text-white">
              <span>{project.location}</span>
              <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </p>
          </button>
        </div>
      </div>
    </section>
  );
}
