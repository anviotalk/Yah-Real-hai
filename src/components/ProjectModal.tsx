import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ArchitecturalProject } from '../data/studioData';

interface ProjectModalProps {
  project: ArchitecturalProject | null;
  sourceRect?: DOMRect | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onInquire: (projectTitle: string) => void;
}

export function ProjectModal({
  project,
  sourceRect,
  onClose,
  onPrev,
  onNext,
  onInquire,
}: ProjectModalProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const heroImageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  // Smooth expand-from-card-rect transition into full-screen project detail view
  useEffect(() => {
    if (!project) {
      setExpanded(false);
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sourceRect) {
      setExpanded(true);
      return;
    }

    setExpanded(false);
    const raf = window.requestAnimationFrame(() => {
      setExpanded(true);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [project, sourceRect]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      className={`fixed inset-0 z-50 overflow-y-auto bg-white text-[#1d1d1f] transition-opacity duration-300 ease-out ${
        expanded ? 'opacity-100' : 'opacity-0'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      {/* Full-Screen Project Detail Header */}
      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-black/[0.06] bg-white/90 px-6 py-4 backdrop-blur-xl lg:px-10">
        <div className="flex items-center gap-2.5 text-xs text-[#6e6e73]">
          <span className="font-mono font-medium text-[#B3141B]">{project.code}</span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span className="hidden sm:inline">{project.location}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous project"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f5f5f7] text-[#1d1d1f] transition-colors hover:bg-[#e8e8ed] focus-visible:outline-2 focus-visible:outline-[#B3141B]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next project"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f5f5f7] text-[#1d1d1f] transition-colors hover:bg-[#e8e8ed] focus-visible:outline-2 focus-visible:outline-[#B3141B]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project detail view"
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-lg bg-[#1d1d1f] text-white transition-colors hover:bg-[#B3141B] focus-visible:outline-2 focus-visible:outline-[#B3141B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Expanding Full-Screen Hero Image */}
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-8 sm:pt-8">
        <div
          ref={heroImageRef}
          className={`relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#f5f5f7] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            expanded ? 'scale-100' : 'scale-[0.94]'
          }`}
        >
          {!imgFailed ? (
            <img
              src={project.imageUrl}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
              <span className="font-mono text-xs text-[#6e6e73]">{project.code}</span>
              <p className="mt-2 text-2xl font-semibold text-[#1d1d1f]">{project.title}</p>
            </div>
          )}
        </div>

        {/* Monograph Content */}
        <div className="grid grid-cols-1 gap-10 py-10 sm:py-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              id="modal-project-title"
              className="text-3xl font-semibold tracking-[-0.03em] text-[#1d1d1f] sm:text-4xl [text-wrap:balance]"
            >
              {project.title}
            </h2>
            <p className="mt-2 text-lg text-[#6e6e73]">{project.subtitle}</p>

            <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-[#424245]">
              <p>{project.summary}</p>
              <div className="rounded-2xl bg-[#f5f5f7] p-5">
                <p className="text-xs font-medium text-[#6e6e73]">Verified Performance Outcome</p>
                <p className="mt-1 text-sm font-medium text-[#1d1d1f]">{project.outcome}</p>
              </div>
            </div>
          </div>

          {/* Architectural Specification Dossier */}
          <div className="lg:col-span-5">
            <h3 className="text-sm font-semibold text-[#1d1d1f]">Specifications</h3>
            <dl className="mt-3 divide-y divide-black/[0.06] text-sm">
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-[#6e6e73]">Location</dt>
                <dd className="text-right font-medium text-[#1d1d1f]">{project.location}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-[#6e6e73]">Coordinates</dt>
                <dd className="font-mono text-xs text-[#424245] tabular-nums">
                  {project.coordinates}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-[#6e6e73]">Gross Area</dt>
                <dd className="font-mono font-medium text-[#1d1d1f] tabular-nums">
                  {project.areaSqm}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-[#6e6e73]">Completion</dt>
                <dd className="font-mono text-[#1d1d1f] tabular-nums">
                  {project.year} · {project.status}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-[#6e6e73]">Client</dt>
                <dd className="text-right text-[#1d1d1f]">{project.client}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-[#6e6e73]">Lead Partner</dt>
                <dd className="text-right text-[#1d1d1f]">{project.leadArchitect}</dd>
              </div>
              <div className="py-2.5">
                <dt className="text-[#6e6e73]">Structure</dt>
                <dd className="mt-1 text-[#1d1d1f]">{project.structuralSystem}</dd>
              </div>
              <div className="py-2.5">
                <dt className="text-[#6e6e73]">Sustainability</dt>
                <dd className="mt-1 text-[#1d1d1f]">{project.sustainability}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => onInquire(project.title)}
              className="mt-6 w-full rounded-xl bg-[#1d1d1f] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#B3141B] focus-visible:outline-2 focus-visible:outline-[#B3141B]"
            >
              Discuss a Similar Commission
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
