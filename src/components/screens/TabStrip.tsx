import { motion } from 'framer-motion'
import { Flag, ListTodo, MessageCircle } from 'lucide-react'

export type MainTab = 'chat' | 'todo' | 'goals'

type Props = {
  active: MainTab
  onChange: (t: MainTab) => void
}

const tabs: { id: MainTab; label: string; Icon: typeof MessageCircle }[] = [
  { id: 'chat', label: 'Chat', Icon: MessageCircle },
  { id: 'todo', label: 'To-Do', Icon: ListTodo },
  { id: 'goals', label: 'Pair Goals', Icon: Flag },
]

export function TabStrip({ active, onChange }: Props) {
  return (
    <nav
      className="flex shrink-0 border-b border-slate-100 bg-white/90 px-2 py-2"
      aria-label="Conversation sections"
    >
      <div className="grid w-full grid-cols-3 gap-1">
        {tabs.map(({ id, label, Icon }) => {
          const isOn = active === id
          return (
            <motion.button
              key={id}
              type="button"
              layout
              onClick={() => onChange(id)}
              className={`relative flex flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5acd]/45 ${
                isOn
                  ? 'text-[#6d5acd]'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {isOn ? (
                <motion.span
                  layoutId="tab-pill"
                  className="absolute inset-0 rounded-xl bg-violet-100/90"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              ) : null}
              <span className="relative z-10 flex flex-col items-center gap-0.5">
                <Icon className="size-5" strokeWidth={isOn ? 2.25 : 2} />
                {label}
              </span>
            </motion.button>
          )
        })}
      </div>
    </nav>
  )
}
