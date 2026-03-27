import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Check, Shield, X } from 'lucide-react'
import { ONBOARDING_STEPS } from '../../data/demo'

type Props = {
  open: boolean
  onClose: () => void
  onComplete: () => void
}

export function OnboardingModal({ open, onClose, onComplete }: Props) {
  const [step, setStep] = useState(0)
  const total = ONBOARDING_STEPS.length

  function next() {
    if (step < total - 1) {
      setStep((s) => s + 1)
    } else {
      setStep(0)
      onComplete()
    }
  }

  function handleClose() {
    setStep(0)
    onClose()
  }

  const current = ONBOARDING_STEPS[step]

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
            className="fixed inset-0 z-40 bg-slate-900/45 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="onboard-title"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
            className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 mx-auto max-h-[min(82svh,600px)] max-w-[400px] overflow-hidden rounded-3xl border border-white/80 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div className="flex items-center gap-2">
                <span className="flex size-9 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <Shield className="size-5" strokeWidth={2} />
                </span>
                <div>
                  <h2 id="onboard-title" className="text-[17px] font-bold text-slate-900">
                    Welcome to PUP
                  </h2>
                  <p className="text-xs text-slate-500">How pairing works</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="flex size-9 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5acd]/45"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="px-5 py-5">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-3xl shadow-sm ring-1 ring-violet-100" aria-hidden>
                  {current.icon}
                </span>
                <div>
                  <h3 className="text-[16px] font-bold text-slate-900">{current.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{current.body}</p>
                </div>
              </div>

              <div className="mb-5 flex items-center gap-2">
                {ONBOARDING_STEPS.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 flex-1 rounded-full transition-colors duration-300 ${i <= step ? 'bg-[#6d5acd]' : 'bg-slate-100'}`}
                  />
                ))}
              </div>
              <p className="text-center text-xs text-slate-400">
                {step + 1} of {total}
              </p>
            </div>

            <div className="flex gap-2 border-t border-slate-100 px-5 py-4">
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5acd]/40"
              >
                Skip
              </button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={next}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5548b0] to-[#6d5acd] py-3 text-sm font-semibold text-white shadow-md shadow-indigo-300/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6d5acd]"
              >
                {step < total - 1 ? (
                  'Next'
                ) : (
                  <>
                    <Check className="size-4" />
                    Let's go
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  )
}
