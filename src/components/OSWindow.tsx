import React from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';

export type AppId = 'overview' | 'projects' | 'credentials' | 'skills' | 'contact';

export interface WindowMeta {
  id: AppId;
  title: string;
  badge: string;
}

interface OSWindowProps {
  meta: WindowMeta;
  isActive: boolean;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  children: React.ReactNode;
}

export function OSWindow({
  meta,
  isActive,
  isExpanded = false,
  onToggleExpand,
  children,
}: OSWindowProps) {
  return (
    <section
      id={`app-${meta.id}`}
      aria-label={meta.title}
      className={`w-full overflow-hidden rounded-2xl transition-all duration-200 ${
        isActive ? 'os-window-active' : 'os-window'
      } ${isExpanded ? 'max-w-6xl' : 'max-w-[920px]'}`}
    >
      {/* Clean Window Title Bar */}
      <div
        onDoubleClick={onToggleExpand}
        className={`flex items-center justify-between border-b-[1.5px] border-[#1A1916] px-4 py-3 select-none ${
          isActive ? 'bg-[#EDE6D9]' : 'bg-[#F4EFE6]'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full border border-[#1A1916] bg-[#D94826]" />
            <span className="h-3 w-3 rounded-full border border-[#1A1916] bg-[#1E4ED8]" />
            {onToggleExpand && (
              <button
                type="button"
                aria-label={isExpanded ? `Restore ${meta.title}` : `Expand ${meta.title}`}
                onClick={onToggleExpand}
                className="hidden lg:flex h-5 w-5 items-center justify-center rounded-full border border-[#1A1916] bg-[#FBF8F3] text-[#1A1916] transition hover:bg-[#EDE6D9] cursor-pointer ml-1"
              >
                {isExpanded ? (
                  <Minimize2 className="h-2.5 w-2.5" />
                ) : (
                  <Maximize2 className="h-2.5 w-2.5" />
                )}
              </button>
            )}
          </div>

          <span className="truncate font-mono text-sm font-semibold text-[#1A1916]">
            {meta.title}
          </span>
        </div>

        <span
          className={`shrink-0 rounded-md border border-[#1A1916]/30 px-2.5 py-0.5 font-mono text-xs font-medium ${
            isActive
              ? 'bg-[#1A1916] text-[#FBF8F3]'
              : 'bg-[#FBF8F3] text-[#3D3932]'
          }`}
        >
          {meta.badge}
        </span>
      </div>

      {/* Spacious Window Body (Natural flow — zero nested scroll traps) */}
      <div className="min-w-0 bg-[#FBF8F3] p-5 sm:p-7 lg:p-8">
        {children}
      </div>
    </section>
  );
}
