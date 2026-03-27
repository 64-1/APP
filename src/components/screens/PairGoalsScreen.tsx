import { motion } from 'framer-motion'
import {
  CalendarHeart,
  Flag,
  HeartHandshake,
  Sparkles,
  Star,
  Sun,
  ThumbsUp,
  X,
} from 'lucide-react'
import {
  DEMO_MATCH,
  FRIENDSHIP_PROGRESS,
  ICEBREAKER_PROMPT,
  SHARED_GOAL,
} from '../../data/demo'
import { ConversationHeader } from './ConversationHeader'
import { TabStrip, type MainTab } from './TabStrip'

type Props = {
  activeTab: MainTab
  onTabChange: (t: MainTab) => void
  onBack: () => void
  onProposeGoal: () => void
  onAnswerIcebreaker: () => void
  onWeeklyMeetup: () => void
  onReflection: () => void
  onHeart: () => void
}

const cardEnter = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
}

export function PairGoalsScreen({
  activeTab,
  onTabChange,
  onBack,
  onProposeGoal,
  onAnswerIcebreaker,
  onWeeklyMeetup,
  onReflection,
  onHeart,
}: Props) {
  const xpPct = Math.min(
    100,
    (FRIENDSHIP_PROGRESS.xp / FRIENDSHIP_PROGRESS.xpToNext) * 100,
  )

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-gradient-to-b from-[#faf9ff] to-[#f0fdfa]">
      <ConversationHeader variant="goals" onBack={onBack} onHeart={onHeart} />
      <TabStrip active={activeTab} onChange={onTabChange} />

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-3 py-4 pb-6">
        <motion.article
          {...cardEnter}
          transition={{ delay: 0.02 }}
          className="overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-400/95 to-teal-500/95 p-[1px] shadow-[var(--shadow-pup-card)]"
        >
          <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/25 text-white">
                <Sun className="size-5" strokeWidth={2} />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-[15px] font-bold text-white">
                  Icebreakers — get to know each other
                </h3>
                <p className="mt-1 text-xs font-medium text-emerald-50/95">
                  Short prompts, no awkward small talk forever.
                </p>
              </div>
            </div>
            <p className="mt-3 rounded-xl bg-white/95 px-3 py-2.5 text-[14px] font-medium leading-snug text-slate-800 shadow-sm">
              {ICEBREAKER_PROMPT}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={onAnswerIcebreaker}
                className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-teal-800 shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                Answer together
              </motion.button>
              <button
                type="button"
                className="flex size-10 items-center justify-center rounded-xl bg-white/20 text-white transition hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                aria-label="Like prompt"
              >
                <ThumbsUp className="size-4" />
              </button>
              <button
                type="button"
                className="flex size-10 items-center justify-center rounded-xl bg-white/15 text-white/90 transition hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                aria-label="Dismiss prompt"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>
        </motion.article>

        <motion.article
          {...cardEnter}
          transition={{ delay: 0.06 }}
          className="rounded-2xl border border-violet-100 bg-white p-4 shadow-[var(--shadow-pup-card)]"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-[#6d5acd]">
                <Flag className="size-5" strokeWidth={2} />
              </span>
              <div>
                <h3 className="text-[15px] font-bold text-slate-900">
                  Shared goal — build something together
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Turn chat into a plan · nudges toward offline time
                </p>
              </div>
            </div>
            <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700 ring-1 ring-emerald-100">
              {SHARED_GOAL.status}
            </span>
          </div>
          <p className="mt-3 text-[15px] font-semibold text-slate-800">
            {SHARED_GOAL.title}
          </p>
          <p className="mt-1 text-xs text-slate-500">{SHARED_GOAL.subtitle}</p>
          <div className="mt-3">
            <div className="mb-1 flex justify-between text-[11px] font-medium text-slate-500">
              <span>
                {SHARED_GOAL.progress.done} of {SHARED_GOAL.progress.total} steps
              </span>
              <span>{SHARED_GOAL.progress.percent}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${SHARED_GOAL.progress.percent}%` }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#6d5acd] to-orange-400"
              />
            </div>
          </div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.99 }}
            onClick={onProposeGoal}
            className="mt-4 w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 text-sm font-semibold text-slate-800 transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5acd]/40"
          >
            Propose a goal here
          </motion.button>
          <button
            type="button"
            onClick={onProposeGoal}
            className="mt-2 w-full rounded-xl bg-gradient-to-r from-[#6d5acd] to-[#7c6ae8] py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-300/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6d5acd]"
          >
            Propose it!
          </button>
        </motion.article>

        <motion.article
          {...cardEnter}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-slate-100 bg-white/90 p-4 shadow-sm"
        >
          <div className="flex items-center gap-2">
            <Star className="size-5 text-amber-500" strokeWidth={2} />
            <h3 className="text-[15px] font-bold text-slate-900">Friendship level</h3>
          </div>
          <p className="mt-2 text-sm text-slate-600">
            Level {FRIENDSHIP_PROGRESS.level} — {FRIENDSHIP_PROGRESS.title}{' '}
            {FRIENDSHIP_PROGRESS.emoji}
          </p>
          <p className="mt-1 text-xs font-medium text-slate-500">
            {FRIENDSHIP_PROGRESS.xp} XP · healthy streaks, not endless scrolling
          </p>
          <p className="mt-3 text-[11px] font-medium text-slate-500">
            Progress to level {FRIENDSHIP_PROGRESS.level + 1}
          </p>
          <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#6d5acd] via-violet-400 to-orange-400"
              style={{ width: `${xpPct}%` }}
            />
          </div>
          <p className="mt-1 text-right text-[10px] text-slate-400">
            {FRIENDSHIP_PROGRESS.xp} / {FRIENDSHIP_PROGRESS.xpToNext} XP
          </p>
        </motion.article>

        <motion.button
          type="button"
          {...cardEnter}
          transition={{ delay: 0.14 }}
          onClick={onWeeklyMeetup}
          className="flex w-full items-center gap-3 rounded-2xl border border-teal-100 bg-gradient-to-r from-teal-50 to-cyan-50 p-4 text-left shadow-sm transition hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/50"
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal-600 shadow-sm ring-1 ring-teal-100">
            <CalendarHeart className="size-5" strokeWidth={2} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-bold text-slate-900">
              Plan an offline meet-up this week
            </span>
            <span className="mt-0.5 block text-xs text-slate-600">
              Public spot first · text a friend where you’re going
            </span>
          </span>
          <Sparkles className="size-5 shrink-0 text-teal-500" aria-hidden />
        </motion.button>

        <motion.button
          type="button"
          {...cardEnter}
          transition={{ delay: 0.18 }}
          onClick={onReflection}
          className="flex w-full items-center gap-3 rounded-2xl border border-violet-100 bg-white p-4 text-left shadow-[var(--shadow-pup-card)] transition hover:border-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5acd]/40"
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-[#6d5acd]">
            <HeartHandshake className="size-5" strokeWidth={2} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-bold text-slate-900">
              How did the interaction feel?
            </span>
            <span className="mt-0.5 block text-xs text-slate-500">
              Quick check-in after you meet — helps us keep PUP safe and supportive
            </span>
          </span>
        </motion.button>

        <p className="px-1 pb-2 text-center text-[10px] leading-relaxed text-slate-400">
          You’re chatting with {DEMO_MATCH.displayName} · one meaningful match ·{' '}
          <span className="font-medium text-slate-500">not a dating app</span>
        </p>
      </div>
    </div>
  )
}
