/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { BrandMark } from './components/BrandMark';
import { STUDIO_OFFICES } from './data/studioData';

export default function App() {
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

  return (
    <div className="flex min-h-[100dvh] flex-col bg-white text-[#1d1d1f]">
      {/* Minimal Apple-Style Header */}
      <header className="border-b border-black/[0.06] bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-6">
          <div className="flex items-center gap-2.5">
            <BrandMark className="h-8 w-8 shrink-0" />
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
              Global Architects
            </span>
          </div>

          <a
            href="mailto:info@globalarchitests.in"
            className="text-xs font-medium text-[#6e6e73] transition-colors hover:text-[#c81e1e]"
          >
            Contact
          </a>
        </div>
      </header>

      {/* Main Under Construction Stage */}
      <main className="flex flex-1 items-center justify-center px-6 py-16 sm:py-24">
        <div className="w-full max-w-2xl text-center">
          <div className="mx-auto mb-6 flex justify-center">
            <BrandMark className="h-16 w-16 shadow-xs ring-1 ring-black/[0.06]" />
          </div>

          <p className="text-[13px] font-medium tracking-wide text-[#c81e1e]">
            Global Architects
          </p>

          <h1 className="mt-2.5 text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#1d1d1f] [text-wrap:balance]">
            Site Under Construction
          </h1>

          <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-[#6e6e73]">
            Our new website is currently being crafted. For inquiries, please reach out directly
            using the details below.
          </p>

          {/* Clean Contact Surface */}
          <div className="mt-10 rounded-3xl bg-[#f5f5f7] p-6 text-left sm:p-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium text-[#6e6e73]">Email</p>
                <a
                  href="mailto:info@globalarchitests.in"
                  className="mt-1 inline-block text-sm font-medium text-[#1d1d1f] transition-colors hover:text-[#c81e1e]"
                >
                  info@globalarchitests.in
                </a>
              </div>

              <div>
                <p className="text-xs font-medium text-[#6e6e73]">Phone</p>
                <div className="mt-1 flex flex-col gap-0.5 font-mono text-sm font-medium text-[#1d1d1f] tabular-nums">
                  <a
                    href="tel:+919911882151"
                    className="w-fit transition-colors hover:text-[#c81e1e]"
                  >
                    +91 99118 82151
                  </a>
                  <a
                    href="tel:+919973982151"
                    className="w-fit transition-colors hover:text-[#c81e1e]"
                  >
                    +91 99739 82151
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 border-t border-black/[0.06] pt-6 sm:grid-cols-2">
              {STUDIO_OFFICES.map((office) => (
                <div key={office.label}>
                  <p className="text-[11px] font-medium uppercase tracking-wide text-[#c81e1e]">
                    {office.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#1d1d1f]">{office.city}</p>
                  <p className="mt-0.5 text-xs text-[#6e6e73]">{office.address}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-black/[0.06] bg-white py-6">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-2 px-6 text-xs text-[#86868b] sm:flex-row">
          <span>© 2026 Global Architects</span>
          <span>Delhi · Patna</span>
        </div>
      </footer>
    </div>
  );
}
