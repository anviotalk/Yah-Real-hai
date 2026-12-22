/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BrandMark } from './components/BrandMark';
import { ConstructionWorkers } from './components/ConstructionWorkers';
import { STUDIO_OFFICES } from './data/studioData';

type CanvasMode = 'day' | 'blueprint';

const EMAIL = 'info@globalarchitests.in';
const PHONE_DISPLAY = '+91 99118 82151';
const PHONE_HREF = 'tel:+919911882151';

export default function App() {
  const [mode, setMode] = useState<CanvasMode>('day');
  const [boosted, setBoosted] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const isBlueprint = mode === 'blueprint';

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

  const handleCopy = (field: 'email' | 'phone', value: string) => {
    if (!navigator.clipboard) return;
    navigator.clipboard
      .writeText(value)
      .then(() => {
        setCopiedField(field);
        window.setTimeout(() => {
          setCopiedField((prev) => (prev === field ? null : prev));
        }, 1800);
      })
      .catch(() => {
        // Ignore clipboard errors in restricted frames
      });
  };

  return (
    <div
      className={`relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden transition-colors duration-500 ${
        isBlueprint ? 'bg-[#0b192c] text-white' : 'bg-white text-[#1d1d1f]'
      }`}
    >
      {/* Whisper-subtle drafting grid masked softly toward edges */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 transition-opacity duration-500 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_46%,black_30%,transparent_100%)] ${
          isBlueprint ? 'draft-grid-blueprint' : 'draft-grid-day'
        }`}
      />

      {/* Soft ambient breathing light */}
      <div
        aria-hidden="true"
        className={`ambient-glow pointer-events-none fixed top-1/2 left-1/2 h-[900px] w-[900px] ${
          isBlueprint
            ? 'bg-[radial-gradient(circle,rgba(239,68,68,0.09)_0%,transparent_60%)]'
            : 'bg-[radial-gradient(circle,rgba(200,30,30,0.04)_0%,transparent_60%)]'
        }`}
      />

      {/* Subtle Paper / Blueprint CAD View Toggle */}
      <div className="fixed top-5 right-5 z-20 sm:top-6 sm:right-6">
        <div
          role="group"
          aria-label="Canvas display mode"
          className={`inline-flex items-center rounded-full p-0.5 text-[11px] font-medium transition-colors duration-300 ${
            isBlueprint
              ? 'border border-white/15 bg-white/10 text-white/75 backdrop-blur-md'
              : 'border border-black/[0.06] bg-[#f5f5f7] text-[#6e6e73]'
          }`}
        >
          <button
            type="button"
            onClick={() => setMode('day')}
            className={`rounded-full px-3 py-1 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#c81e1e] ${
              !isBlueprint
                ? 'bg-white text-[#1d1d1f] shadow-xs'
                : 'hover:text-white'
            }`}
          >
            Paper
          </button>
          <button
            type="button"
            onClick={() => setMode('blueprint')}
            className={`rounded-full px-3 py-1 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#ef4444] ${
              isBlueprint
                ? 'bg-[#ef4444] text-white shadow-xs'
                : 'hover:text-[#1d1d1f]'
            }`}
          >
            Blueprint
          </button>
        </div>
      </div>

      <main className="content-rise relative z-10 w-full max-w-3xl px-6 py-16 text-center sm:py-18">
        {/* Centered Brand Mark & Two-Tone Title */}
        <div className="mx-auto mb-4 flex justify-center">
          <BrandMark className={`h-12 w-12 ${isBlueprint ? 'ring-1 ring-white/25' : ''}`} />
        </div>

        <h1 className="text-[clamp(1.75rem,4.5vw,2.65rem)] font-semibold leading-[1.06] tracking-[-0.035em]">
          Global{' '}
          <span className={isBlueprint ? 'text-[#93c5fd]' : 'text-[#86868b]'}>Architects</span>
        </h1>

        {/* Interactive Animated Red Construction Scene */}
        <div className="mt-4 sm:mt-6">
          <ConstructionWorkers
            blueprint={isBlueprint}
            boosted={boosted}
            onToggleBoost={() => setBoosted((prev) => !prev)}
          />
        </div>

        {/* Clean Under Construction Status + Drafting Hairline */}
        <p
          className={`mt-1 text-[clamp(1.1rem,2.2vw,1.35rem)] font-medium tracking-[-0.015em] ${
            isBlueprint ? 'text-[#f87171]' : 'text-[#c81e1e]'
          }`}
        >
          Under Construction
        </p>

        <div
          aria-hidden="true"
          className={`mx-auto mt-3 h-[2px] w-28 overflow-hidden rounded-full ${
            isBlueprint ? 'bg-white/15' : 'bg-black/[0.08]'
          }`}
        >
          <div
            className={`hairline-draft-runner h-full w-1/2 rounded-full ${
              isBlueprint ? 'bg-[#ef4444]' : 'bg-[#c81e1e]'
            }`}
          />
        </div>

        <button
          type="button"
          onClick={() => setBoosted((prev) => !prev)}
          className={`mt-3 text-[11px] font-normal tracking-wide transition-colors ${
            isBlueprint
              ? 'text-white/50 hover:text-white/80'
              : 'text-[#86868b] hover:text-[#1d1d1f]'
          }`}
        >
          {boosted ? 'Speed: 2× · Tap to slow down' : 'Tap the crew to speed up'}
        </button>

        {/* Quiet Minimal Contact Info with One-Click Copy */}
        <div
          className={`mx-auto mt-10 max-w-lg border-t pt-7 text-center transition-colors duration-300 ${
            isBlueprint ? 'border-white/12' : 'border-black/[0.06]'
          }`}
        >
          <div className="flex flex-col items-center justify-center gap-3 text-sm sm:flex-row sm:gap-7">
            <div className="inline-flex items-center gap-1.5">
              <a
                href={`mailto:${EMAIL}`}
                className={`font-normal transition-colors ${
                  isBlueprint ? 'text-white hover:text-[#f87171]' : 'text-[#1d1d1f] hover:text-[#c81e1e]'
                }`}
              >
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={() => handleCopy('email', EMAIL)}
                aria-label="Copy email address"
                className={`inline-flex h-6 w-6 items-center justify-center rounded-md transition-colors ${
                  isBlueprint
                    ? 'text-white/50 hover:bg-white/10 hover:text-white'
                    : 'text-[#86868b] hover:bg-black/[0.05] hover:text-[#1d1d1f]'
                }`}
              >
                {copiedField === 'email' ? (
                  <Check className="h-3.5 w-3.5 text-[#ef4444]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3 w-3" aria-hidden="true" />
                )}
              </button>
            </div>

            <span
              className={`hidden h-3 w-px sm:inline-block ${
                isBlueprint ? 'bg-white/20' : 'bg-black/15'
              }`}
              aria-hidden="true"
            />

            <div className="inline-flex items-center gap-1.5">
              <a
                href={PHONE_HREF}
                className={`font-mono text-[13px] font-normal tabular-nums transition-colors ${
                  isBlueprint ? 'text-white hover:text-[#f87171]' : 'text-[#1d1d1f] hover:text-[#c81e1e]'
                }`}
              >
                {PHONE_DISPLAY}
              </a>
              <button
                type="button"
                onClick={() => handleCopy('phone', PHONE_DISPLAY)}
                aria-label="Copy phone number"
                className={`inline-flex h-6 w-6 items-center justify-center rounded-md transition-colors ${
                  isBlueprint
                    ? 'text-white/50 hover:bg-white/10 hover:text-white'
                    : 'text-[#86868b] hover:bg-black/[0.05] hover:text-[#1d1d1f]'
                }`}
              >
                {copiedField === 'phone' ? (
                  <Check className="h-3.5 w-3.5 text-[#ef4444]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3 w-3" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {STUDIO_OFFICES.map((office) => (
              <div key={office.city}>
                <p
                  className={`text-[11px] font-medium uppercase tracking-[0.06em] ${
                    isBlueprint ? 'text-[#f87171]' : 'text-[#c81e1e]'
                  }`}
                >
                  {office.label}
                </p>
                <p className="mt-1 text-sm font-medium">{office.city}</p>
                <p
                  className={`mt-0.5 text-xs ${
                    isBlueprint ? 'text-white/65' : 'text-[#6e6e73]'
                  }`}
                >
                  {office.address}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer
        className={`relative z-10 w-full pb-6 text-center text-[11.5px] tracking-[-0.01em] ${
          isBlueprint ? 'text-white/45' : 'text-[#86868b]'
        }`}
      >
        © Global Architects
      </footer>
    </div>
  );
}
