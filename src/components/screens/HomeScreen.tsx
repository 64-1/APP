import { motion } from 'framer-motion'
import { Check, Shield } from 'lucide-react'

type Props = {
  onOpenChat: () => void
  onOpenTrust: () => void
}

export function HomeScreen({ onOpenChat, onOpenTrust }: Props) {
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-gradient-to-b from-[#f5f3ff] via-white to-[#ecfeff] px-6 pb-8 pt-14">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="mb-2 text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6d5acd]/80">
          PairUpPeople
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-[2rem]">
          PUP
        </h1>
        <p className="mx-auto mt-3 max-w-[280px] text-[15px] leading-snug text-slate-600">
          A verified peer-matching app that helps young adults build real friendships.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.12, type: 'spring', stiffness: 260, damping: 22 }}
        className="mx-auto mt-8 flex size-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#6d5acd] to-[#8b5cf6] shadow-lg shadow-indigo-300/50"
      >
        <span className="text-4xl font-bold text-white">PUP</span>
      </motion.div>

      <div className="mt-auto space-y-4 pt-10">
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onOpenChat}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#5548b0] to-[#6d5acd] px-5 py-4 text-[15px] font-semibold text-white shadow-lg shadow-indigo-400/35 ring-1 ring-white/20 transition hover:brightness-[1.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5acd] focus-visible:ring-offset-2"
        >
          <Check className="size-5 text-emerald-300" strokeWidth={2.5} aria-hidden />
          Open PUPCHAT Demo
        </motion.button>

        <button
          type="button"
          onClick={onOpenTrust}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200/90 bg-white/80 py-3.5 text-sm font-medium text-slate-700 shadow-sm backdrop-blur transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5acd]/40"
        >
          <Shield className="size-4 text-teal-600" aria-hidden />
          Trust, verification & code of conduct
        </button>

        <p className="text-center text-[11px] leading-relaxed text-slate-500">
          PUP supports social connection and is not a substitute for professional mental health
          care. For urgent help in Singapore, contact SOS (1767) or your GP.
        </p>
      </div>
    </div>
  )
}
