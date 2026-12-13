import {
  Award,
  Code2,
  FolderGit2,
  Layers,
  Mail,
  UserCheck,
} from 'lucide-react';
import { AppId } from './OSWindow';

interface DockProps {
  activeId: AppId;
  viewMode: 'single' | 'all';
  onSelectApp: (id: AppId) => void;
  onToggleViewMode: () => void;
}

const DOCK_ITEMS: {
  id: AppId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
}[] = [
  { id: 'overview', label: 'Overview', icon: UserCheck, accent: 'text-[#D94826]' },
  { id: 'projects', label: 'Projects', icon: FolderGit2, accent: 'text-[#1E4ED8]' },
  { id: 'credentials', label: 'Education', icon: Award, accent: 'text-[#D94826]' },
  { id: 'skills', label: 'Skills', icon: Code2, accent: 'text-[#1E4ED8]' },
  { id: 'contact', label: 'Contact', icon: Mail, accent: 'text-[#D94826]' },
];

export function Dock({
  activeId,
  viewMode,
  onSelectApp,
  onToggleViewMode,
}: DockProps) {
  return (
    <div className="no-print fixed bottom-3 left-1/2 z-40 w-max max-w-[calc(100vw-16px)] -translate-x-1/2 px-1">
      <nav
        aria-label="Desktop Dock"
        className="flex items-center gap-1.5 sm:gap-2 rounded-2xl border-[1.5px] border-[#1A1916] bg-[#FBF8F3]/95 px-2.5 py-2 shadow-[5px_5px_0px_#1A1916] backdrop-blur-md"
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isFocused = viewMode === 'single' && activeId === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectApp(item.id)}
              className={`group relative flex items-center gap-2 rounded-xl border px-3 py-2 transition cursor-pointer ${
                isFocused
                  ? 'border-[#1A1916] bg-[#1A1916] text-[#FBF8F3]'
                  : 'border-transparent bg-[#F4EFE6]/90 text-[#1A1916] hover:border-[#1A1916]/40 hover:bg-[#EDE6D9]'
              }`}
            >
              <Icon
                className={`h-4 w-4 ${isFocused ? 'text-[#FBF8F3]' : item.accent}`}
              />
              <span className="hidden md:inline font-mono text-xs font-semibold">
                {item.label}
              </span>
              {isFocused && (
                <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#D94826]" />
              )}
            </button>
          );
        })}

        <div className="mx-0.5 hidden sm:block h-6 w-[1.5px] bg-[#1A1916]/20" />

        <button
          type="button"
          onClick={onToggleViewMode}
          title={viewMode === 'all' ? 'Single App View' : 'Read All Sections'}
          className={`hidden sm:flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-xs font-semibold transition cursor-pointer ${
            viewMode === 'all'
              ? 'border-[#1A1916] bg-[#D94826] text-[#FBF8F3]'
              : 'border-transparent bg-[#F4EFE6] text-[#3D3932] hover:border-[#1A1916] hover:text-[#1A1916]'
          }`}
        >
          <Layers className="h-4 w-4" />
          <span>{viewMode === 'all' ? 'All Open' : 'All'}</span>
        </button>
      </nav>
    </div>
  );
}
