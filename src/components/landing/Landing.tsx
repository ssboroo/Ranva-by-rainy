'use client'

import { useState } from 'react'
import {
  ArrowRight,
  Shapes,
  Type,
  Image as ImageIcon,
  Download,
  Smartphone,
  Layers,
  Sparkles,
  Palette,
  Undo2,
  Presentation,
  Printer,
  Video,
  BadgeCheck,
  Heart,
  Star,
  Users,
  Bot,
  Server,
  ChevronDown,
  Check,
} from 'lucide-react'
import { Github, Instagram } from '@/components/icons/BrandIcons'
import { useAppStore } from '@/store/app-store'
import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/auth/client'

// ── Editor mockup (pure CSS, zero assets) ────────────────────

function EditorMockup() {
  return (
    <div className="relative w-full aspect-[16/10] rounded-2xl border border-black/10 bg-white shadow-2xl shadow-violet-900/10 overflow-hidden">
      {/* window chrome */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#F4F5F7] border-b border-black/5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5C8A]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FFD166]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#34C77B]" />
        <span className="ml-3 flex-1 max-w-[280px] h-4 rounded bg-white border border-black/5" />
      </div>
      <div className="flex h-[calc(100%-37px)]">
        {/* dark rail */}
        <div className="w-12 bg-[#17181D] flex flex-col items-center pt-3 gap-3">
          {[Presentation, Shapes, Type, ImageIcon, Layers].map((Icon, i) => (
            <div
              key={i}
              className={`h-8 w-8 rounded-lg flex items-center justify-center ${
                i === 0 ? 'bg-[#26272E] text-white' : 'text-white/45'
              }`}
            >
              <Icon size={15} />
            </div>
          ))}
        </div>
        {/* panel */}
        <div className="w-16 sm:w-24 bg-white border-r border-black/5 p-2 grid grid-cols-2 gap-2 content-start">
          {['#FF5C8A', '#00C4CC', '#7D2AE8', '#FFD166', '#34C77B', '#0F4C4C'].map((c) => (
            <div key={c} className="aspect-square rounded-md" style={{ background: c }} />
          ))}
        </div>
        {/* canvas workspace */}
        <div className="flex-1 bg-[#E9EAF0] flex items-center justify-center p-4">
          <div className="relative w-52 h-40 sm:w-64 sm:h-48 rounded-lg overflow-hidden shadow-lg" style={{ background: 'linear-gradient(135deg,#FF5C8A,#FFB84C)' }}>
            <div className="absolute top-3 left-3 w-8 h-8 rounded bg-white/80 animate-float" />
            <div className="absolute top-9 left-3 right-3">
              <div className="h-4 rounded bg-white/90 mb-1.5" style={{ width: '70%' }} />
              <div className="h-4 rounded bg-white/70" style={{ width: '45%' }} />
            </div>
            <div className="absolute bottom-3 left-3 h-4 w-20 rounded-full bg-[#1F2226]" />
            <div className="absolute -bottom-2 -right-2 text-4xl">✨</div>
            {/* selection handles */}
            <div className="absolute inset-3 border-2 border-[#00C4CC] rounded">
              {['-top-1 -left-1', '-top-1 -right-1', '-bottom-1 -left-1', '-bottom-1 -right-1'].map((pos) => (
                <span key={pos} className={`absolute ${pos} h-2.5 w-2.5 rounded-full bg-[#00C4CC] border-2 border-white`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Feature cards ────────────────────────────────────────────

const FEATURES = [
  {
    icon: Shapes,
    title: 'Чирж байрлуулах засварлагч',
    text: 'Дүрс, шугам, зураг, стикерээ чирж зөөх, эргүүлэх, хэмжээг нь өөрчлөх боломжтой.',
  },
  {
    icon: Type,
    title: 'Үсгийн хэвийн сонголт',
    text: 'Google Fonts-ийн 369 үсгийн хэвээс сонгож, өнгө, зай, зэрэгцүүлэлтээ тохируулаарай.',
  },
  {
    icon: Palette,
    title: 'Төрөл бүрийн загвар',
    text: 'Instagram нийтлэл, стори, танилцуулга, постер, лого зэрэг 366 загварыг үнэгүй ашиглаарай.',
  },
  {
    icon: Layers,
    title: 'Давхарга ба ухаалаг чиглүүлэгч',
    text: 'Давхаргын дарааллыг сольж, элементүүдийг түгжиж, чиглүүлэгч шугамаар зэрэгцүүлээрэй.',
  },
  {
    icon: Undo2,
    title: 'Үйлдлийн түүх ба автомат хадгалалт',
    text: 'Товчлуурын хослолоор үйлдлээ буцаах, дахин хийх боломжтой. Өөрчлөлтийг автоматаар хадгална.',
  },
  {
    icon: Download,
    title: 'Олон форматаар хадгалах',
    text: 'PNG, JPG, WebP, SVG, PDF, PPTX, GIF болон видео хэлбэрээр усан тэмдэггүй, гурав хүртэл дахин өндөр нягтаршилтай хадгалаарай.',
  },
  {
    icon: Smartphone,
    title: 'Бүх төхөөрөмж дээр ажиллана',
    text: 'Компьютер, таблет, утасны дэлгэцэд тохирно. Мэдрэгчтэй дэлгэц дээр хуруугаараа засварлаж болно.',
  },
  {
    icon: Heart,
    title: 'Үнэгүй, нээлттэй эхтэй',
    text: 'MIT лицензтэй нээлттэй эхийг өөрийн сервер дээр ажиллуулж болно.',
  },
]

/** v0.26: the three big differentiators — real-time collab, AI with your
 *  own key, and one-command self-hosting. Each maps to something the
 *  commercial tools charge for or lock away. */
const BIG_FEATURES = [
  {
    icon: Users,
    title: 'Хамтдаа зэрэг засварлах',
    text: 'Холбоосоор бусдыг уриарай. Хамтран ажиллагчдын заагч, сонголт, засвар шууд харагдана.',
    accent: 'from-[#02C0CC] to-[#0090AA]',
  },
  {
    icon: Bot,
    title: 'Хиймэл оюунт туслах',
    text: 'Давхардлыг засах, байрлал тэнцүүлэх, дэвсгэр арилгах хэрэгслүүдтэй. Төхөөрөмж дээрээ ажиллуулах эсвэл өөрийн API түлхүүрийг ашиглаарай.',
    accent: 'from-[#7630D7] to-[#9B6BFF]',
  },
  {
    icon: Server,
    title: 'Нэг командаар сервертээ суулгах',
    text: 'Дизайнаа өөрийн PostgreSQL санд хадгална. Docker Compose ашиглан засварлагч, хамтын ажиллагааны үйлчилгээ, загваруудаа нэг дор ажиллуулаарай.',
    accent: 'from-[#FF5C8A] to-[#FF8A5C]',
  },
]

const TEMPLATE_SHOWCASE = [
  { label: 'Instagram нийтлэл', from: '#FF5C8A', to: '#FFB84C', icon: Instagram, title: 'ИХ ХЯМДРАЛ' },
  { label: 'Стори', from: '#B8E986', to: '#7ED957', icon: Instagram, title: 'ШИНЭ ЗАГВАР' },
  { label: 'Танилцуулга', from: '#FFFFFF', to: '#E8F6F7', icon: Presentation, title: 'Nimbus', dark: true },
  { label: 'Зурагт хуудас', from: '#FFD166', to: '#FFC93C', icon: Printer, title: 'АМЬД ХӨГЖИМ', dark: true },
  { label: 'Нүүр зураг', from: '#0D1117', to: '#161B22', icon: Video, title: 'ШИЛДЭГ 10 AI' },
  { label: 'Лого', from: '#FFFFFF', to: '#F4F5F7', icon: BadgeCheck, title: 'NOVA', dark: true },
]

/** v0.26: short FAQ answering the questions new visitors actually ask. */
const FAQ = [
  {
    q: 'Үнэхээр үнэгүй юу?',
    a: 'Тийм. MIT лицензтэй. Усан тэмдэг, татах тооны хязгаар, төлбөртэй элемент байхгүй.',
  },
  {
    q: 'Заавал бүртгүүлэх үү?',
    a: 'Үгүй. Шууд дизайн хийж эхэлж болно. Бүртгүүлбэл дизайнаа хувийн горимд хадгалж, өөр төхөөрөмжөөс нэвтрэх боломжтой.',
  },
  {
    q: 'Хиймэл оюун миний мэдээллийг хэрхэн ашигладаг вэ?',
    a: 'Дотоод горимд тооцооллыг хөтөч дээр хийнэ. Гаднын үйлчилгээ сонговол серверээр дамжуулан өөрийн API түлхүүрийг ашиглаж болно.',
  },
  {
    q: 'Хиймэл оюунт агент холбож болох уу?',
    a: 'Болно. MCP серверээр Claude, Cursor зэрэг програмыг холбож өөрийн дизайныг үүсгэж, засварлуулна.',
  },
  {
    q: 'Ямар форматаар татаж болох вэ?',
    a: 'PNG, JPG, WebP, SVG, PDF, PPTX, GIF болон видео хэлбэрээр усан тэмдэггүй хадгална.',
  },
  {
    q: 'Өөрийн сервер дээр яаж ажиллуулах вэ?',
    a: 'Эх кодыг татаж, орчны тохиргоог бөглөөд Docker Compose ашиглан ажиллуулна. Суулгах зааврыг README файлаас үзээрэй.',
  },
]

function FaqItem({ q, a, defaultOpen = false }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="rounded-2xl border border-black/8 bg-white overflow-hidden">
      <button
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="text-[15px] font-bold">{q}</span>
        <ChevronDown size={17} className={`shrink-0 text-muted-foreground transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{a}</p>}
    </div>
  )
}

export function Landing() {
  const goDashboard = useAppStore((s) => s.goDashboard)
  const { user } = useAuth()

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* ── Nav ── */}
      <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur-lg">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Ranva by Rainy нүүр">
            <Logo size={30} />
          </button>
          <div className="hidden md:flex items-center gap-1 text-sm font-medium text-muted-foreground">
            <a href="#features" className="px-3 py-2 rounded-lg hover:bg-black/5 hover:text-foreground transition">Боломжууд</a>
            <a href="#collab" className="px-3 py-2 rounded-lg hover:bg-black/5 hover:text-foreground transition">Хамтран ажиллах</a>
            <a href="#templates" className="px-3 py-2 rounded-lg hover:bg-black/5 hover:text-foreground transition">Бэлэн загвар</a>
            <a href="#faq" className="px-3 py-2 rounded-lg hover:bg-black/5 hover:text-foreground transition">Түгээмэл асуулт</a>
            <a href="#opensource" className="px-3 py-2 rounded-lg hover:bg-black/5 hover:text-foreground transition">Нээлттэй эх</a>
          </div>
          <div className="flex items-center gap-2">
            <a href="https://github.com/ssboroo/Ranva-by-rainy" target="_blank" rel="noreferrer">
              <Button variant="ghost" size="sm" className="rounded-full gap-1.5">
                <Github size={16} /> <span className="hidden sm:inline">GitHub</span>
              </Button>
            </a>
            {user && (
              <span className="hidden sm:inline text-xs font-medium text-muted-foreground">
                @{user.username}
              </span>
            )}
            <Button size="sm" className="btn-brand-gradient rounded-full px-4" onClick={goDashboard}>
              {user ? 'Миний дизайн руу буцах' : 'Дизайн эхлүүлэх'}
            </Button>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        {/* ── Hero ── */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-gradient-soft" aria-hidden="true" />
          {/* aurora blobs — subtle, GPU-cheap */}
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full blur-3xl opacity-20 bg-[#7D2AE8] animate-float" aria-hidden="true" />
          <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full blur-3xl opacity-20 bg-[#00C4CC] animate-float" style={{ animationDelay: '2s' }} aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-28 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-1.5 text-xs font-semibold text-[#7D2AE8] shadow-sm animate-fade-up">
              <Sparkles size={14} /> Үнэгүй · Бүртгэл шаардахгүй · MIT лицензтэй · Өөрийн серверт суулгах боломжтой
            </div>
            <h1 className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] animate-fade-up delay-100">
              Санаагаа загвар болгоорой.
              <br />
              <span className="text-brand-gradient">Хүн бүрд үнэгүй.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground animate-fade-up delay-200">
              Ranva by Rainy дээр сошиал нийтлэл, танилцуулга, зурагт хуудас, лого бүтээж,
              хиймэл оюуны тусламжтайгаар багийнхантайгаа хамт засварлаарай.
              Drag, drop, export — right in your browser, on any device.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-up delay-300">
              <Button size="lg" className="btn-brand-gradient rounded-full px-8 text-base h-12 gap-2" onClick={goDashboard}>
                Үнэгүй эхлэх <ArrowRight size={18} />
              </Button>
              <a href="https://github.com/ssboroo/Ranva-by-rainy" target="_blank" rel="noreferrer" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="rounded-full px-8 text-base h-12 gap-2 w-full sm:w-auto">
                  <Github size={18} /> GitHub дээр од өгөх
                </Button>
              </a>
            </div>
            {/* hero proof line */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground animate-fade-up delay-300">
              {['Банкны карт шаардахгүй', 'Усан тэмдэггүй', '8 форматаар хадгална', 'Өөрийн сервер дээр ажиллуулж болно'].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5">
                  <Check size={13} className="text-[#12A594]" /> {t}
                </span>
              ))}
            </div>
            <div className="mt-14 sm:mt-20 animate-fade-up delay-300">
              <EditorMockup />
            </div>
          </div>
        </section>

        {/* ── Stats strip ── */}
        <section className="border-y border-black/5 bg-[#FAFAFC]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 grid grid-cols-2 sm:grid-cols-5 gap-6 text-center">
            {[
              ['MIT', 'license'],
              ['369', 'fonts'],
              ['366', 'templates'],
              ['160+', 'stickers'],
              ['562+', 'icons'],
            ].map(([num, label]) => (
              <div key={label}>
                <div className="text-3xl sm:text-4xl font-extrabold text-brand-gradient">{num}</div>
                <div className="mt-1 text-sm text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Big differentiators: collab / AI / self-host ── */}
        <section id="collab" className="mx-auto max-w-7xl px-4 sm:px-6 py-20 sm:py-28">
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Багаараа ажиллахад{' '}
              <span className="text-brand-gradient">үнэ төлбөргүй</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Засварлагч, хиймэл оюунт туслах, хамтын ажлын талбар
              бүгд Ranva by Rainy-д багтсан.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-5">
            {BIG_FEATURES.map((f) => (
              <div
                key={f.title}
                className="group rounded-3xl border border-black/8 bg-white p-7 hover:shadow-xl hover:shadow-black/5 transition-all hover:-translate-y-1"
              >
                <div className={`h-12 w-12 rounded-2xl flex items-center justify-center text-white shadow-lg bg-gradient-to-br ${f.accent} group-hover:scale-105 transition-transform`}>
                  <f.icon size={22} />
                </div>
                <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
                <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Features grid ── */}
        <section id="features" className="bg-[#FAFAFC] border-y border-black/5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-20 sm:py-28">
            <h2 className="text-center text-3xl sm:text-4xl font-extrabold tracking-tight">
              Дизайн хийхэд хэрэгтэй <span className="text-brand-gradient">бүх зүйл</span>
            </h2>
            <p className="mt-4 text-center text-muted-foreground max-w-2xl mx-auto">
              Өдөр тутам ашигладаг дизайны хэрэгслүүдээ
              нэг дороос үнэгүй ашиглаарай.
            </p>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {FEATURES.map((f) => (
                <div
                  key={f.title}
                  className="group rounded-2xl border border-black/8 bg-white p-6 hover:shadow-lg hover:shadow-black/5 hover:border-[#00C4CC]/40 transition-all"
                >
                  <div className="h-11 w-11 rounded-xl flex items-center justify-center bg-brand-gradient-soft text-[#7D2AE8] group-hover:scale-105 transition-transform">
                    <f.icon size={20} />
                  </div>
                  <h3 className="mt-4 font-bold">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Templates ── */}
        <section id="templates" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="text-center">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Бэлэн загвараас <span className="text-brand-gradient">эхлэх</span>
              </h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                Платформ бүрд тохирсон хэмжээ, загвараас сонгоод хүссэнээрээ өөрчлөөрэй.
                Бүх загвар үнэгүй.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {TEMPLATE_SHOWCASE.map((t) => (
                <button
                  key={t.label}
                  onClick={goDashboard}
                  className="group text-left"
                  aria-label={`Open ${t.label} templates`}
                >
                  <div
                    className="aspect-[4/5] rounded-xl overflow-hidden shadow-sm group-hover:shadow-xl group-hover:-translate-y-1 transition-all flex flex-col items-center justify-center gap-3 border border-black/5"
                    style={{ background: `linear-gradient(140deg, ${t.from}, ${t.to})` }}
                  >
                    <t.icon size={22} className={t.dark ? 'text-[#1F2226]' : 'text-white'} />
                    <div className={`text-sm font-extrabold tracking-wide ${t.dark ? 'text-[#1F2226]' : 'text-white'}`}>
                      {t.title}
                    </div>
                  </div>
                  <div className="mt-2 text-sm font-medium text-center group-hover:text-[#7D2AE8] transition-colors">
                    {t.label}
                  </div>
                </button>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Button variant="outline" className="rounded-full px-6 gap-2" onClick={goDashboard}>
                366 загварыг бүгдийг харах <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </section>

        {/* ── FAQ (v0.26) ── */}
        <section id="faq" className="bg-[#FAFAFC] border-y border-black/5 py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="text-center text-3xl sm:text-4xl font-extrabold tracking-tight">
              Түгээмэл асуулт, <span className="text-brand-gradient">хариулт</span>
            </h2>
            <div className="mt-10 space-y-3">
              {FAQ.map((f, i) => (
                <FaqItem key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Open source ── */}
        <section id="opensource" className="mx-auto max-w-7xl px-4 sm:px-6 py-20 sm:py-28">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-1.5 text-xs font-semibold text-[#7D2AE8] shadow-sm">
                <Star size={14} /> Нээлттэй хөгжүүлэлт
              </div>
              <h2 className="mt-5 text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Таны мэдэлд байх <span className="text-brand-gradient">дизайны хэрэгсэл</span>
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Эх код GitHub дээр MIT лицензтэй нээлттэй.
                Бүтээлээ бүрэн чанараар нь татаж, программыг өөрийн серверт
                суулгаж, хэрэгцээндээ тохируулан хөгжүүлээрэй.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a href="https://github.com/ssboroo/Ranva-by-rainy" target="_blank" rel="noreferrer">
                  <Button size="lg" className="btn-brand-gradient rounded-full px-8 gap-2 h-12 w-full sm:w-auto">
                    <Github size={18} /> Эх код үзэх
                  </Button>
                </a>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8 h-12 w-full sm:w-auto"
                  onClick={goDashboard}
                >
                  Одоо турших
                </Button>
              </div>
            </div>
            {/* terminal framed like the editor mockup above — same window-chrome motif */}
            <div className="rounded-2xl border border-black/10 bg-white shadow-2xl shadow-violet-900/10 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2.5 bg-[#F4F5F7] border-b border-black/5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5C8A]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FFD166]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#34C77B]" />
                <span className="ml-2 text-xs font-medium text-muted-foreground">Терминал — Ranva by Rainy</span>
              </div>
              <div className="font-mono text-xs sm:text-sm leading-relaxed bg-[#17181D] p-5 overflow-x-auto">
                <div className="text-white/40"># clone &amp; run your own Canva alternative</div>
                <div><span className="text-[#FF5C8A]">$</span> <span className="text-white/90">git clone https://github.com/ssboroo/Ranva-by-rainy</span></div>
                <div><span className="text-[#FF5C8A]">$</span> <span className="text-white/90">cd Ranva-by-rainy &amp;&amp; bun install</span></div>
                <div><span className="text-[#FF5C8A]">$</span> <span className="text-white/90">bun run db:push &amp;&amp; bun run db:seed</span></div>
                <div><span className="text-[#FF5C8A]">$</span> <span className="text-white/90">bun run dev</span></div>
                <div className="mt-3 text-[#34C77B]">✓ ready on http://localhost:3000</div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Final CTA (v0.26) ── */}
        <section className="relative overflow-hidden border-t border-black/5">
          <div className="absolute inset-0 bg-brand-gradient-soft" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl px-4 sm:px-6 py-20 sm:py-24 text-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Дараагийн бүтээлээ <span className="text-brand-gradient">нэг товшилтоор эхлээрэй</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Бүртгэл, банкны карт шаардахгүй. Усан тэмдэггүйгээр бүтээлээ хадгалаарай.
            </p>
            <Button size="lg" className="btn-brand-gradient rounded-full px-10 text-base h-13 gap-2 mt-8 py-3.5" onClick={goDashboard}>
              Дизайн эхлүүлэх <ArrowRight size={18} />
            </Button>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="mt-auto border-t border-black/5 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Logo size={24} />
            <span className="text-sm text-muted-foreground">
              © 2026 ssboroo · Ranva by Rainy · MIT лиценз
              <span className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm">
                <a href="mailto:business@rainy.studio">business@rainy.studio</a>
                <a href="https://t.me/boroobro" target="_blank" rel="noreferrer">@boroobro</a>
                <a href="tel:+97690220101">90220101</a>
              </span>
            </span>
          </div>
          <div className="flex items-center gap-5 text-sm text-muted-foreground">
            <a href="https://github.com/ssboroo/Ranva-by-rainy" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
              <Github size={15} /> GitHub
            </a>
            <a href="https://github.com/ssboroo/Ranva-by-rainy/blob/main/LICENSE" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">Эх код ба лиценз</a>
            <a href="#features" className="hover:text-foreground transition-colors">Боломжууд</a>
            <a href="#faq" className="hover:text-foreground transition-colors">Түгээмэл асуулт</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
