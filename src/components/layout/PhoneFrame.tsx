import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
}

export function PhoneFrame({ children, className = '' }: Props) {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-4 pb-10 pt-8 sm:p-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={[
          'relative flex h-[min(820px,92svh)] w-full max-w-[390px] flex-col overflow-hidden rounded-[2.5rem] border border-white/70 bg-white/90 shadow-[var(--shadow-pup-soft)] backdrop-blur-xl',
          'ring-1 ring-slate-200/80',
          className,
        ].join(' ')}
      >
        <div
          className="pointer-events-none absolute inset-x-10 top-0 h-7 rounded-b-2xl bg-slate-900/90"
          aria-hidden
        />
        <div className="relative flex min-h-0 flex-1 flex-col pt-3">{children}</div>
      </motion.div>
    </div>
  )
}
