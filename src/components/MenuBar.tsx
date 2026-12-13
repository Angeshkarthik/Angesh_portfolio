import { useEffect, useState } from 'react';
import {
  ExternalLink,
  FileText,
  Layers,
  LayoutPanelTop,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

interface MenuBarProps {
  activeWindowTitle: string;
  viewMode: 'single' | 'all';
  onToggleViewMode: () => void;
  onOpenRecruiterBrief: () => void;
  onGoHome: () => void;
}

export function MenuBar({
  activeWindowTitle,
  viewMode,
  onToggleViewMode,
  onOpenRecruiterBrief,
  onGoHome,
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
    <header className="no-print sticky top-0 z-40 flex h-12 items-center justify-between border-b-[1.5px] border-[#1A1916] bg-[#FBF8F3]/95 px-3 sm:px-6 backdrop-blur-md">
      {/* Left: Brand & Active App */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onGoHome}
          title="Go to Overview"
          className="flex items-center gap-2 rounded-lg border border-[#1A1916] bg-[#1A1916] px-2.5 py-1 font-mono text-xs font-semibold text-[#FBF8F3] transition hover:bg-[#D94826] cursor-pointer"
        >
          <Terminal className="h-3.5 w-3.5" />
          <span>AngeshOS</span>
        </button>

        <span className="hidden sm:inline font-mono text-xs font-semibold text-[#1A1916]">
          {viewMode === 'all' ? 'Full Dossier' : activeWindowTitle}
        </span>

        <div className="hidden lg:flex items-center gap-3.5 border-l border-[#1A1916]/20 pl-3.5 font-mono text-xs text-[#3D3932]">
          <a
            href={PORTFOLIO.profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#D94826]"
          >
            GitHub <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href={PORTFOLIO.profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#1E4ED8]"
          >
            LinkedIn <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href={PORTFOLIO.profile.links.leetcode}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#D94826]"
          >
            LeetCode <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Right: Mode Toggle + Actions */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={onToggleViewMode}
          title={
            viewMode === 'single'
              ? 'View all sections in one continuous scroll'
              : 'Switch back to single focused window'
          }
          className={`inline-flex items-center gap-1.5 rounded-lg border border-[#1A1916] px-2.5 py-1 font-mono text-xs font-medium transition cursor-pointer ${
            viewMode === 'all'
              ? 'bg-[#1A1916] text-[#FBF8F3]'
              : 'bg-[#EDE6D9] text-[#1A1916] hover:bg-[#E2D9C8]'
          }`}
        >
          {viewMode === 'all' ? (
            <LayoutPanelTop className="h-3.5 w-3.5 shrink-0" />
          ) : (
            <Layers className="h-3.5 w-3.5 shrink-0" />
          )}
          <span className="hidden md:inline">
            {viewMode === 'all' ? 'Single App' : 'All Sections'}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenRecruiterBrief}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#1A1916] bg-[#D94826] px-2.5 py-1 font-mono text-xs font-semibold text-[#FBF8F3] transition hover:opacity-90 cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0" />
          <span className="sm:hidden">Brief</span>
          <span className="hidden sm:inline">One-Pager</span>
        </button>

        <a
          href={PORTFOLIO.profile.resumeUrl}
          download="Angesh_Karthik_S_Resume.pdf"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#1A1916] bg-[#F4EFE6] px-2.5 py-1 font-mono text-xs font-medium text-[#1A1916] transition hover:bg-[#EDE6D9]"
        >
          <FileText className="h-3.5 w-3.5 shrink-0 text-[#1E4ED8]" />
          <span className="sm:hidden">CV</span>
          <span className="hidden sm:inline">Resume</span>
        </a>

        <span className="hidden xl:inline font-mono text-xs text-[#5C564D] pl-1">
          {timeStr}
        </span>
      </div>
    </header>
  );
}
