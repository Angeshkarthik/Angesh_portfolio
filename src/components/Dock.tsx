import {
  Award,
  Code2,
  FolderGit2,
  LayoutGrid,
  Mail,
  UserCheck,
} from 'lucide-react';
import { AppId, WindowState } from './OSWindow';

interface DockProps {
  windows: Record<AppId, WindowState>;
  activeId: AppId;
  onOpenApp: (id: AppId) => void;
  onResetLayout: () => void;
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
  { id: 'skills', label: 'Skills.json', icon: Code2, accent: 'text-[#1E4ED8]' },
  { id: 'contact', label: 'Contact', icon: Mail, accent: 'text-[#D94826]' },
];

export function Dock({ windows, activeId, onOpenApp, onResetLayout }: DockProps) {
  return (
    <div className="no-print fixed bottom-3 left-1/2 z-40 w-max max-w-[calc(100vw-16px)] -translate-x-1/2 px-1">
      <nav
        aria-label="Desktop Dock"
        className="flex items-center gap-1.5 sm:gap-2 rounded-2xl border-[1.5px] border-[#1A1916] bg-[#FBF8F3]/95 px-2 sm:px-2.5 py-1.5 sm:py-2 shadow-[4px_4px_0px_#1A1916] sm:shadow-[5px_5px_0px_#1A1916] backdrop-blur-md"
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const win = windows[item.id];
          const isRunning = win.isOpen && !win.isMinimized;
          const isFocused = activeId === item.id && isRunning;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenApp(item.id)}
              className={`group relative flex items-center gap-2 rounded-xl border px-2.5 py-2 transition cursor-pointer ${
                isFocused
                  ? 'border-[#1A1916] bg-[#1A1916] text-[#FBF8F3]'
                  : 'border-transparent bg-[#F4EFE6]/80 text-[#1A1916] hover:border-[#1A1916]/40 hover:bg-[#EDE6D9]'
              }`}
            >
              <Icon
                className={`h-4 w-4 ${isFocused ? 'text-[#FBF8F3]' : item.accent}`}
              />
              <span className="hidden md:inline font-mono text-xs font-medium">
                {item.label}
              </span>
              {isRunning && (
                <span
                  className={`absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full ${
                    isFocused ? 'bg-[#D94826]' : 'bg-[#1A1916]'
                  }`}
                />
              )}
            </button>
          );
        })}

        <div className="mx-0.5 hidden lg:block h-6 w-[1.5px] bg-[#1A1916]/20" />

        <button
          type="button"
          onClick={onResetLayout}
          title="Tile / Reset Windows"
          className="hidden lg:flex items-center gap-1.5 rounded-xl border border-transparent bg-[#F4EFE6] px-2.5 py-2 font-mono text-xs text-[#57534A] transition hover:border-[#1A1916] hover:text-[#1A1916] cursor-pointer"
        >
          <LayoutGrid className="h-4 w-4" />
          <span>Tile</span>
        </button>
      </nav>
    </div>
  );
}
