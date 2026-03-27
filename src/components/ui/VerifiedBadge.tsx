import { BadgeCheck } from 'lucide-react'

export function VerifiedBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-0.5 rounded-full bg-teal-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-teal-700 ring-1 ring-teal-200/80 ${className}`}
      title="Verified profile"
    >
      <BadgeCheck className="size-3.5 shrink-0" strokeWidth={2.5} aria-hidden />
      Verified
    </span>
  )
}
