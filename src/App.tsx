/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';

export default function App() {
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
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[var(--bg)] text-[var(--text)]">
      {/* Very soft ambient light */}
      <div className="ambient-glow" aria-hidden="true" />

      <main className="rise-in relative z-[2] p-6 text-center sm:p-8">
        {/* Minimal architectural mark with 3 animated vector workers */}
        <svg
          className="architect-mark mx-auto mb-[2.2rem] block h-[88px] w-[228px] max-w-full"
          viewBox="0 0 184 68"
          role="img"
          aria-label="Global Architects emblem with three vector workers: one working, one telling him about the third worker walking back and forth"
        >
          {/* Ground baseline */}
          <line className="linework" x1="6" y1="58" x2="178" y2="58" />

          {/* Architectural mark (left side) */}
          <rect className="linework" x="12" y="32" width="11" height="26" rx="0.6" />
          <rect className="linework" x="33" y="20" width="11" height="38" rx="0.6" />
          <line className="linework" x1="28" y1="40" x2="28" y2="58" />
          <line className="linework" x1="24" y1="40" x2="32" y2="40" />
          <circle className="fill-primary" cx="28" cy="16" r="1.6" />

          {/* Scaffold / structural block being worked on */}
          <rect className="fill-soft" x="51" y="45" width="13" height="13" rx="0.6" />
          <line className="linework" x1="51" y1="51.5" x2="64" y2="51.5" />

          {/* Impact lines on hammer strike */}
          <g className="tap-sparks">
            <line className="linework" x1="57" y1="40" x2="54" y2="36.5" />
            <line className="linework" x1="60" y1="39.5" x2="60" y2="35.5" />
            <line className="linework" x1="63" y1="40.5" x2="66" y2="37.5" />
          </g>

          {/* Animated vector worker 1 (hammering) */}
          <g className="worker-body">
            {/* Hard hat / safety helmet */}
            <path className="fill-soft" d="M74.5 29 C74.5 24.8, 83.5 24.8, 83.5 29 Z" />
            <line className="linework" x1="72.5" y1="29.5" x2="85" y2="29.5" />

            {/* Head */}
            <circle className="linework" cx="79" cy="33" r="3.4" />

            {/* Torso */}
            <path className="linework" d="M79 36.5 L79 47" />
            {/* Support arm resting */}
            <path className="linework" d="M79 39 L84 43.5 L82.5 47" />

            {/* Legs & boots */}
            <path className="linework" d="M79 47 L74.5 58" />
            <path className="linework" d="M79 47 L83.5 58" />
            <line className="linework" x1="72.5" y1="58" x2="75.5" y2="58" />
            <line className="linework" x1="83" y1="58" x2="86" y2="58" />

            {/* Animated working arm holding hammer (pivots at shoulder 78.5, 39) */}
            <g transform="translate(78.5, 39)">
              <g className="worker-arm">
                {/* Upper & forearm reaching left toward block */}
                <path className="linework" d="M0 0 L-8 2.5 L-14 0.5" />
                {/* Hammer handle */}
                <line className="linework" x1="-14" y1="0.5" x2="-19" y2="4.5" />
                {/* Hammer head */}
                <rect
                  className="fill-primary"
                  x="-22"
                  y="2.5"
                  width="4.6"
                  height="2.6"
                  rx="0.5"
                  transform="rotate(-38 -19.7 3.8)"
                />
              </g>
            </g>
          </g>

          {/* Animated vector worker 3 (telling worker 1 that worker 2 is going & coming) */}
          <g>
            {/* Minimalist speech bubble showing back-and-forth movement */}
            <path
              className="fill-soft"
              d="M88 10 H105 A2 2 0 0 1 107 12 V19 A2 2 0 0 1 105 21 H99 L97 24 L95.5 21 H88 A2 2 0 0 1 86 19 V12 A2 2 0 0 1 88 10 Z"
            />
            {/* Arrow right (going) */}
            <g className="bubble-right">
              <line className="linework" x1="90.5" y1="14" x2="102" y2="14" />
              <path className="linework" d="M99.8 12.2 L102.2 14 L99.8 15.8" />
            </g>
            {/* Arrow left (coming) */}
            <g className="bubble-left">
              <line className="linework" x1="102" y1="17.5" x2="90.5" y2="17.5" />
              <path className="linework" d="M92.7 15.7 L90.3 17.5 L92.7 19.3" />
            </g>

            {/* Head & helmet nodding while speaking to worker 1 */}
            <g className="advisor-head">
              <path className="fill-soft" d="M94.5 29 C94.5 24.8, 103.5 24.8, 103.5 29 Z" />
              <line className="linework" x1="92.5" y1="29.5" x2="104.5" y2="29.5" />
              <circle className="linework" cx="99" cy="33" r="3.4" />
            </g>

            {/* Torso */}
            <path className="linework" d="M99 36.5 L99 47" />

            {/* Legs & boots facing worker 1 */}
            <path className="linework" d="M99 47 L95.5 58" />
            <path className="linework" d="M99 47 L102.5 58" />
            <line className="linework" x1="93.2" y1="58" x2="96" y2="58" />
            <line className="linework" x1="100.2" y1="58" x2="103" y2="58" />

            {/* Left arm gesturing toward worker 1 in conversation */}
            <g transform="translate(98.5, 39.5)">
              <g className="advisor-talk">
                <path className="linework" d="M0 0 L-5.5 2.5 L-8.5 0" />
              </g>
            </g>

            {/* Right arm pointing toward worker 2 walking back & forth */}
            <g transform="translate(99.5, 39.5)">
              <g className="advisor-point">
                <path className="linework" d="M0 0 L7 -1 L12 -2" />
                <circle className="fill-primary" cx="12.5" cy="-2.1" r="0.9" />
              </g>
            </g>
          </g>

          {/* Animated vector worker 2 (walking back and forth naturally) */}
          <g transform="translate(124, 58)">
            <g className="walker-track">
              <g className="walker-flip">
                <g className="walker-bob">
                  {/* Back arm */}
                  <g transform="translate(0, -19)">
                    <g className="walker-arm-b">
                      <path className="linework" d="M0 0 L0.5 5 L2 8" />
                    </g>
                  </g>

                  {/* Back leg */}
                  <g transform="translate(0, -11)">
                    <g className="walker-leg-b">
                      <path className="linework" d="M0 0 L0 11 L2.8 11" />
                    </g>
                  </g>

                  {/* Hard hat / safety helmet (brim points forward +x) */}
                  <path className="fill-soft" d="M-4.5 -29 C-4.5 -33.2, 4.5 -33.2, 4.5 -29 Z" />
                  <line className="linework" x1="-5.5" y1="-28.5" x2="6.5" y2="-28.5" />

                  {/* Head */}
                  <circle className="linework" cx="0" cy="-25" r="3.4" />

                  {/* Torso */}
                  <path className="linework" d="M0 -21.5 L0 -11" />

                  {/* Front leg */}
                  <g transform="translate(0, -11)">
                    <g className="walker-leg-a">
                      <path className="linework" d="M0 0 L0 11 L2.8 11" />
                    </g>
                  </g>

                  {/* Front arm */}
                  <g transform="translate(0, -19)">
                    <g className="walker-arm-a">
                      <path className="linework" d="M0 0 L0.8 5 L2.5 8" />
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </svg>

        <h1 className="mb-[0.6rem] text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-[var(--text)] [text-wrap:balance]">
          Global <span className="text-[var(--muted)]">Architects</span>
        </h1>
        <p className="text-[clamp(1rem,2vw,1.2rem)] font-normal tracking-[-0.01em] text-[var(--muted)]">
          Site is under construction
        </p>
      </main>

      <footer className="absolute right-0 bottom-[18px] left-0 z-[2] text-center text-[0.72rem] tracking-[-0.01em] text-[var(--muted)] min-[481px]:bottom-[28px]">
        © Global Architects
      </footer>
    </div>
  );
}
