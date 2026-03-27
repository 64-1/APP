import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { DEMO_MATCH } from '../../data/demo'

type Props = {
  open: boolean
  onClose: () => void
}

export function WhyMatchModal({ open, onClose }: Props) {
  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-label="Close"
            className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="why-title"
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 340, damping: 30 }}
            className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 mx-auto max-h-[min(80svh,580px)] max-w-[400px] overflow-hidden rounded-3xl border border-white/80 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div className="flex items-center gap-2">
                <div className="flex size-9 items-center justify-center rounded-xl bg-violet-50 text-[#6d5acd]">
                  <span className="text-lg" aria-hidden>💜</span>
                </div>
                <div>
                  <h2 id="why-title" className="text-[16px] font-bold text-slate-900">
                    Why you matched
                  </h2>
                  <p className="text-xs text-slate-500">Intentional pairing, not an algorithm</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex size-9 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5acd]/45"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="space-y-3 overflow-y-auto px-5 py-4">
              <div className="mb-4 flex items-start gap-3 rounded-2xl bg-slate-50/80 p-4 ring-1 ring-slate-100">
                <img
                  src={DEMO_MATCH.avatarUrl}
                  alt=""
                  className="size-14 shrink-0 rounded-full object-cover ring-2 ring-white shadow"
                />
                <div>
                  <p className="text-sm font-bold text-slate-900">{DEMO_MATCH.displayName}</p>
                  <p className="mt-0.5 text-xs text-slate-500 italic">{DEMO_MATCH.vibe}</p>
                </div>
              </div>

              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Shared signals
              </p>
              <div className="space-y-2">
                {DEMO_MATCH.whyMatched.map(({ label, detail, icon }) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-3"
                  >
                    <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-base" aria-hidden>
                      {icon}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-slate-900">{label}</span>
                      <span className="mt-0.5 block text-xs text-slate-500">{detail}</span>
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="rounded-xl border border-teal-100 bg-teal-50/50 p-3">
                <p className="text-xs font-medium text-teal-700">
                  🔐 Both profiles completed photo verification. Match was confirmed by both sides before notification.
                </p>
              </div>
            </div>

            <div className="border-t border-slate-100 px-5 py-4">
              <motion.button
                type="button"
                whileTap={{ scale: 0.99 }}
                onClick={onClose}
                className="w-full rounded-2xl bg-gradient-to-r from-[#6d5acd] to-[#7c6ae8] py-3.5 text-sm font-semibold text-white shadow-md shadow-indigo-300/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6d5acd]"
              >
                Start chatting
              </motion.button>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  )
}
