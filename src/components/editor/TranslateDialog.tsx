'use client'

import { useMemo, useState } from 'react'
import { Languages, Loader2, Globe, ArrowRight } from 'lucide-react'
import { useEditorStore } from '@/store/editor-store'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { toast } from '@/hooks/use-toast'
import type { AnyElement, TableElement, TextElement } from '@/lib/types'

const LANGUAGES: { name: string; native: string; code: string }[] = [
  { name: 'Mongolian', native: 'Монгол', code: 'mn' },
  { name: 'Spanish', native: 'Español', code: 'es' },
  { name: 'French', native: 'Français', code: 'fr' },
  { name: 'German', native: 'Deutsch', code: 'de' },
  { name: 'Portuguese', native: 'Português', code: 'pt' },
  { name: 'Italian', native: 'Italiano', code: 'it' },
  { name: 'Dutch', native: 'Nederlands', code: 'nl' },
  { name: 'Polish', native: 'Polski', code: 'pl' },
  { name: 'Swedish', native: 'Svenska', code: 'sv' },
  { name: 'Turkish', native: 'Türkçe', code: 'tr' },
  { name: 'Russian', native: 'Русский', code: 'ru' },
  { name: 'Ukrainian', native: 'Українська', code: 'uk' },
  { name: 'Arabic', native: 'العربية', code: 'ar' },
  { name: 'Hebrew', native: 'עברית', code: 'he' },
  { name: 'Hindi', native: 'हिन्दी', code: 'hi' },
  { name: 'Bengali', native: 'বাংলা', code: 'bn' },
  { name: 'Tamil', native: 'தமிழ்', code: 'ta' },
  { name: 'Thai', native: 'ไทย', code: 'th' },
  { name: 'Vietnamese', native: 'Tiếng Việt', code: 'vi' },
  { name: 'Indonesian', native: 'Bahasa Indonesia', code: 'id' },
  { name: 'Chinese (Simplified)', native: '简体中文', code: 'zh' },
  { name: 'Chinese (Traditional)', native: '繁體中文', code: 'zh-TW' },
  { name: 'Japanese', native: '日本語', code: 'ja' },
  { name: 'Korean', native: '한국어', code: 'ko' },
  { name: 'Greek', native: 'Ελληνικά', code: 'el' },
]

/** Collect every text element in the design (top-level + inside groups). */
function collectTexts(els: AnyElement[], out: TextElement[] = []): TextElement[] {
  for (const el of els) {
    if (el.type === 'text') out.push(el)
    else if (el.type === 'group') collectTexts(el.children, out)
  }
  return out
}

/** v0.6: collect table cells with text (tables at top level + inside groups). */
interface TableCellEntry {
  id: string
  index: number
  text: string
}
function collectCellTexts(els: AnyElement[], out: TableCellEntry[] = []): TableCellEntry[] {
  for (const el of els) {
    if (el.type === 'table') {
      const tb = el as TableElement
      tb.cells.forEach((c, i) => {
        if (c.text.trim()) out.push({ id: tb.id, index: i, text: c.text })
      })
    } else if (el.type === 'group') {
      collectCellTexts(el.children, out)
    }
  }
  return out
}

/** Canva "Translate" — AI-translate every text element in the design. */
export function TranslateDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const pages = useEditorStore((s) => s.pages)
  const translateTexts = useEditorStore((s) => s.translateTexts)
  const [lang, setLang] = useState<string | null>('mn')
  const [busy, setBusy] = useState(false)

  const texts = useMemo(() => collectTexts(pages.flatMap((p) => p.elements)), [pages])
  const cellEntries = useMemo(() => collectCellTexts(pages.flatMap((p) => p.elements)), [pages])
  const picked = LANGUAGES.find((l) => l.code === lang) ?? null

  const run = async () => {
    if (!picked || busy) return
    if (!texts.length && !cellEntries.length) return
    setBusy(true)
    try {
      const allTexts = [...texts.map((t) => t.text), ...cellEntries.map((c) => c.text)]
      const res = await fetch('/api/ai/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: `${picked.name} (${picked.native})`,
          texts: allTexts,
        }),
      })
      const data = (await res.json()) as { translations?: string[]; error?: string }
      if (!res.ok || !Array.isArray(data.translations) || data.translations.length !== allTexts.length) {
        toast({ title: 'Орчуулж чадсангүй', description: data.error ?? 'Дахин оролдоно уу.', variant: 'destructive' })
        return
      }
      const translations = data.translations
      // v0.6: text elements ride the store action (undoable)…
      if (texts.length) {
        translateTexts(texts.map((t, i) => ({ id: t.id, text: translations[i] })))
      }
      // …and table cell texts apply as element patches
      const cellsById = new Map<string, { index: number; text: string }[]>()
      cellEntries.forEach((c, k) => {
        const translated = translations[texts.length + k]
        const list = cellsById.get(c.id) ?? []
        list.push({ index: c.index, text: translated })
        cellsById.set(c.id, list)
      })
      const updateElements = useEditorStore.getState().updateElements
      const currentPageTables = pages.flatMap((p) => p.elements).filter((e) => e.type === 'table') as TableElement[]
      for (const [id, list] of cellsById) {
        const table = currentPageTables.find((t) => t.id === id)
        if (!table) continue
        const cells = table.cells.map((c, i) => {
          const hit = list.find((l) => l.index === i)
          return hit ? { ...c, text: hit.text } : c
        })
        updateElements([id], { cells })
      }
      const total = texts.length + cellEntries.length
      toast({ title: `Орчуулсан хэл — ${picked.native}`, description: `${total} бичвэрийг шинэчиллээ. Ctrl+Z дарж буцаана.` })
      onOpenChange(false)
    } catch {
      toast({ title: 'Одоогоор орчуулах боломжгүй байна.', variant: 'destructive' })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-[28px] bg-[#16181D] border-white/10 text-white sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold flex items-center gap-2">
            <Languages size={17} className="text-[#02C0CC]" /> Дизайн орчуулах
          </DialogTitle>
          <DialogDescription className="text-white/60">
            {texts.length + cellEntries.length
              ? `${pages.length} хуудасны нийт ${texts.length + cellEntries.length} бичвэрийг хүснэгтийн нүдтэй нь орчуулна. Элементүүдийн байрлал хэвээр үлдэнэ.`
              : 'Энэ дизайнд орчуулах бичвэр алга.'}
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-[46vh] overflow-y-auto cv-scroll pr-1">
          <div className="grid grid-cols-2 gap-1.5">
            {LANGUAGES.map((l) => {
              const active = lang === l.code
              return (
                <button
                  key={l.code}
                  onClick={() => setLang(active ? null : l.code)}
                  aria-pressed={active}
                  className={cn(
                    'flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 border text-left transition-colors',
                    active
                      ? 'bg-[#7630D7] border-transparent'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  )}
                >
                  <span className="min-w-0">
                    <span className="block text-[13px] font-semibold truncate">{l.native}</span>
                    <span className={cn('block text-[10.5px] truncate', active ? 'text-white/80' : 'text-white/45')}>{({ mn:'Монгол', es:'Испани', fr:'Франц', de:'Герман', pt:'Португал', it:'Итали', nl:'Нидерланд', pl:'Польш', sv:'Швед', tr:'Турк', ru:'Орос', uk:'Украин', ar:'Араб', he:'Еврей', hi:'Хинди', bn:'Бенгал', ta:'Тамил', th:'Тайланд', vi:'Вьетнам', id:'Индонез', zh:'Хятад (хялбаршуулсан)', 'zh-TW':'Хятад (уламжлалт)', ja:'Япон', ko:'Солонгос', el:'Грек' } as Record<string,string>)[l.code] ?? l.name}</span>
                  </span>
                  {active && <ArrowRight size={13} className="shrink-0 text-white/90" />}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <span className="text-[11px] text-white/45 flex items-center gap-1.5 min-w-0">
            <Globe size={12} className="shrink-0" />
            {picked ? `Орчуулах хэл — ${picked.native}` : 'Хэл сонгох'}
          </span>
          <Button
            className="btn-cv h-11 rounded-xl ml-auto px-5"
            disabled={!picked || (!texts.length && !cellEntries.length) || busy}
            onClick={() => void run()}
          >
            {busy ? <Loader2 size={15} className="mr-1.5 animate-spin" /> : <Languages size={15} className="mr-1.5" />}
            {busy ? 'Орчуулж байна…' : 'Орчуулах'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
