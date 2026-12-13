import { useCallback, useRef, useState } from 'react';
import {
  Award,
  Check,
  Code2,
  FileText,
  FolderGit2,
  Mail,
  UserCheck,
} from 'lucide-react';
import { Dock } from './components/Dock';
import { MenuBar } from './components/MenuBar';
import { AppId, OSWindow, WindowState } from './components/OSWindow';
import { Preloader } from './components/Preloader';
import { RecruiterModal } from './components/RecruiterModal';
import { ContactApp } from './components/apps/ContactApp';
import { CredentialsApp } from './components/apps/CredentialsApp';
import { OverviewApp } from './components/apps/OverviewApp';
import { ProjectsApp } from './components/apps/ProjectsApp';
import { SkillsApp } from './components/apps/SkillsApp';
import { PORTFOLIO } from './data/portfolio';

function createInitialWindows(): Record<AppId, WindowState> {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1366;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 768;

  const leftStart = vw >= 1200 ? 116 : 24;
  const availW = Math.max(880, vw - leftStart - 24);
  const overviewW = Math.min(540, Math.floor(availW * 0.48));
  const projectsW = Math.min(620, availW - overviewW - 18);
  const maxWinH = Math.max(460, Math.min(580, vh - 140));

  return {
    overview: {
      id: 'overview',
      title: 'Overview.md',
      badge: 'Profile',
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: 12,
      x: leftStart,
      y: 18,
      width: overviewW,
      height: maxWinH,
    },
    projects: {
      id: 'projects',
      title: 'Projects.app',
      badge: '4 Builds',
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: 13,
      x: leftStart + overviewW + 18,
      y: 22,
      width: Math.max(460, projectsW),
      height: maxWinH,
    },
    credentials: {
      id: 'credentials',
      title: 'Education_&_Certs.app',
      badge: 'Verified',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 14,
      x: leftStart + 80,
      y: 36,
      width: Math.min(680, vw - 160),
      height: Math.min(540, vh - 145),
    },
    skills: {
      id: 'skills',
      title: 'Skills.json',
      badge: 'Stack',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 15,
      x: leftStart + 130,
      y: 48,
      width: Math.min(660, vw - 180),
      height: Math.min(540, vh - 145),
    },
    contact: {
      id: 'contact',
      title: 'Contact.eml',
      badge: 'Hire',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 16,
      x: leftStart + 180,
      y: 64,
      width: Math.min(480, vw - 140),
      height: 410,
    },
  };
}

const DESKTOP_ICONS: {
  id: AppId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  tone: string;
}[] = [
  { id: 'overview', label: 'Overview.md', icon: UserCheck, tone: 'text-[#D94826]' },
  { id: 'projects', label: 'Projects/', icon: FolderGit2, tone: 'text-[#1E4ED8]' },
  { id: 'credentials', label: 'Education/', icon: Award, tone: 'text-[#D94826]' },
  { id: 'skills', label: 'Skills.json', icon: Code2, tone: 'text-[#1E4ED8]' },
  { id: 'contact', label: 'Contact.eml', icon: Mail, tone: 'text-[#D94826]' },
];

export function App() {
  const [windows, setWindows] = useState<Record<AppId, WindowState>>(createInitialWindows);
  const [activeId, setActiveId] = useState<AppId>(() =>
    typeof window !== 'undefined' && window.innerWidth < 1024 ? 'overview' : 'projects'
  );
  const topZRef = useRef(20);
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [loadingScreen, setLoadingScreen] = useState(true);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(PORTFOLIO.profile.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }, []);

  const focusWindow = useCallback(
    (id: AppId) => {
      topZRef.current += 1;
      const nextZ = topZRef.current;
      setWindows((curr) => ({
        ...curr,
        [id]: {
          ...curr[id],
          isOpen: true,
          isMinimized: false,
          zIndex: nextZ,
        },
      }));
      setActiveId(id);
      if (typeof window !== 'undefined' && window.innerWidth < 1024) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const closeWindow = useCallback((id: AppId) => {
    setWindows((curr) => ({
      ...curr,
      [id]: { ...curr[id], isOpen: false, isMaximized: false },
    }));
  }, []);

  const minimizeWindow = useCallback((id: AppId) => {
    setWindows((curr) => ({
      ...curr,
      [id]: { ...curr[id], isMinimized: true },
    }));
  }, []);

  const toggleMaximize = useCallback((id: AppId) => {
    setWindows((curr) => ({
      ...curr,
      [id]: { ...curr[id], isMaximized: !curr[id].isMaximized },
    }));
  }, []);

  const moveWindow = useCallback((id: AppId, x: number, y: number) => {
    setWindows((curr) => ({
      ...curr,
      [id]: { ...curr[id], x, y },
    }));
  }, []);

  const resetLayout = useCallback(() => {
    setWindows(createInitialWindows());
    setActiveId(
      typeof window !== 'undefined' && window.innerWidth < 1024 ? 'overview' : 'projects'
    );
    topZRef.current = 20;
  }, []);

  const activeTitle = windows[activeId]?.isOpen
    ? windows[activeId].title
    : 'Desktop';

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-paper-dots text-[#1A1916] lg:h-screen lg:overflow-hidden">
      <div className="pointer-events-none fixed inset-0 bg-paper-wash" />

      <MenuBar
        activeWindowTitle={activeTitle}
        onOpenRecruiterBrief={() => setRecruiterOpen(true)}
        onResetLayout={resetLayout}
      />

      {/* Desktop Canvas */}
      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-44px)] w-full max-w-2xl flex-col gap-3.5 px-3 pt-3 pb-24 lg:block lg:h-[calc(100vh-44px)] lg:max-w-none lg:px-0 lg:py-0">
        {/* Desktop Shortcut Rail (lg+) */}
        <aside className="hidden lg:flex fixed left-3 top-16 z-10 flex-col gap-3">
          {DESKTOP_ICONS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => focusWindow(item.id)}
                className="group flex w-20 flex-col items-center gap-1 rounded-xl border border-transparent p-2 text-center transition hover:border-[#1A1916] hover:bg-[#FBF8F3]/90 cursor-pointer"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border-[1.5px] border-[#1A1916] bg-[#FBF8F3] shadow-[2px_2px_0px_#1A1916] transition group-hover:-translate-y-0.5">
                  <Icon className={`h-5 w-5 ${item.tone}`} />
                </div>
                <span className="rounded bg-[#F4EFE6]/90 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#1A1916]">
                  {item.label}
                </span>
              </button>
            );
          })}

          <a
            href={PORTFOLIO.profile.resumeUrl}
            download="Angesh_Karthik_S_Resume.pdf"
            className="group flex w-20 flex-col items-center gap-1 rounded-xl border border-transparent p-2 text-center transition hover:border-[#1A1916] hover:bg-[#FBF8F3]/90"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border-[1.5px] border-[#1A1916] bg-[#D94826] shadow-[2px_2px_0px_#1A1916] transition group-hover:-translate-y-0.5">
              <FileText className="h-5 w-5 text-[#FBF8F3]" />
            </div>
            <span className="rounded bg-[#F4EFE6]/90 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#1A1916]">
              Resume.pdf
            </span>
          </a>
        </aside>

        {/* Mobile Quick App Launcher */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 lg:hidden">
          {DESKTOP_ICONS.map((item) => {
            const isSelected = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => focusWindow(item.id)}
                className={`shrink-0 rounded-lg border border-[#1A1916] px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer ${
                  isSelected
                    ? 'bg-[#1A1916] text-[#FBF8F3]'
                    : 'bg-[#FBF8F3] text-[#1A1916]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Windows */}
        <OSWindow
          win={windows.overview}
          isActive={activeId === 'overview'}
          onFocus={focusWindow}
          onClose={closeWindow}
          onMinimize={minimizeWindow}
          onToggleMaximize={toggleMaximize}
          onMove={moveWindow}
        >
          <OverviewApp
            onOpenApp={focusWindow}
            onCopyEmail={handleCopyEmail}
            copied={copied}
          />
        </OSWindow>

        <OSWindow
          win={windows.projects}
          isActive={activeId === 'projects'}
          onFocus={focusWindow}
          onClose={closeWindow}
          onMinimize={minimizeWindow}
          onToggleMaximize={toggleMaximize}
          onMove={moveWindow}
        >
          <ProjectsApp />
        </OSWindow>

        <OSWindow
          win={windows.credentials}
          isActive={activeId === 'credentials'}
          onFocus={focusWindow}
          onClose={closeWindow}
          onMinimize={minimizeWindow}
          onToggleMaximize={toggleMaximize}
          onMove={moveWindow}
        >
          <CredentialsApp />
        </OSWindow>

        <OSWindow
          win={windows.skills}
          isActive={activeId === 'skills'}
          onFocus={focusWindow}
          onClose={closeWindow}
          onMinimize={minimizeWindow}
          onToggleMaximize={toggleMaximize}
          onMove={moveWindow}
        >
          <SkillsApp />
        </OSWindow>

        <OSWindow
          win={windows.contact}
          isActive={activeId === 'contact'}
          onFocus={focusWindow}
          onClose={closeWindow}
          onMinimize={minimizeWindow}
          onToggleMaximize={toggleMaximize}
          onMove={moveWindow}
        >
          <ContactApp onCopyEmail={handleCopyEmail} copied={copied} />
        </OSWindow>
      </main>

      <Dock
        windows={windows}
        activeId={activeId}
        onOpenApp={focusWindow}
        onResetLayout={resetLayout}
      />

      {copied && (
        <div className="fixed top-14 right-4 z-50 flex items-center gap-2 rounded-lg border-[1.5px] border-[#1A1916] bg-[#1A1916] px-3.5 py-2 font-mono text-xs text-[#FBF8F3] shadow-[3px_3px_0px_#D94826]">
          <Check className="h-3.5 w-3.5 text-[#D94826]" />
          Copied {PORTFOLIO.profile.email}
        </div>
      )}

      <RecruiterModal
        open={recruiterOpen}
        onClose={() => setRecruiterOpen(false)}
        onCopyEmail={handleCopyEmail}
      />

      {loadingScreen && <Preloader onFinish={() => setLoadingScreen(false)} />}
    </div>
  );
}

export default App;
