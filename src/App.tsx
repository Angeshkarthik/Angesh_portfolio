import { useCallback, useState } from 'react';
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
import { AppId, OSWindow, WindowMeta } from './components/OSWindow';
import { Preloader } from './components/Preloader';
import { RecruiterModal } from './components/RecruiterModal';
import { ContactApp } from './components/apps/ContactApp';
import { CredentialsApp } from './components/apps/CredentialsApp';
import { OverviewApp } from './components/apps/OverviewApp';
import { ProjectsApp } from './components/apps/ProjectsApp';
import { SkillsApp } from './components/apps/SkillsApp';
import { PORTFOLIO } from './data/portfolio';

const WINDOW_META: Record<AppId, WindowMeta> = {
  overview: { id: 'overview', title: 'Overview.md', badge: 'Profile' },
  projects: { id: 'projects', title: 'Projects.app', badge: '4 Builds' },
  credentials: {
    id: 'credentials',
    title: 'Education_&_Certs.app',
    badge: 'Verified',
  },
  skills: { id: 'skills', title: 'Skills.json', badge: 'Stack' },
  contact: { id: 'contact', title: 'Contact.eml', badge: 'Hire' },
};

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
  const [activeId, setActiveId] = useState<AppId>('overview');
  const [viewMode, setViewMode] = useState<'single' | 'all'>('single');
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(PORTFOLIO.projects[0].id);
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [loadingScreen, setLoadingScreen] = useState(true);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(PORTFOLIO.profile.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }, []);

  const handleSelectApp = useCallback(
    (id: AppId) => {
      setActiveId(id);
      if (viewMode === 'all') {
        document.getElementById(`app-${id}`)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [viewMode]
  );

  const handleOpenProject = useCallback((projectId: string) => {
    setSelectedProjectId(projectId);
    setViewMode('single');
    setActiveId('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoHome = useCallback(() => {
    setViewMode('single');
    setActiveId('overview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleViewMode = useCallback(() => {
    setViewMode((prev) => (prev === 'single' ? 'all' : 'single'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const shouldShow = (id: AppId) => viewMode === 'all' || activeId === id;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-paper-dots text-[#1A1916]">
      <div className="pointer-events-none fixed inset-0 bg-paper-wash" />

      <MenuBar
        activeWindowTitle={WINDOW_META[activeId].title}
        viewMode={viewMode}
        onToggleViewMode={toggleViewMode}
        onOpenRecruiterBrief={() => setRecruiterOpen(true)}
        onGoHome={handleGoHome}
      />

      {/* Desktop Shortcut Rail (lg+) */}
      <aside className="no-print hidden lg:flex fixed left-4 top-20 z-20 flex-col gap-3">
        {DESKTOP_ICONS.map((item) => {
          const Icon = item.icon;
          const isCurrent = viewMode === 'single' && activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectApp(item.id)}
              className={`group flex w-22 flex-col items-center gap-1.5 rounded-xl border p-2 text-center transition cursor-pointer ${
                isCurrent
                  ? 'border-[#1A1916] bg-[#EDE6D9]'
                  : 'border-transparent hover:border-[#1A1916] hover:bg-[#FBF8F3]/90'
              }`}
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl border-[1.5px] border-[#1A1916] shadow-[2px_2px_0px_#1A1916] transition group-hover:-translate-y-0.5 ${
                  isCurrent ? 'bg-[#1A1916]' : 'bg-[#FBF8F3]'
                }`}
              >
                <Icon
                  className={`h-5 w-5 ${isCurrent ? 'text-[#FBF8F3]' : item.tone}`}
                />
              </div>
              <span className="rounded bg-[#F4EFE6]/95 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#1A1916]">
                {item.label}
              </span>
            </button>
          );
        })}

        <a
          href={PORTFOLIO.profile.resumeUrl}
          download="Angesh_Karthik_S_Resume.pdf"
          className="group flex w-22 flex-col items-center gap-1.5 rounded-xl border border-transparent p-2 text-center transition hover:border-[#1A1916] hover:bg-[#FBF8F3]/90"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border-[1.5px] border-[#1A1916] bg-[#D94826] shadow-[2px_2px_0px_#1A1916] transition group-hover:-translate-y-0.5">
            <FileText className="h-5 w-5 text-[#FBF8F3]" />
          </div>
          <span className="rounded bg-[#F4EFE6]/95 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#1A1916]">
            Resume.pdf
          </span>
        </a>
      </aside>

      {/* Main Spacious Stage */}
      <main className="relative z-10 mx-auto flex w-full flex-col items-center gap-6 px-3.5 pt-5 pb-28 sm:px-6 lg:pl-32 lg:pr-10 lg:pt-8">
        {/* Mobile/Tablet Quick Switcher */}
        <div className="flex w-full max-w-[920px] gap-2 overflow-x-auto pb-1 lg:hidden">
          {DESKTOP_ICONS.map((item) => {
            const isSelected = viewMode === 'single' && activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectApp(item.id)}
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

        {shouldShow('overview') && (
          <OSWindow
            meta={WINDOW_META.overview}
            isActive={activeId === 'overview' || viewMode === 'all'}
            isExpanded={isExpanded}
            onToggleExpand={() => setIsExpanded((v) => !v)}
          >
            <OverviewApp
              onOpenApp={handleSelectApp}
              onOpenProject={handleOpenProject}
              onCopyEmail={handleCopyEmail}
              copied={copied}
            />
          </OSWindow>
        )}

        {shouldShow('projects') && (
          <OSWindow
            meta={WINDOW_META.projects}
            isActive={activeId === 'projects' || viewMode === 'all'}
            isExpanded={isExpanded}
            onToggleExpand={() => setIsExpanded((v) => !v)}
          >
            <ProjectsApp
              selectedProjectId={selectedProjectId}
              onSelectProjectId={setSelectedProjectId}
            />
          </OSWindow>
        )}

        {shouldShow('credentials') && (
          <OSWindow
            meta={WINDOW_META.credentials}
            isActive={activeId === 'credentials' || viewMode === 'all'}
            isExpanded={isExpanded}
            onToggleExpand={() => setIsExpanded((v) => !v)}
          >
            <CredentialsApp />
          </OSWindow>
        )}

        {shouldShow('skills') && (
          <OSWindow
            meta={WINDOW_META.skills}
            isActive={activeId === 'skills' || viewMode === 'all'}
            isExpanded={isExpanded}
            onToggleExpand={() => setIsExpanded((v) => !v)}
          >
            <SkillsApp />
          </OSWindow>
        )}

        {shouldShow('contact') && (
          <OSWindow
            meta={WINDOW_META.contact}
            isActive={activeId === 'contact' || viewMode === 'all'}
            isExpanded={isExpanded}
            onToggleExpand={() => setIsExpanded((v) => !v)}
          >
            <ContactApp onCopyEmail={handleCopyEmail} copied={copied} />
          </OSWindow>
        )}
      </main>

      <Dock
        activeId={activeId}
        viewMode={viewMode}
        onSelectApp={handleSelectApp}
        onToggleViewMode={toggleViewMode}
      />

      {copied && (
        <div className="fixed top-14 right-4 z-50 flex items-center gap-2 rounded-lg border-[1.5px] border-[#1A1916] bg-[#1A1916] px-4 py-2 font-mono text-xs font-medium text-[#FBF8F3] shadow-[3px_3px_0px_#D94826]">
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
