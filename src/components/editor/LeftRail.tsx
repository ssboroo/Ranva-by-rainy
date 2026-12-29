'use client'

import { useMemo } from 'react'
import { LayoutTemplate, Shapes, Type, Upload, Palette, Layers, Wrench, FolderOpen, LayoutGrid, BookMarked, Image, Video, AudioLines } from 'lucide-react'
import { useEditorStore, type PanelId } from '@/store/editor-store'
import { cn } from '@/lib/utils'
import { useIsMobile } from '@/hooks/use-mobile'
import { useStockVideo } from '@/hooks/use-stock-video'
import { Tip } from './tooltip'

/** Canva-2026 rail: up to 10 tabs (72×72), 72px wide — Templates / Elements / Text / Brand / Uploads / Photos / Videos / Tools / Projects / Apps.
 *  Videos (v0.15 R6) is provider-gated: the tab is rendered only when
 *  /api/stock-video/available says the instance has a stock-video key —
 *  no provider = feature hidden, everything else works (the F2b pattern). */
const PANELS: { id: Exclude<PanelId, null>; label: string; icon: typeof LayoutTemplate }[] = [
  { id: 'templates', label: 'Бэлэн загвар', icon: LayoutTemplate },
  { id: 'elements', label: 'Элементүүд', icon: Shapes },
  { id: 'text', label: 'Текст', icon: Type },
  { id: 'brand', label: 'Брэнд', icon: BookMarked },
  { id: 'uploads', label: 'Оруулсан файл', icon: Upload },
  { id: 'photos', label: 'Зураг', icon: Image },
  { id: 'videos', label: 'Видео', icon: Video },
  { id: 'audio', label: 'Аудио', icon: AudioLines },
  { id: 'tools', label: 'Хэрэгслүүд', icon: Wrench },
  { id: 'projects', label: 'Төслүүд', icon: FolderOpen },
  { id: 'apps', label: 'Аппууд', icon: LayoutGrid },
]

export function LeftRail({ vertical = true }: { vertical?: boolean }) {
  const panel = useEditorStore((s) => s.panel)
  const setPanel = useEditorStore((s) => s.setPanel)
  void useIsMobile()

  // v0.15 (R6): fail-closed visibility — the probe starts false, so an
  // unkeyed instance never flashes the tab; a keyed instance reveals it
  // once the (cached, module-level) answer lands
  const stockVideo = useStockVideo()
  const panels = useMemo(
    () => (stockVideo.available ? PANELS : PANELS.filter((p) => p.id !== 'videos')),
    [stockVideo.available],
  )

  return (
    <nav
      className={cn(
        'bg-[#0c0d13] shrink-0 z-30 border-r border-white/[0.06]',
        vertical ? 'w-[88px] flex flex-col items-center py-2 gap-1 overflow-y-auto cv-scroll-dark' : 'flex items-center justify-around px-2 h-14 overflow-x-auto cv-scroll-dark'
      )}
      aria-label="Засварлах хэрэгслүүд"
    >
      {panels.map((p) => {
        const active = panel === p.id
        return (
          <Tip key={p.id} label={p.label} side={vertical ? 'right' : 'top'}>
            <button
              onClick={() => setPanel(p.id)}
              className={cn(
                'flex flex-col items-center justify-center gap-1 transition-colors text-white/60 hover:text-white',
                vertical ? 'w-[76px] h-[76px] shrink-0 rounded-xl' : 'w-16 h-11 shrink-0 rounded-xl',
                active && 'bg-[#6339df] text-white'
              )}
              aria-label={p.label}
              aria-pressed={active}
            >
              <p.icon size={22} strokeWidth={active ? 2.2 : 1.9} />
              <span className="text-[10px] md:text-[11px] font-medium leading-tight">{p.label}</span>
            </button>
          </Tip>
        )
      })}
    </nav>
  )
}

void Palette
void Layers
