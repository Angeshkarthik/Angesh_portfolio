import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, Minus, X } from 'lucide-react';

export type AppId = 'overview' | 'projects' | 'credentials' | 'skills' | 'contact';

export interface WindowState {
  id: AppId;
  title: string;
  badge: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface OSWindowProps {
  win: WindowState;
  isActive: boolean;
  onFocus: (id: AppId) => void;
  onClose: (id: AppId) => void;
  onMinimize: (id: AppId) => void;
  onToggleMaximize: (id: AppId) => void;
  onMove: (id: AppId, x: number, y: number) => void;
  children: React.ReactNode;
}

export function OSWindow({
  win,
  isActive,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  children,
}: OSWindowProps) {
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // On desktop: respect isOpen & isMinimized. On mobile: only render the active app cleanly.
  if (isDesktop && (!win.isOpen || win.isMinimized)) return null;
  if (!isDesktop && !isActive) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktop || win.isMaximized) return;
    if ((e.target as HTMLElement).closest('button')) return;

    onFocus(win.id);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: win.x,
      origY: win.y,
    };

    const handlePointerMove = (moveEvt: PointerEvent) => {
      if (!dragRef.current) return;
      const dx = moveEvt.clientX - dragRef.current.startX;
      const dy = moveEvt.clientY - dragRef.current.startY;
      const nextX = Math.max(16, Math.min(window.innerWidth - 280, dragRef.current.origX + dx));
      const nextY = Math.max(8, Math.min(window.innerHeight - 160, dragRef.current.origY + dy));
      onMove(win.id, nextX, nextY);
    };

    const handlePointerUp = () => {
      dragRef.current = null;
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  const desktopStyle: React.CSSProperties | undefined = !isDesktop
    ? undefined
    : win.isMaximized
    ? {
        left: '16px',
        top: '12px',
        width: 'calc(100% - 32px)',
        height: 'calc(100% - 92px)',
        zIndex: win.zIndex,
      }
    : {
        left: `${win.x}px`,
        top: `${win.y}px`,
        width: `${win.width}px`,
        height: `${win.height}px`,
        zIndex: win.zIndex,
      };

  return (
    <section
      aria-label={win.title}
      onMouseDown={() => isDesktop && onFocus(win.id)}
      style={desktopStyle}
      className={`flex w-full flex-col overflow-hidden rounded-xl lg:absolute ${
        isActive ? 'os-window-active' : 'os-window'
      }`}
    >
      <div
        onPointerDown={handlePointerDown}
        onDoubleClick={() => isDesktop && onToggleMaximize(win.id)}
        className={`flex shrink-0 items-center justify-between border-b-[1.5px] border-[#1A1916] px-3.5 py-2.5 select-none lg:cursor-grab lg:active:cursor-grabbing ${
          isActive ? 'bg-[#EDE6D9]' : 'bg-[#F4EFE6]'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center gap-1.5">
            {isDesktop ? (
              <>
                <button
                  type="button"
                  aria-label={`Close ${win.title}`}
                  onClick={() => onClose(win.id)}
                  className="flex h-5 w-5 items-center justify-center rounded-full border border-[#1A1916] bg-[#D94826] text-[#FBF8F3] transition hover:opacity-85 cursor-pointer"
                >
                  <X className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  aria-label={`Minimize ${win.title}`}
                  onClick={() => onMinimize(win.id)}
                  className="flex h-5 w-5 items-center justify-center rounded-full border border-[#1A1916] bg-[#F4EFE6] text-[#1A1916] transition hover:bg-[#E2D9C8] cursor-pointer"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  aria-label={`Maximize ${win.title}`}
                  onClick={() => onToggleMaximize(win.id)}
                  className="flex h-5 w-5 items-center justify-center rounded-full border border-[#1A1916] bg-[#F4EFE6] text-[#1A1916] transition hover:bg-[#E2D9C8] cursor-pointer"
                >
                  {win.isMaximized ? (
                    <Minimize2 className="h-2.5 w-2.5" />
                  ) : (
                    <Maximize2 className="h-2.5 w-2.5" />
                  )}
                </button>
              </>
            ) : (
              <>
                <span className="h-2.5 w-2.5 rounded-full border border-[#1A1916] bg-[#D94826]" />
                <span className="h-2.5 w-2.5 rounded-full border border-[#1A1916] bg-[#1E4ED8]" />
              </>
            )}
          </div>

          <span className="truncate font-mono text-xs font-semibold text-[#1A1916]">
            {win.title}
          </span>
        </div>

        <span
          className={`shrink-0 rounded border border-[#1A1916]/30 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
            isActive
              ? 'bg-[#1A1916] text-[#FBF8F3]'
              : 'bg-[#FBF8F3] text-[#57534A]'
          }`}
        >
          {win.badge}
        </span>
      </div>

      <div className="min-w-0 flex-1 bg-[#FBF8F3] p-4 sm:p-5 lg:overflow-y-auto">
        {children}
      </div>
    </section>
  );
}
