import { useEffect, useState } from 'react';
import { ArrowRight, Check, Terminal } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

interface PreloaderProps {
  onFinish: () => void;
}

const BOOT_STEPS = [
  { threshold: 18, label: 'Mounting Overview.md — SDE · AI/ML · Data Analytics' },
  { threshold: 45, label: 'Indexing Projects — ChurnSight, Coden, AI Stock, Skill Tracker' },
  { threshold: 72, label: 'Verifying Credentials — 200+ LeetCode · 4 Certifications' },
  { threshold: 94, label: 'Workspace Ready — Launching AngeshOS Desktop' },
];

export function Preloader({ onFinish }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1550; // Snappy 1.55s boot sequence
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Smooth ease-out curve
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      const nextPct = Math.round(eased * 100);
      setProgress(nextPct);

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setExiting(true), 180);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (!exiting) return;
    const timer = window.setTimeout(onFinish, 450);
    return () => window.clearTimeout(timer);
  }, [exiting, onFinish]);

  const handleSkip = () => {
    setProgress(100);
    setExiting(true);
  };

  return (
    <div
      aria-label="Loading AngeshOS Portfolio"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-paper-dots px-4 transition-all duration-500 ease-out ${
        exiting ? 'pointer-events-none opacity-0 -translate-y-3 scale-[1.01]' : 'opacity-100'
      }`}
    >
      <div className="pointer-events-none fixed inset-0 bg-paper-wash" />

      <div className="os-window-active relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-[#FBF8F3]">
        {/* Top Window Chrome */}
        <div className="flex items-center justify-between border-b-[1.5px] border-[#1A1916] bg-[#EDE6D9] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full border border-[#1A1916] bg-[#D94826]" />
            <span className="h-2.5 w-2.5 rounded-full border border-[#1A1916] bg-[#1E4ED8]" />
            <span className="ml-1 flex items-center gap-1.5 font-mono text-xs font-semibold text-[#1A1916]">
              <Terminal className="h-3.5 w-3.5 text-[#D94826]" />
              AngeshOS // Boot Sequence
            </span>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="inline-flex items-center gap-1 rounded border border-[#1A1916]/30 bg-[#FBF8F3] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#57534A] transition hover:border-[#1A1916] hover:text-[#1A1916] cursor-pointer"
          >
            Skip
            <ArrowRight className="h-2.5 w-2.5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-[#1A1916] bg-[#D94826] font-mono text-base font-bold text-[#FBF8F3] shadow-[3px_3px_0px_#1A1916]">
              {PORTFOLIO.profile.initials}
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#857F74]">
                Initializing Placement Workspace
              </div>
              <h2 className="text-xl font-bold tracking-tight text-[#1A1916] sm:text-2xl">
                {PORTFOLIO.profile.name}{' '}
                <span className="font-serif-display italic font-normal text-[#D94826]">
                  Portfolio
                </span>
              </h2>
            </div>
          </div>

          {/* Boot Log Lines */}
          <div className="mt-5 space-y-2 rounded-xl border border-[#1A1916]/20 bg-[#F4EFE6] p-3.5 font-mono text-[11px]">
            {BOOT_STEPS.map((step) => {
              const done = progress >= step.threshold;
              return (
                <div
                  key={step.label}
                  className={`flex items-start gap-2 transition-opacity duration-300 ${
                    done ? 'opacity-100 text-[#1A1916]' : 'opacity-35 text-[#857F74]'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      done
                        ? 'border-[#1A1916] bg-[#1A1916] text-[#FBF8F3]'
                        : 'border-[#857F74]/50 bg-transparent'
                    }`}
                  >
                    {done && <Check className="h-2.5 w-2.5 text-[#D94826]" />}
                  </span>
                  <span className="leading-snug">{step.label}</span>
                </div>
              );
            })}
          </div>

          {/* Progress Bar */}
          <div className="mt-5">
            <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] font-semibold">
              <span className="text-[#57534A]">
                {progress < 100 ? 'LOADING ASSETS...' : 'READY'}
              </span>
              <span className="text-[#1A1916]">{String(progress).padStart(3, '0')}%</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full border-[1.5px] border-[#1A1916] bg-[#EDE6D9]">
              <div
                style={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-[#D94826] via-[#D94826] to-[#1E4ED8] transition-[width] duration-75"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
