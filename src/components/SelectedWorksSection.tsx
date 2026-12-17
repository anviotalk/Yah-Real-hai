import { ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ArchitecturalProject, PROJECTS, ProjectCategory } from '../data/studioData';
import { BrandMark } from './BrandMark';
import { ProjectCard } from './ProjectCard';

type FilterOption = 'All' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = ['All', 'Cultural', 'Commercial', 'Residential', 'Urbanism'];

interface SelectedWorksSectionProps {
  onSelectProject: (project: ArchitecturalProject, sourceRect: DOMRect | null) => void;
  onRequestMonograph: () => void;
}

export function SelectedWorksSection({
  onSelectProject,
  onRequestMonograph,
}: SelectedWorksSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="bg-[#f5f5f7] py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[13px] font-medium text-[#c81e1e]">Selected Works</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#1d1d1f] sm:text-4xl">
              Built &amp; Active Architecture
            </h2>
          </div>

          {/* Clean Apple-style segmented filter controls */}
          <div
            role="tablist"
            aria-label="Filter projects by typology"
            className="inline-flex flex-wrap items-center gap-1 rounded-full bg-black/[0.05] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(option)}
                  className={`min-h-[34px] rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#c81e1e] ${
                    active
                      ? 'bg-[#1d1d1f] text-white shadow-xs'
                      : 'text-[#6e6e73] hover:text-[#1d1d1f]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Bento Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const variant =
              activeFilter === 'All' && index === 0
                ? 'large'
                : activeFilter === 'All' && index === 1
                  ? 'tall'
                  : 'standard';

            return (
              <ProjectCard
                key={project.id}
                project={project}
                variant={variant}
                onSelect={onSelectProject}
              />
            );
          })}

          {activeFilter === 'All' && (
            <div className="flex flex-col justify-between rounded-3xl bg-[#1d1d1f] p-7 text-white">
              <div>
                <div className="flex items-center justify-between text-xs text-[#86868b]">
                  <span className="font-mono">MONOGRAPH · 2026</span>
                  <BrandMark className="h-8 w-8 p-0.5" />
                </div>
                <h3 className="mt-8 text-2xl font-semibold leading-snug tracking-[-0.02em] text-white">
                  Every line must earn its shadow before it earns its ornament.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#a1a1a6]">
                  Request our 2026 architectural monograph with wall sections, daylight studies,
                  and embodied carbon benchmarks.
                </p>
              </div>

              <div className="mt-8 pt-4">
                <button
                  type="button"
                  onClick={onRequestMonograph}
                  className="inline-flex min-h-[40px] items-center gap-1 text-sm font-medium text-white transition-colors hover:text-[#ef4444]"
                >
                  Request Monograph
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
