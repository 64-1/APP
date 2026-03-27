import { AnimatePresence, motion } from 'framer-motion'
import { BookOpen, Camera, CheckCircle2, Shield, X } from 'lucide-react'
import { TRUST_COPY } from '../../data/demo'

type Props = {
  open: boolean
  onClose: () => void
}

export function VerificationModal({ open, onClose }: Props) {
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
            aria-labelledby="verify-title"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 mx-auto max-h-[min(78svh,640px)] max-w-[400px] overflow-hidden rounded-3xl border border-white/80 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div className="flex items-center gap-2">
                <span className="flex size-9 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <Shield className="size-5" strokeWidth={2} />
                </span>
                <div>
                  <h2 id="verify-title" className="text-[17px] font-bold text-slate-900">
                    Trust & verification
                  </h2>
                  <p className="text-xs text-slate-500">Reassuring, lightweight onboarding</p>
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

            <div className="space-y-4 overflow-y-auto px-5 py-4">
              <section className="rounded-2xl bg-violet-50/80 p-4 ring-1 ring-violet-100">
                <div className="flex gap-3">
                  <Camera className="size-5 shrink-0 text-[#6d5acd]" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">Photo verification</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {TRUST_COPY.verificationNote}
                    </p>
                  </div>
                </div>
              </section>

              <section className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <BookOpen className="size-4 text-slate-500" />
                  {TRUST_COPY.codeOfConductTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {TRUST_COPY.codeOfConduct}
                </p>
              </section>

              <section className="rounded-2xl border border-teal-100 bg-teal-50/50 p-4">
                <h3 className="text-sm font-semibold text-slate-900">Privacy</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {TRUST_COPY.privacyNote}
                </p>
              </section>

              <ul className="space-y-2 text-sm text-slate-600">
                {[
                  'Interests help us suggest one quality match — not an endless feed.',
                  'Report anything uncomfortable; our team reviews quickly.',
                ].map((line) => (
                  <li key={line} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                type="button"
                whileTap={{ scale: 0.99 }}
                onClick={onClose}
                className="w-full rounded-2xl bg-gradient-to-r from-[#6d5acd] to-[#7c6ae8] py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-300/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6d5acd]"
              >
                Got it — show me the demo
              </motion.button>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  )
}
