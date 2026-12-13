import { useEffect, useState } from 'react';
import { ExternalLink, FileText, Sparkles, Terminal } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

interface MenuBarProps {
  activeWindowTitle: string;
  onOpenRecruiterBrief: () => void;
  onResetLayout: () => void;
}

export function MenuBar({
  activeWindowTitle,
  onOpenRecruiterBrief,
  onResetLayout,
}: MenuBarProps) {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="no-print sticky top-0 z-40 flex h-11 items-center justify-between border-b-[1.5px] border-[#1A1916] bg-[#FBF8F3]/95 px-3 sm:px-5 backdrop-blur-md">
      {/* Left: Brand & Active App */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onResetLayout}
          title="Reset Desktop Layout"
          className="flex items-center gap-2 rounded-md border border-[#1A1916] bg-[#1A1916] px-2.5 py-1 font-mono text-xs font-semibold text-[#FBF8F3] transition hover:bg-[#D94826] cursor-pointer"
        >
          <Terminal className="h-3.5 w-3.5" />
          <span>AngeshOS</span>
        </button>

        <span className="hidden sm:inline font-mono text-xs font-semibold text-[#1A1916]">
          {activeWindowTitle}
        </span>

        <div className="hidden md:flex items-center gap-3 border-l border-[#1A1916]/20 pl-3 font-mono text-[11px] text-[#57534A]">
          <a
            href={PORTFOLIO.profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#D94826]"
          >
            GitHub <ExternalLink className="h-2.5 w-2.5" />
          </a>
          <a
            href={PORTFOLIO.profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#1E4ED8]"
          >
            LinkedIn <ExternalLink className="h-2.5 w-2.5" />
          </a>
          <a
            href={PORTFOLIO.profile.links.leetcode}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#D94826]"
          >
            LeetCode <ExternalLink className="h-2.5 w-2.5" />
          </a>
        </div>
      </div>

      {/* Right: Actions & Clock */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={onOpenRecruiterBrief}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#1A1916] bg-[#D94826] px-2 sm:px-2.5 py-1 font-mono text-[11px] font-semibold text-[#FBF8F3] transition hover:opacity-90 cursor-pointer"
        >
          <Sparkles className="h-3 w-3 shrink-0" />
          <span className="sm:hidden">Brief</span>
          <span className="hidden sm:inline">Recruiter One-Pager</span>
        </button>

        <a
          href={PORTFOLIO.profile.resumeUrl}
          download="Angesh_Karthik_S_Resume.pdf"
          className="inline-flex items-center gap-1.5 rounded-md border border-[#1A1916] bg-[#F4EFE6] px-2 sm:px-2.5 py-1 font-mono text-[11px] font-medium text-[#1A1916] transition hover:bg-[#EDE6D9]"
        >
          <FileText className="h-3 w-3 shrink-0 text-[#1E4ED8]" />
          <span className="sm:hidden">CV</span>
          <span className="hidden sm:inline">Download Resume</span>
        </a>

        <span className="hidden lg:inline font-mono text-[11px] text-[#57534A] pl-1">
          Coimbatore · {timeStr}
        </span>
      </div>
    </header>
  );
}
