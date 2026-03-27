import { motion } from 'framer-motion'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { DEMO_MATCH } from '../../data/demo'
import { VerifiedBadge } from '../ui/VerifiedBadge'

type Props = {
  onStartChat: () => void
  onWhyMatched: () => void
  onBack: () => void
  userInterests: string[]
}

export function MatchFoundScreen({ onStartChat, onWhyMatched, onBack, userInterests }: Props) {
  // Show the intersection of user + match interests; fall back to match's defaults if empty
  const matchDefaults: readonly string[] = DEMO_MATCH.interests
  const sharedInterests: string[] = userInterests.length > 0
    ? matchDefaults.filter((i) => userInterests.includes(i))
    : [...matchDefaults]

  // Use the shared interests for the card
  const displayInterests: string[] = sharedInterests.length > 0 ? sharedInterests : [...matchDefaults]
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-gradient-to-b from-[#f5f3ff] via-white to-[#ecfeff]">
      <div className="flex items-center px-3 pt-1">
        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={onBack}
          className="flex size-10 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5acd]/50"
          aria-label="Go back"
        >
          <ArrowLeft className="size-5" />
        </motion.button>
        <p className="ml-1 text-xs font-semibold uppercase tracking-wide text-[#6d5acd]/80">
          New match
        </p>
      </div>

      <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-6 py-4">
        <motion.div
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          className="w-full max-w-[320px] overflow-hidden rounded-3xl border border-white/90 bg-white shadow-xl shadow-indigo-200/40"
        >
          <div className="relative flex flex-col items-center px-6 pb-6 pt-8">
            <motion.div
              initial={{ scale: 0, rotate: -8 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.15, type: 'spring', stiffness: 300, damping: 18 }}
              className="absolute -top-5 left-1/2 flex size-12 -translate-x-1/2 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6d5acd] to-[#8b5cf6] shadow-lg shadow-indigo-300/50"
            >
              <Sparkles className="size-6 text-white" />
            </motion.div>

            <div className="mb-1 mt-4 flex items-center gap-1.5">
              <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-700 ring-1 ring-rose-100">
                Matched today
              </span>
            </div>

            <div className="relative mb-4 mt-2">
              <img
                src={DEMO_MATCH.avatarUrl}
                alt={DEMO_MATCH.displayName}
                className="size-24 rounded-full object-cover ring-4 ring-white shadow-lg"
              />
              <span className="absolute bottom-1 right-1 size-4 rounded-full border-2 border-white bg-emerald-500" />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-1.5">
              <h2 className="text-xl font-bold text-slate-900">{DEMO_MATCH.displayName}</h2>
              <VerifiedBadge />
            </div>
            <p className="mt-1 text-sm text-slate-500">{DEMO_MATCH.ageRange} · {DEMO_MATCH.locale}</p>

            <p className="mt-2 text-center text-sm italic leading-relaxed text-slate-600">
              {DEMO_MATCH.vibe}
            </p>

            <div className="mt-4 flex flex-wrap justify-center gap-1.5">
              {displayInterests.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-violet-50 px-2.5 py-1 text-xs font-medium text-[#6d5acd] ring-1 ring-violet-100"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-4 w-full rounded-xl bg-teal-50/70 px-3 py-2.5 text-center ring-1 ring-teal-100">
              <p className="text-xs font-medium text-teal-700">
                🔐 Both users completed profile verification
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 px-5 py-4">
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={onStartChat}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#5548b0] to-[#6d5acd] py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-indigo-300/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6d5acd]"
            >
              Start chat
            </motion.button>
            <button
              type="button"
              onClick={onWhyMatched}
              className="mt-2 w-full rounded-xl py-2 text-sm font-medium text-slate-500 transition hover:text-slate-800 focus:outline-none"
            >
              See why you matched →
            </button>
          </div>
        </motion.div>
      </div>

      <p className="pb-5 text-center text-[11px] text-slate-400">
        One match · quality over quantity · not a dating app
      </p>
    </div>
  )
}
