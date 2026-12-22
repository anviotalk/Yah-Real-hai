interface ConstructionWorkersProps {
  blueprint?: boolean;
  boosted?: boolean;
  onToggleBoost?: () => void;
}

/**
 * Animated red-accent Apple-minimal construction scene with architectural flair:
 * - Subtle swaying tower crane silhouette & self-drafting building elevation wireframe
 * - All three red workers stay in place and work continuously together
 * - Supports Paper (white) and Blueprint (CAD navy) modes plus click-to-boost pace.
 */
export function ConstructionWorkers({
  blueprint = false,
  boosted = false,
  onToggleBoost,
}: ConstructionWorkersProps) {
  const groundMain = blueprint ? 'rgba(148, 197, 255, 0.16)' : '#e5e5ea';
  const groundSoft = blueprint ? 'rgba(148, 197, 255, 0.09)' : '#ececf0';
  const blueprintStroke = blueprint ? 'rgba(186, 224, 255, 0.28)' : 'rgba(29, 29, 31, 0.09)';
  const blueprintAccentStroke = blueprint ? 'rgba(239, 68, 68, 0.45)' : 'rgba(200, 30, 30, 0.16)';
  const legFrameA = blueprint ? '#cbd5e1' : '#d4d4d8';
  const legFrameB = blueprint ? '#94a3b8' : '#a1a1aa';
  const dustColor = blueprint ? 'rgba(226, 232, 240, 0.35)' : '#e4e4e7';
  const soilColor = blueprint ? '#1e293b' : '#27272a';
  const hoseColor = blueprint ? '#94a3b8' : '#27272a';

  return (
    <div
      className={`mx-auto w-full max-w-[640px] select-none ${boosted ? 'workers-boosted' : ''}`}
      role="img"
      aria-label="Animated construction workers in red sweeping, operating a jackhammer, and shoveling together"
    >
      <svg
        viewBox="0 0 640 228"
        onClick={onToggleBoost}
        className="h-auto w-full cursor-pointer overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="barricade-top-rail">
            <rect x="373" y="128" width="66" height="12" rx="2" />
          </clipPath>
          <clipPath id="barricade-mid-rail">
            <rect x="373" y="149" width="66" height="12" rx="2" />
          </clipPath>
        </defs>

        {/* ================================================================ */}
        {/* BACKGROUND ARCHITECTURAL ELEVATION WIREFRAME (SELF-DRAFTING)     */}
        {/* ================================================================ */}
        <g
          fill="none"
          stroke={blueprintStroke}
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="48" y1="190" x2="592" y2="190" />
          <line x1="72" y1="186" x2="72" y2="194" />
          <line x1="568" y1="186" x2="568" y2="194" />

          <path
            d="M214 190 L214 58 L286 58 L286 38 L378 38 L378 88 L434 88 L434 190"
            className="bp-draw-slow"
            strokeDasharray="600"
          />
          <line x1="214" y1="90" x2="378" y2="90" strokeDasharray="3 4" />
          <line x1="214" y1="122" x2="434" y2="122" strokeDasharray="3 4" />
          <line x1="214" y1="154" x2="434" y2="154" strokeDasharray="3 4" />
          <line x1="250" y1="58" x2="250" y2="190" strokeDasharray="2 4" />
          <line x1="332" y1="38" x2="332" y2="190" strokeDasharray="2 4" />
          <line x1="406" y1="88" x2="406" y2="190" strokeDasharray="2 4" />
          <line
            x1="280"
            y1="28"
            x2="384"
            y2="28"
            stroke={blueprintAccentStroke}
            strokeDasharray="4 3"
          />
          <circle cx="286" cy="28" r="2" fill={blueprint ? '#ef4444' : '#c81e1e'} opacity="0.55" />
          <circle cx="378" cy="28" r="2" fill={blueprint ? '#ef4444' : '#c81e1e'} opacity="0.55" />

          <g opacity={blueprint ? 0.55 : 0.45}>
            <line x1="518" y1="190" x2="518" y2="30" strokeWidth="1.4" />
            <line x1="526" y1="190" x2="526" y2="30" strokeWidth="1.4" />
            <path d="M518 66 L526 54 M526 66 L518 54 M518 90 L526 78 M526 90 L518 78 M518 114 L526 102" />
            <line x1="448" y1="34" x2="554" y2="34" strokeWidth="1.6" />
            <line x1="522" y1="16" x2="454" y2="34" stroke={blueprintAccentStroke} />
            <line x1="522" y1="16" x2="550" y2="34" stroke={blueprintAccentStroke} />
            <rect
              x="542"
              y="34"
              width="12"
              height="7"
              rx="1"
              fill={blueprint ? 'rgba(239,68,68,0.25)' : 'rgba(200,30,30,0.12)'}
            />

            <g className="crane-sway">
              <line x1="472" y1="34" x2="472" y2="66" strokeWidth="1.1" />
              <line x1="472" y1="66" x2="462" y2="74" strokeWidth="1" />
              <line x1="472" y1="66" x2="482" y2="74" strokeWidth="1" />
              <rect
                x="456"
                y="74"
                width="32"
                height="4.5"
                rx="1"
                fill={blueprint ? '#ef4444' : '#c81e1e'}
                fillOpacity={blueprint ? 0.72 : 0.4}
                stroke="none"
              />
            </g>
          </g>
        </g>

        {/* Ground shadows */}
        <path d="M68 189 L154 180 L192 193 L106 202 Z" fill={groundSoft} />
        <ellipse cx="342" cy="190" rx="112" ry="9" fill={groundMain} />
        <path d="M442 191 Q464 184 486 191 L488 194 L440 194 Z" fill={soilColor} />

        {/* Air hose curling from jackhammer behind barricade */}
        <path
          d="M320 146 C324 162, 344 170, 360 162 C372 156, 378 178, 396 187"
          fill="none"
          stroke={hoseColor}
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* ================================================================ */}
        {/* 1. LEFT WORKER — SWEEPER                                         */}
        {/* ================================================================ */}
        <g transform="translate(0, 14)">
          <g className="leaf-float-1">
            <path d="M138 112 C142 106, 148 109, 144 115 C140 118, 136 115, 138 112 Z" fill="#dc2626" />
          </g>
          <g className="leaf-float-2">
            <path d="M150 124 C155 119, 160 123, 155 129 C151 131, 148 127, 150 124 Z" fill="#f87171" />
          </g>
          <g className="leaf-float-3">
            <path d="M144 139 C149 135, 154 140, 149 144 C145 146, 142 142, 144 139 Z" fill="#ef4444" />
          </g>
          <g className="leaf-float-4">
            <rect x="158" y="106" width="6" height="8" rx="1.5" transform="rotate(24 161 110)" fill="#fca5a5" />
          </g>
          <g className="leaf-float-5">
            <path d="M166 135 C170 130, 175 133, 171 139 C167 141, 164 138, 166 135 Z" fill="#dc2626" />
          </g>

          <ellipse cx="94" cy="176" rx="5" ry="2.2" fill="#dc2626" transform="rotate(-12 94 176)" />
          <ellipse cx="128" cy="182" rx="5.5" ry="2.3" fill="#f87171" transform="rotate(15 128 182)" />
          <ellipse cx="166" cy="181" rx="6" ry="2.4" fill="#ef4444" transform="rotate(-8 166 181)" />
          <ellipse cx="182" cy="175" rx="4.5" ry="2" fill="#b91c1c" transform="rotate(10 182 175)" />
          <ellipse cx="195" cy="178" rx="4" ry="1.8" fill="#fca5a5" transform="rotate(-18 195 178)" />

          <path d="M104 166 L114 166 L114 173 Q114 176 110 176 L101 176 Q99 173 104 170 Z" fill={blueprint ? '#e2e8f0' : '#27272a'} />
          <path d="M119 166 L129 166 L129 173 Q129 176 125 176 L116 176 Q114 173 119 170 Z" fill={blueprint ? '#e2e8f0' : '#27272a'} />

          <path d="M105 125 L128 125 L130 168 L119 168 L116 140 L113 168 L103 168 Z" fill="#dc2626" />
          <rect x="103" y="164" width="10" height="3" fill="#991b1b" />
          <rect x="119" y="164" width="11" height="3" fill="#991b1b" />
          <path d="M105 90 Q117 85 129 90 L132 126 L102 126 Z" fill="#ef4444" />
          <line x1="103" y1="125" x2="131" y2="125" stroke="#991b1b" strokeWidth="2.5" />
          <rect x="107" y="102" width="7" height="8" rx="1" fill="none" stroke="#fecaca" strokeWidth="1.2" />

          <path d="M107 94 Q95 104 92 115" fill="none" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />

          <g className="worker-head-nod">
            <circle cx="119" cy="79" r="11" fill="#fde2d2" />
            <path d="M108 77 Q110 66 122 68 Q128 70 128 76 Q120 74 114 81 Z" fill="#1d1d1f" />
            <circle cx="122" cy="80" r="1.2" fill="#1d1d1f" />
            <circle cx="127" cy="80" r="1.1" fill="#1d1d1f" />
            <path d="M122 84 Q124 86 126 84" fill="none" stroke="#b91c1c" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M108 74 Q112 60 124 61 Q133 62 134 73 Z" fill="#c81e1e" />
            <path d="M106 73 L135 72 Q137 74 134 75 L107 76 Q104 75 106 73 Z" fill="#991b1b" />
            <path d="M118 63 Q125 63 128 69" fill="none" stroke="#fca5a5" strokeWidth="1.6" strokeLinecap="round" />
          </g>

          <g className="worker-sweep-arm">
            <line x1="88" y1="95" x2="139" y2="162" stroke="#991b1b" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M129 160 L147 156 L158 179 L126 181 Z" fill="#52525b" />
            <line x1="133" y1="160" x2="131" y2="180" stroke="#3f3f46" strokeWidth="1.1" />
            <line x1="138" y1="159" x2="139" y2="180" stroke="#3f3f46" strokeWidth="1.1" />
            <line x1="143" y1="158" x2="147" y2="180" stroke="#3f3f46" strokeWidth="1.1" />
            <line x1="147" y1="157" x2="153" y2="179" stroke="#3f3f46" strokeWidth="1.1" />
            <path d="M127 158 L149 154 L150 159 L128 163 Z" fill="#c81e1e" />
            <circle cx="91" cy="99" r="4.2" fill="#fde2d2" />
            <path d="M125 94 Q129 109 114 122" fill="none" stroke="#ef4444" strokeWidth="8.5" strokeLinecap="round" />
            <circle cx="112" cy="124" r="4.2" fill="#fde2d2" />
          </g>
        </g>

        {/* Traffic cone */}
        <g transform="translate(0, 14)">
          <path d="M214 176 L221 169 L251 169 L258 176 Z" fill="#991b1b" />
          <path d="M222 171 L232 132 L240 132 L250 171 Z" fill="#dc2626" />
          <path d="M229.5 144 L242.5 144 L244.8 152 L227.2 152 Z" fill="#ffffff" />
          <path d="M225.2 159 L246.8 159 L248.6 166 L223.4 166 Z" fill="#ffffff" />
          <ellipse cx="236" cy="132" rx="4" ry="1.4" fill="#ef4444" />
        </g>

        {/* ================================================================ */}
        {/* 2. CENTER WORKER — JACKHAMMER OPERATOR                           */}
        {/* ================================================================ */}
        <g transform="translate(0, 14)">
          <g className="dust-puff-left">
            <path d="M276 176 Q272 162 284 164 Q289 156 297 166 Q304 162 304 176 Z" fill={dustColor} />
          </g>
          <g className="dust-puff-right">
            <path d="M308 176 Q312 162 322 166 Q328 160 335 170 Q340 168 339 176 Z" fill={dustColor} />
          </g>

          <path d="M311 165 L324 165 L325 172 Q324 176 319 176 L307 176 Q305 172 311 168 Z" fill="#b91c1c" />
          <path d="M328 165 L340 165 L342 172 Q341 176 335 176 L324 176 Q323 172 328 168 Z" fill="#dc2626" />

          <path d="M312 122 L338 122 L341 166 L328 166 L324 139 L322 166 L310 166 Z" fill={blueprint ? '#64748b' : '#3f3f46'} />
          <path d="M312 122 L326 122 L322 166 L310 166 Z" fill="#52525b" opacity="0.45" />

          <g className="worker-jack-body">
            <path d="M310 86 Q325 81 339 87 L339 124 L310 124 Z" fill="#f4f4f5" />
            <path d="M311 87 L321 86 L320 123 L310 123 Z" fill="#dc2626" />
            <path d="M329 86 L338 87 L339 123 L329 123 Z" fill="#dc2626" />
            <rect x="310.5" y="109" width="28.5" height="3.2" fill="#ffffff" />
            <rect x="310.5" y="116" width="28.5" height="3.2" fill="#ffffff" />
            <rect x="313" y="88" width="3" height="22" fill="#ffffff" opacity="0.9" />
            <rect x="331" y="88" width="3" height="22" fill="#ffffff" opacity="0.9" />

            <path d="M313 92 Q299 102 296 112" fill="none" stroke="#fde2d2" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M313 92 Q306 98 302 103" fill="none" stroke="#f4f4f5" strokeWidth="9.5" strokeLinecap="round" />

            <circle cx="321" cy="74" r="11" fill="#fde2d2" />
            <path d="M318 68 Q329 66 332 76 Q329 82 325 82 L322 76 Z" fill="#52525b" opacity="0.18" />
            <rect x="311" y="72" width="11" height="5" rx="1.5" fill="none" stroke="#991b1b" strokeWidth="1.2" />
            <circle cx="327" cy="74" r="3.4" fill="#c81e1e" />
            <path d="M312 79 Q314 81 317 79" fill="none" stroke="#991b1b" strokeWidth="1.1" strokeLinecap="round" />
            <path d="M308 70 Q311 54 323 54 Q334 55 335 70 Z" fill="#c81e1e" />
            <path d="M305 69 L336 68 Q338 70 335 71 L306 72 Q303 71 305 69 Z" fill="#991b1b" />
            <path d="M316 57 Q324 56 327 64" fill="none" stroke="#fca5a5" strokeWidth="1.6" strokeLinecap="round" />

            <path d="M335 92 Q335 107 319 113" fill="none" stroke="#fde2d2" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M335 92 Q335 100 330 105" fill="none" stroke="#f4f4f5" strokeWidth="9.5" strokeLinecap="round" />

            <g className="worker-jackhammer">
              <rect x="292" y="109" width="32" height="5" rx="2.5" fill="#d4d4d8" />
              <circle cx="295" cy="111.5" r="3.8" fill="#ffffff" stroke="#d4d4d8" strokeWidth="1" />
              <circle cx="318" cy="111.5" r="3.8" fill="#ffffff" stroke="#d4d4d8" strokeWidth="1" />
              <rect x="299" y="113" width="17" height="24" rx="5" fill="#dc2626" />
              <rect x="303" y="116" width="9" height="18" rx="2.5" fill="#ef4444" />
              <rect x="303.5" y="137" width="8" height="20" rx="2" fill={blueprint ? '#cbd5e1' : '#3f3f46'} />
              <path d="M305.5 157 L309.5 157 L307.5 176 Z" fill={blueprint ? '#e2e8f0' : '#52525b'} />
            </g>
          </g>
        </g>

        {/* Striped Barricade */}
        <g transform="translate(0, 14)">
          <path d="M379 108 L385 108 L377 175 L371 175 Z" fill={legFrameA} />
          <path d="M385 108 L390 108 L398 175 L392 175 Z" fill={legFrameB} />
          <path d="M424 108 L430 108 L422 175 L416 175 Z" fill={legFrameA} />
          <path d="M430 108 L435 108 L443 175 L437 175 Z" fill={legFrameB} />

          <g className="beacon-pulse">
            <circle cx="384" cy="105" r="9" fill="#ef4444" opacity="0.28" />
          </g>
          <circle cx="384" cy="105" r="4.8" fill="#dc2626" />
          <circle cx="384" cy="105" r="2.2" fill="#fecaca" />

          <g className="beacon-pulse-alt">
            <circle cx="429" cy="105" r="9" fill="#ef4444" opacity="0.28" />
          </g>
          <circle cx="429" cy="105" r="4.8" fill="#dc2626" />
          <circle cx="429" cy="105" r="2.2" fill="#fecaca" />

          <rect x="373" y="114" width="66" height="12" rx="2" fill="#ffffff" stroke="#e4e4e7" strokeWidth="1" />
          <g clipPath="url(#barricade-top-rail)" transform="translate(0, -14)">
            <path d="M368 142 L380 126 L388 126 L376 142 Z" fill="#dc2626" />
            <path d="M384 142 L396 126 L404 126 L392 142 Z" fill="#dc2626" />
            <path d="M400 142 L412 126 L420 126 L408 142 Z" fill="#dc2626" />
            <path d="M416 142 L428 126 L436 126 L424 142 Z" fill="#dc2626" />
            <path d="M432 142 L444 126 L452 126 L440 142 Z" fill="#dc2626" />
          </g>

          <rect x="373" y="135" width="66" height="12" rx="2" fill="#ffffff" stroke="#e4e4e7" strokeWidth="1" />
          <g clipPath="url(#barricade-mid-rail)" transform="translate(0, -14)">
            <path d="M368 163 L380 147 L388 147 L376 163 Z" fill="#dc2626" />
            <path d="M384 163 L396 147 L404 147 L392 163 Z" fill="#dc2626" />
            <path d="M400 163 L412 147 L420 147 L408 163 Z" fill="#dc2626" />
            <path d="M416 163 L428 147 L436 147 L424 163 Z" fill="#dc2626" />
            <path d="M432 163 L444 147 L452 147 L440 163 Z" fill="#dc2626" />
          </g>
        </g>

        {/* ================================================================ */}
        {/* 3. RIGHT WORKER — SHOVELER                                       */}
        {/* ================================================================ */}
        <g transform="translate(0, 14)">
          <circle className="dirt-flick-1" cx="468" cy="158" r="2.2" fill={soilColor} />
          <circle className="dirt-flick-2" cx="476" cy="162" r="1.8" fill={blueprint ? '#cbd5e1' : '#52525b'} />

          <path d="M486 164 L504 164 L504 176 L481 176 Q479 172 486 168 Z" fill="#f3e8e2" />
          <path d="M518 164 L535 164 L536 176 L512 176 Q510 172 518 168 Z" fill="#f3e8e2" />
          <line x1="481" y1="175" x2="504" y2="175" stroke="#d6c5bc" strokeWidth="1.5" />
          <line x1="512" y1="175" x2="536" y2="175" stroke="#d6c5bc" strokeWidth="1.5" />

          <path d="M491 124 L531 124 L535 165 L520 165 L511 138 L502 165 L488 165 Z" fill="#dc2626" />

          <g className="worker-shovel-torso">
            <path d="M491 82 Q512 76 534 86 L534 126 L490 126 Z" fill="#ef4444" />
            <path d="M522 83 Q542 94 544 114" fill="none" stroke="#dc2626" strokeWidth="11" strokeLinecap="round" />

            <circle cx="504" cy="74" r="11" fill="#fde2d2" />
            <path d="M494 72 Q495 59 509 62 Q516 64 516 74 Q509 68 499 74 Z" fill="#1d1d1f" />
            <circle cx="499" cy="75" r="1.2" fill="#1d1d1f" />

            <g className="worker-shovel-arm">
              <line x1="544" y1="112" x2="473" y2="162" stroke="#991b1b" strokeWidth="4.2" strokeLinecap="round" />
              <path d="M477 151 L486 164 L471 174 Q462 174 461 163 Z" fill="#dc2626" />
              <path d="M463 166 Q468 172 475 168 L480 163 Q471 159 463 166 Z" fill={soilColor} />
              <circle cx="543" cy="113" r="4.4" fill="#fde2d2" />
              <path d="M496 96 Q491 114 499 135" fill="none" stroke="#f87171" strokeWidth="9.5" strokeLinecap="round" />
              <circle cx="500" cy="138" r="4.4" fill="#fde2d2" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
