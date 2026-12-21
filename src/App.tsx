/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { BrandMark } from './components/BrandMark';
import { HeroBanner } from './components/HeroBanner';
import { InquirySection } from './components/InquirySection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { SelectedWorksSection } from './components/SelectedWorksSection';
import { ServicesSection } from './components/ServicesSection';
import {
  ArchitecturalProject,
  ENDORSEMENTS,
  HERO_PROJECT_ID,
  PROJECTS,
  STUDIO_METRICS,
} from './data/studioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ArchitecturalProject | null>(null);
  const [selectedSourceRect, setSelectedSourceRect] = useState<DOMRect | null>(null);
  const [prefilledSubject, setPrefilledSubject] = useState('');
  const [atelierImgFailed, setAtelierImgFailed] = useState(false);

  // Canonical & OG URL metadata sync
  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.setAttribute('content', canonicalUrl);
  }, []);

  const heroProject = useMemo(
    () => PROJECTS.find((p) => p.id === HERO_PROJECT_ID) ?? PROJECTS[0],
    []
  );

  const scrollToSection = useCallback((id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 56;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }, []);

  const handleSelectProject = useCallback(
    (project: ArchitecturalProject, sourceRect: DOMRect | null) => {
      setSelectedSourceRect(sourceRect);
      setSelectedProject(project);
    },
    []
  );

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    setSelectedSourceRect(null);
  }, []);

  const handleModalPrev = useCallback(() => {
    if (!selectedProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const prevIdx = (idx - 1 + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[prevIdx]);
  }, [selectedProject]);

  const handleModalNext = useCallback(() => {
    if (!selectedProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const nextIdx = (idx + 1) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIdx]);
  }, [selectedProject]);

  const handleInquireAboutProject = useCallback(
    (projectTitle: string) => {
      handleCloseProject();
      setPrefilledSubject(projectTitle);
      setTimeout(() => scrollToSection('contact'), 120);
    },
    [handleCloseProject, scrollToSection]
  );

  return (
    <div id="top" className="min-h-screen bg-white text-[#1d1d1f]">
      <Navbar onNavigate={scrollToSection} />

      <main>
        {/* 1. Full-Screen Apple-Minimal Architectural Hero Banner */}
        <HeroBanner
          project={heroProject}
          onExploreWorks={() => scrollToSection('projects')}
          onStartCommission={() => scrollToSection('contact')}
          onOpenFeatured={(proj) => handleSelectProject(proj, null)}
        />

        {/* Studio Metrics Band */}
        <section className="border-b border-black/[0.06] bg-white py-12 lg:py-14">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {STUDIO_METRICS.map((metric) => (
                <div key={metric.label}>
                  <p className="font-mono text-2xl font-semibold tracking-tight text-[#1d1d1f] tabular-nums sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#1d1d1f]">{metric.label}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#6e6e73]">{metric.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Selected Works (#f5f5f7) */}
        <SelectedWorksSection
          onSelectProject={handleSelectProject}
          onRequestMonograph={() =>
            handleInquireAboutProject('2026 Practice Monograph Request')
          }
        />

        {/* 3. Studio & Practice (#ffffff) */}
        <section id="practice" className="bg-white py-24 lg:py-28">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[#f5f5f7]">
                  {!atelierImgFailed ? (
                    <img
                      src="/src/assets/images/studio_architectural_atelier_1797489521950.jpg"
                      alt="Architects reviewing white physical scale models and structural drawings in the studio"
                      referrerPolicy="no-referrer"
                      onError={() => setAtelierImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-8 text-center">
                      <span className="text-lg font-medium text-[#6e6e73]">
                        Global Architects — Design Studio
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6">
                <p className="text-[13px] font-medium text-[#c81e1e]">The Studio</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#1d1d1f] sm:text-4xl [text-wrap:balance]">
                  Crafted in physical model. Validated by physics.
                </h2>
                <p className="mt-4 text-[15px] leading-[1.65] text-[#6e6e73]">
                  Founded in 2012, Global Architects brings together 84 architects, urbanists, and
                  facade engineers across four international studios. Every commission begins with
                  hand-cut scale models and passive microclimate modeling before structural
                  documentation begins.
                </p>

                <div className="mt-8 space-y-6 border-t border-black/[0.06] pt-6">
                  {ENDORSEMENTS.map((item) => (
                    <blockquote key={item.name} className="space-y-2">
                      <p className="text-[15px] leading-relaxed text-[#1d1d1f]">
                        “{item.quote}”
                      </p>
                      <footer className="flex flex-wrap items-center gap-2 text-xs text-[#6e6e73]">
                        <span className="font-semibold text-[#1d1d1f]">{item.name}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {item.role}, {item.organization}
                        </span>
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Services (#f5f5f7) */}
        <ServicesSection onInquireService={handleInquireAboutProject} />

        {/* 5. Commission & Consultation Form */}
        <InquirySection
          prefilledSubject={prefilledSubject}
          onClearPrefill={() => setPrefilledSubject('')}
        />
      </main>

      {/* 6. Quiet Apple-Style Footer */}
      <footer className="border-t border-black/[0.06] bg-[#f5f5f7] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
          <div className="flex items-center gap-2.5">
            <BrandMark className="h-7 w-7" />
            <span className="text-xs font-semibold text-[#1d1d1f]">Global Architects</span>
            <span className="text-xs text-[#86868b]">· Architecture &amp; Urbanism</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#6e6e73]">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="hover:text-[#1d1d1f]"
            >
              Works
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('practice')}
              className="hover:text-[#1d1d1f]"
            >
              Studio
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('services')}
              className="hover:text-[#1d1d1f]"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="hover:text-[#1d1d1f]"
            >
              Inquire
            </button>
            <span className="text-black/15">|</span>
            <span className="text-[#86868b]">© 2026 Global Architects</span>
          </div>
        </div>
      </footer>

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        sourceRect={selectedSourceRect}
        onClose={handleCloseProject}
        onPrev={handleModalPrev}
        onNext={handleModalNext}
        onInquire={handleInquireAboutProject}
      />
    </div>
  );
}
