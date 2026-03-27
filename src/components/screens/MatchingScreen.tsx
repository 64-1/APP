import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { MATCHING_STEPS } from '../../data/demo'

type Props = {
  onComplete: () => void
  onBack: () => void
}

export function MatchingScreen({ onComplete, onBack }: Props) {
  const [stepIndex, setStepIndex] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const tick = () => {
      setStepIndex((i) => {
        if (i < MATCHING_STEPS.length - 1) return i + 1
        return i
      })
    }
    const id = setInterval(tick, 580)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (stepIndex === MATCHING_STEPS.length - 1) {
      const t = setTimeout(() => setDone(true), 700)
      return () => clearTimeout(t)
    }
  }, [stepIndex])

  useEffect(() => {
    if (done) {
      const t = setTimeout(onComplete, 600)
      return () => clearTimeout(t)
    }
  }, [done, onComplete])

  return (
    <div className="flex min-h-0 flex-1 flex-col items-center justify-center bg-gradient-to-b from-[#f5f3ff] via-white to-[#ecfeff] px-6 py-12">
      <motion.button
        type="button"
        whileTap={{ scale: 0.92 }}
        onClick={onBack}
        className="absolute left-3 top-3 flex size-10 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5acd]/50"
        aria-label="Go back"
      >
        <ArrowLeft className="size-5" />
      </motion.button>

      <div className="mb-10 flex flex-col items-center gap-4">
        <motion.div
          animate={{ scale: done ? [1, 1.15, 1] : [1, 1.06, 1] }}
          transition={{ duration: done ? 0.4 : 1.6, repeat: done ? 0 : Infinity, ease: 'easeInOut' }}
          className="flex size-20 items-center justify-center rounded-3xl bg-gradient-to-br from-[#6d5acd] to-[#8b5cf6] shadow-xl shadow-indigo-300/50"
        >
          <Sparkles className={`size-9 text-white ${done ? '' : 'animate-pulse'}`} />
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.p
            key={stepIndex}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="text-center text-sm font-medium text-slate-600"
          >
            {MATCHING_STEPS[stepIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="mb-8 w-full max-w-[240px] space-y-2">
        {MATCHING_STEPS.map((_, i) => {
          const isDone = i < stepIndex
          const isActive = i === stepIndex && !done
          return (
            <div key={i} className="flex items-center gap-2.5">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-slate-100">
                <motion.div
                  animate={{ scaleX: isDone || isActive ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                  className="h-full origin-left rounded-full bg-gradient-to-r from-[#6d5acd] to-[#7c6ae8]"
                  style={{ transformOrigin: 'left' }}
                />
              </div>
              <motion.span
                animate={{ opacity: isActive ? 1 : 0.4 }}
                className="size-1.5 shrink-0 rounded-full"
                style={{ background: isDone || isActive ? '#6d5acd' : '#d1d5db' }}
              />
            </div>
          )
        })}
      </div>

      <p className="text-center text-xs text-slate-400">
        One meaningful match at a time · Verified peers only
      </p>

      {done && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-sm font-semibold text-[#6d5acd]"
        >
          Match found! Opening your card…
        </motion.p>
      )}
    </div>
  )
}
