'use client'

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { LogoMark } from '@/components/logo'
import { Mail, Send, Phone } from 'lucide-react'

const contacts = [
  { label: 'Имэйл', value: 'business@rainy.studio', url: 'mailto:business@rainy.studio', icon: Mail },
  { label: 'Telegram', value: '@boroobro', url: 'https://t.me/boroobro', icon: Send },
  { label: 'Утас', value: '90220101', url: 'tel:+97690220101', icon: Phone },
]

export function RanvaAbout({open, onOpenChange}: {open:boolean; onOpenChange:(v:boolean)=>void}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md max-h-[90dvh] overflow-auto rounded-3xl bg-[#171923] text-white border-white/10">
        <DialogHeader>
          <LogoMark size={54} />
          <DialogTitle className="text-2xl">Ranva by Rainy</DialogTitle>
          <DialogDescription className="text-white/70">Монгол хэлээр постер, танилцуулга, сошиал нийтлэл бүтээх график засварлагч.</DialogDescription>
        </DialogHeader>
        <h3 className="font-semibold">Холбоо барих</h3>
        <div className="grid gap-2">
          {contacts.map(({label,value,url,icon:Icon}) => (
            <a key={url} href={url} target={url.startsWith('https:') ? '_blank' : undefined} rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3 hover:bg-white/10 focus-visible:outline-cyan-400">
              <Icon className="text-cyan-300" size={20} />
              <span><small className="block text-white/60">{label}</small>{value}</span>
            </a>
          ))}
        </div>
        <a className="text-sm text-cyan-300" href="https://github.com/ssboroo/Ranva-by-rainy/blob/main/LICENSE" target="_blank" rel="noreferrer">© 2026 ssboroo · MIT лиценз</a>
      </DialogContent>
    </Dialog>
  )
}
