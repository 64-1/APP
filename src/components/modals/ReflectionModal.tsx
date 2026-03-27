import { AnimatePresence, motion } from 'framer-motion'
import { HeartHandshake, PauseCircle, RefreshCw, X } from 'lucide-react'
import type { ReactNode } from 'react'

type Props = {
  open: boolean
  onClose: () => void
  onChoose: (choice: 'continue' | 'rematch' | 'pause') => void
}

export function ReflectionModal({ open, onClose, onChoose }: Props) {
  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-label="Close dialog"
            className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="refl-title"
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 340, damping: 30 }}
            className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 mx-auto max-w-[400px] overflow-hidden rounded-3xl border border-white/80 bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 px-5 py-4">
              <div className="flex gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-[#6d5acd]">
                  <HeartHandshake className="size-5" strokeWidth={2} />
                </span>
                <div>
                  <h2 id="refl-title" className="text-[17px] font-bold text-slate-900">
                    After your meet-up
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    How did the connection feel? This helps us keep PUP supportive — not clinical,
                    just human.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex size-9 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5acd]/45"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="space-y-3 px-5 py-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Next step
              </p>
              <div className="space-y-2">
                <ChoiceRow
                  icon={<HeartHandshake className="size-5 text-emerald-600" />}
                  title="Continue with this match"
                  subtitle="Keep building your friendship at your pace."
                  onClick={() => onChoose('continue')}
                />
                <ChoiceRow
                  icon={<RefreshCw className="size-5 text-[#6d5acd]" />}
                  title="Request a rematch later"
                  subtitle="Pause this chat when you’re ready for someone new."
                  onClick={() => onChoose('rematch')}
                />
                <ChoiceRow
                  icon={<PauseCircle className="size-5 text-slate-500" />}
                  title="Pause participation"
                  subtitle="Take a break — your wellbeing comes first."
                  onClick={() => onChoose('pause')}
                />
              </div>
              <p className="pt-1 text-center text-[10px] leading-relaxed text-slate-400">
                PUP is a digital befriending layer, not emergency or crisis care.
              </p>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  )
}

function ChoiceRow({
  icon,
  title,
  subtitle,
  onClick,
}: {
  icon: ReactNode
  title: string
  subtitle: string
  onClick: () => void
}) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className="flex w-full items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/90 p-3.5 text-left transition hover:border-violet-200 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5acd]/40"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-slate-100">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-slate-900">{title}</span>
        <span className="mt-0.5 block text-xs leading-snug text-slate-500">{subtitle}</span>
      </span>
    </motion.button>
  )
}
