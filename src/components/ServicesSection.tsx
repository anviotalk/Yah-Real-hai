import { ChevronDown, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { SERVICES } from '../data/studioData';

interface ServicesSectionProps {
  onInquireService: (serviceTitle: string) => void;
}

export function ServicesSection({ onInquireService }: ServicesSectionProps) {
  const [openService, setOpenService] = useState<string>('01');

  return (
    <section id="services" className="bg-[#f5f5f7] py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[13px] font-medium text-[#c81e1e]">Services</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#1d1d1f] sm:text-4xl [text-wrap:balance]">
              End-to-end architectural services.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#6e6e73]">
              Architecture, urban planning, structural facade engineering, interior curation,
              and turnkey site supervision under one integrated practice.
            </p>

            <div className="mt-8 rounded-2xl bg-white p-5">
              <p className="text-xs font-medium text-[#6e6e73]">Delivery Standard</p>
              <p className="mt-1 text-sm font-semibold text-[#1d1d1f]">
                RIBA Stages 0–7 · Single Point of Accountability
              </p>
              <button
                type="button"
                onClick={() => onInquireService('Full-Scope Architectural Services')}
                className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#c81e1e] transition-colors hover:text-[#991b1b] focus-visible:outline-2 focus-visible:outline-[#c81e1e]"
              >
                Request a Service Proposal
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="divide-y divide-black/[0.06] rounded-3xl bg-white px-6 sm:px-8 lg:col-span-8">
            {SERVICES.map((service) => {
              const isOpen = openService === service.number;
              return (
                <div key={service.number}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenService(isOpen ? '' : service.number)}
                    className="flex w-full items-center justify-between gap-4 py-6 text-left focus-visible:outline-2 focus-visible:outline-[#c81e1e]"
                  >
                    <div className="flex flex-wrap items-baseline gap-3 sm:gap-5">
                      <span className="font-mono text-xs font-medium text-[#c81e1e] tabular-nums">
                        {service.number}
                      </span>
                      <span className="text-base font-semibold tracking-[-0.015em] text-[#1d1d1f] sm:text-lg">
                        {service.title}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-4">
                      <span className="hidden font-mono text-xs text-[#86868b] tabular-nums sm:inline">
                        {service.duration}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 text-[#86868b] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#c81e1e]' : ''
                        }`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="pb-6 pl-0 sm:pl-9">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6e6e73]">
                        <span>{service.scope}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          Cycle: {service.duration}
                        </span>
                      </div>
                      <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#6e6e73]">
                        {service.description}
                      </p>
                      <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="rounded-xl bg-[#f5f5f7] px-3.5 py-2.5 text-xs font-medium text-[#1d1d1f]"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4">
                        <button
                          type="button"
                          onClick={() => onInquireService(service.title)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#c81e1e] transition-colors hover:text-[#991b1b] focus-visible:outline-2 focus-visible:outline-[#c81e1e]"
                        >
                          Inquire about {service.title}
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
