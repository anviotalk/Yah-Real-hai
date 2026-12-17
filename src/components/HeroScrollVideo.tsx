import { ArrowRight, ChevronRight, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface HeroScrollVideoProps {
  posterSrc: string;
  onExploreWorks: () => void;
  onStartCommission: () => void;
}

const VIDEO_SRC = '/assets/aistudio/1e81337f9adc92cae022acda1a953e69_720w__1__6316a2c9.mp4';

const CHAPTERS = [
  { threshold: 0, code: '01', title: 'Drafting Blueprint', note: '2D spatial grid & structural axes' },
  { threshold: 0.25, code: '02', title: 'Structural Frame', note: 'Post-tensioned core & columns rise' },
  { threshold: 0.55, code: '03', title: 'Facade Envelope', note: 'Low-iron glazing & curtain wall assembly' },
  { threshold: 0.82, code: '04', title: 'Completed Tower', note: 'Finished form calibrated to daylight' },
];

export function HeroScrollVideo({
  posterSrc,
  onExploreWorks,
  onStartCommission,
}: HeroScrollVideoProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const isAutoPlayingRef = useRef(false);

  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    isAutoPlayingRef.current = isAutoPlaying;
  }, [isAutoPlaying]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const navbarHeight = 56;

    const updateTargetFromScroll = () => {
      const stage = stageRef.current;
      if (!stage) return;

      const rect = stage.getBoundingClientRect();
      const scrollableDistance = Math.max(
        1,
        stage.offsetHeight - (window.innerHeight - navbarHeight)
      );
      const raw = (navbarHeight - rect.top) / scrollableDistance;
      const clamped = Math.max(0, Math.min(1, raw));

      targetProgressRef.current = clamped;

      if (isAutoPlayingRef.current && Math.abs(clamped - currentProgressRef.current) > 0.03) {
        video.pause();
        setIsAutoPlaying(false);
      }
    };

    let rafId = 0;
    let lastDrawnTime = -1;

    const tick = () => {
      if (video.readyState >= 1 && video.duration > 0) {
        if (isAutoPlayingRef.current) {
          const liveProgress = video.currentTime / video.duration;
          currentProgressRef.current = liveProgress;
          targetProgressRef.current = liveProgress;
          setProgress(liveProgress);
        } else {
          const diff = targetProgressRef.current - currentProgressRef.current;
          currentProgressRef.current = prefersReducedMotion
            ? targetProgressRef.current
            : currentProgressRef.current + diff * 0.16;

          const nextTime = Number((currentProgressRef.current * video.duration).toFixed(3));
          if (Math.abs(nextTime - lastDrawnTime) > 0.008) {
            if (!video.seeking) {
              video.currentTime = Math.min(video.duration - 0.01, Math.max(0, nextTime));
              lastDrawnTime = nextTime;
            }
            setProgress(currentProgressRef.current);
          }
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    updateTargetFromScroll();
    window.addEventListener('scroll', updateTargetFromScroll, { passive: true });
    window.addEventListener('resize', updateTargetFromScroll);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', updateTargetFromScroll);
      window.removeEventListener('resize', updateTargetFromScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, [videoFailed]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isAutoPlaying) {
      video.pause();
      setIsAutoPlaying(false);
    } else {
      if (video.duration && video.currentTime >= video.duration - 0.15) {
        video.currentTime = 0;
      }
      video
        .play()
        .then(() => {
          setIsAutoPlaying(true);
        })
        .catch(() => {
          setIsAutoPlaying(false);
        });
    }
  };

  const activeChapter =
    [...CHAPTERS].reverse().find((ch) => progress >= ch.threshold) ?? CHAPTERS[0];

  return (
    <section ref={stageRef} className="relative h-[220vh] w-full bg-[#e9ecef]">
      <div className="sticky top-14 h-[calc(100dvh-3.5rem)] w-full overflow-hidden">
        {!videoFailed ? (
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            poster={posterSrc}
            muted
            playsInline
            loop
            preload="auto"
            onLoadedMetadata={(e) => {
              const v = e.currentTarget;
              setDuration(v.duration || 0);
              v.pause();
              v.currentTime = 0.01;
            }}
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <img
            src={posterSrc}
            alt="Global Architects architectural visualization"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        )}

        {/* Measured contrast gradient scrim for full-bleed editorial legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/15"
        />

        {/* Top-right compact Play / Pause control */}
        {!videoFailed && (
          <div className="absolute top-5 right-6 z-20 lg:right-10">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isAutoPlaying ? 'Pause architectural reel' : 'Play architectural reel'}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-black/50 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-[#c81e1e]"
            >
              {isAutoPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Full-Screen Hero Banner Foreground Content */}
        <div className="absolute inset-x-0 bottom-0 z-10 pb-10 sm:pb-12 lg:pb-14">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-6 lg:flex-row lg:items-end lg:px-8">
            <div className="max-w-2xl text-white">
              <p className="text-[13px] font-medium text-white/80">
                London · Zurich · Mumbai · Singapore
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

            {/* Synchronized Scroll Stage Chapter Readout */}
            <div className="shrink-0 border-t border-white/20 pt-4 text-white lg:border-t-0 lg:pt-0 lg:text-right">
              <div className="flex items-center gap-2 text-xs text-white/80 lg:justify-end">
                <span className="font-mono font-medium text-[#ef4444] tabular-nums">
                  {activeChapter.code} / 04
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeChapter.title}</span>
              </div>
              <p className="mt-1 text-sm font-medium text-white">{activeChapter.note}</p>
              <p className="mt-1 font-mono text-[11px] text-white/70 tabular-nums">
                {duration > 0
                  ? `${Math.round(progress * 100)}% · Scroll to construct`
                  : 'Scroll to construct'}
              </p>
            </div>
          </div>
        </div>

        {/* Hairline Scroll Progress Track */}
        <div
          aria-hidden="true"
          className="absolute right-0 bottom-0 left-0 z-20 h-[3px] bg-white/20"
        >
          <div
            className="h-full bg-[#c81e1e] transition-[width] duration-75"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}
