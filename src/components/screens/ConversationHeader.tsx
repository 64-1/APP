import { ArrowLeft, Heart, MoreVertical } from 'lucide-react'
import { motion } from 'framer-motion'
import { DEMO_MATCH } from '../../data/demo'
import { VerifiedBadge } from '../ui/VerifiedBadge'

type Props = {
  variant: 'chat' | 'goals'
  onBack: () => void
  onMenu?: () => void
  onHeart?: () => void
}

export function ConversationHeader({
  variant,
  onBack,
  onMenu,
  onHeart,
}: Props) {
  return (
    <header className="shrink-0 border-b border-slate-100/90 bg-white/95 px-3 pb-2 pt-1 backdrop-blur-md">
      <div className="flex items-center gap-2">
        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={onBack}
          className="flex size-10 items-center justify-center rounded-full text-slate-700 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5acd]/50"
          aria-label="Back"
        >
          <ArrowLeft className="size-5" />
        </motion.button>

        <div className="relative shrink-0">
          <img
            src={DEMO_MATCH.avatarUrl}
            alt=""
            className="size-11 rounded-full object-cover ring-2 ring-white shadow-md"
          />
          {DEMO_MATCH.isOnline ? (
            <span
              className="absolute bottom-0.5 right-0.5 size-3 rounded-full border-2 border-white bg-emerald-500"
              title="Online"
            />
          ) : null}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <h2 className="truncate text-[15px] font-semibold text-slate-900">
              {DEMO_MATCH.displayName}
            </h2>
            <VerifiedBadge />
          </div>
          <p className="text-xs font-medium text-emerald-600">Online now</p>
        </div>

        {variant === 'goals' ? (
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={onHeart}
            className="flex size-10 items-center justify-center rounded-full text-[#6d5acd] transition hover:bg-violet-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5acd]/50"
            aria-label="Favourite this friendship"
          >
            <Heart className="size-5 fill-violet-100" strokeWidth={2} />
          </motion.button>
        ) : (
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={onMenu}
            className="flex size-10 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5acd]/50"
            aria-label="More options"
          >
            <MoreVertical className="size-5" />
          </motion.button>
        )}
      </div>
    </header>
  )
}
