import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, FileText, Shield, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { TRUST_COPY } from '../../data/demo'

type Props = {
  open: boolean
  onClose: () => void
}

export function ChatSafetySheet({ open, onClose }: Props) {
  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-label="Close menu"
            className="fixed inset-0 z-40 bg-slate-900/35 backdrop-blur-[2px]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 mx-auto max-w-[400px] overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
              <span className="text-sm font-semibold text-slate-900">Safety & support</span>
              <button
                type="button"
                onClick={onClose}
                className="flex size-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5acd]/45"
                aria-label="Close"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="p-2">
              <SheetButton
                icon={<AlertTriangle className="size-5 text-amber-600" />}
                label="Report concern"
                hint="We review reports quickly and confidentially."
                onClick={onClose}
              />
              <SheetButton
                icon={<FileText className="size-5 text-slate-600" />}
                label={TRUST_COPY.codeOfConductTitle}
                hint="Short, clear expectations for everyone."
                onClick={onClose}
              />
              <SheetButton
                icon={<Shield className="size-5 text-teal-600" />}
                label="Privacy & data"
                hint={TRUST_COPY.privacyNote}
                onClick={onClose}
              />
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  )
}

function SheetButton({
  icon,
  label,
  hint,
  onClick,
}: {
  icon: ReactNode
  label: string
  hint: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-start gap-3 rounded-xl p-3 text-left transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6d5acd]/30"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-slate-50">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-slate-900">{label}</span>
        <span className="mt-0.5 block text-xs text-slate-500">{hint}</span>
      </span>
    </button>
  )
}
