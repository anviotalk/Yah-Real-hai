import { ChevronRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { ArchitecturalProject } from '../data/studioData';

interface ProjectCardProps {
  project: ArchitecturalProject;
  variant?: 'large' | 'tall' | 'standard';
  onSelect: (project: ArchitecturalProject, sourceRect: DOMRect | null) => void;
}

export function ProjectCard({
  project,
  variant = 'standard',
  onSelect,
}: ProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const imageBoxRef = useRef<HTMLDivElement | null>(null);

  const spanClass = variant === 'large' ? 'md:col-span-2' : 'md:col-span-1';

  const mediaAspectClass =
    variant === 'large'
      ? 'aspect-[16/9]'
      : variant === 'tall'
        ? 'aspect-[4/3] md:aspect-auto md:flex-1 md:min-h-[260px]'
        : 'aspect-[4/3]';

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-shadow duration-300 hover:shadow-[0_14px_36px_-14px_rgba(0,0,0,0.12)] ${spanClass}`}
    >
      <button
        type="button"
        onClick={() => {
          const rect = imageBoxRef.current?.getBoundingClientRect() ?? null;
          onSelect(project, rect);
        }}
        className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-[#c81e1e]"
      >
        <div
          ref={imageBoxRef}
          className={`relative w-full overflow-hidden bg-[#e8e8ed] ${mediaAspectClass}`}
        >
          {!imgFailed ? (
            <img
              src={project.imageUrl}
              alt={project.imageAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#f5f5f7] p-6 text-center">
              <span className="font-mono text-xs text-[#6e6e73]">{project.code}</span>
              <span className="mt-1 text-lg font-semibold text-[#1d1d1f]">{project.title}</span>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between bg-white p-6 sm:p-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#6e6e73]">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.location}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
            </div>

            <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-[#1d1d1f] sm:text-2xl">
              {project.title}
            </h3>

            <p className="mt-2 text-[14px] leading-relaxed text-[#6e6e73]">{project.subtitle}</p>
          </div>

          <div className="mt-5 flex items-center justify-between pt-3 text-[13px]">
            <span className="inline-flex items-center gap-0.5 font-medium text-[#c81e1e] transition-colors group-hover:text-[#991b1b]">
              Explore project
              <ChevronRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </span>
            <span className="font-mono text-xs text-[#86868b] tabular-nums">
              {project.areaSqm}
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}
