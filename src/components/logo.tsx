import { cn } from '@/lib/utils'

/** Ranva by Rainy */
export function LogoMark({ className, size = 36 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="13" fill="#3349D6"/><path d="M13 37V11h13a9 9 0 0 1 3 17.5L37 37h-9l-9-11v11zm6-20v6h7a3 3 0 0 0 0-6z" fill="white" fillRule="evenodd"/><circle cx="36" cy="11" r="4" fill="#50EAD9"/></svg>
  )
}

/** Full wordmark lockup */
export function Logo({ className, size = 32 }: { className?: string; size?: number }) {
  return (
    <span className={cn('inline-flex items-center gap-2 select-none', className)}>
      <LogoMark size={size} />
      <span
        className="font-extrabold tracking-tight leading-none"
        style={{
          fontSize: size * 0.62,
          background: 'linear-gradient(120deg, #00C4CC 0%, #7D2AE8 55%, #FF5C8A 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
        }}
      >
        Ranva <span style={{ fontSize: "0.56em", whiteSpace: "nowrap" }}>by Rainy</span>
      </span>
    </span>
  )
}
