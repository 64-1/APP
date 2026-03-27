import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Send } from 'lucide-react'
import {
  CHIP_REPLIES,
  DEMO_MATCH,
  INITIAL_MESSAGES,
  QUICK_REPLY_CHIPS,
  type ChatMessage,
} from '../../data/demo'
import { ConversationHeader } from './ConversationHeader'
import { TabStrip, type MainTab } from './TabStrip'

type Props = {
  activeTab: MainTab
  onTabChange: (t: MainTab) => void
  onBack: () => void
  onOpenMenu: () => void
  onRequestPairGoals: () => void
}

export function PupChatScreen({
  activeTab,
  onTabChange,
  onBack,
  onOpenMenu,
  onRequestPairGoals,
}: Props) {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES)
  const [draft, setDraft] = useState('')
  const [chips, setChips] = useState([...QUICK_REPLY_CHIPS])
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  function dismissChip(text: string) {
    setChips((c) => c.filter((t) => t !== text))
  }

  function sendChip(text: string) {
    dismissChip(text)
    const now = new Date()
    const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
    const myMsg: ChatMessage = { id: `local-${now.getTime()}`, role: 'me', text, time, isQuickReply: true }
    setMessages((m) => [...m, myMsg])
    setTyping(true)
    const reply = CHIP_REPLIES[text]
    if (reply) {
      setTimeout(() => {
        setTyping(false)
        const replyTime = new Date().toLocaleTimeString('en-SG', { hour: '2-digit', minute: '2-digit' })
        setMessages((m) => [...m, { ...reply, time: replyTime }])
      }, 1600)
    }
  }

  function send() {
    const text = draft.trim()
    if (!text) return
    const now = new Date()
    const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
    setMessages((m) => [
      ...m,
      { id: `local-${now.getTime()}-free`, role: 'me', text, time },
    ])
    setDraft('')
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#f8f7fc]">
      <ConversationHeader variant="chat" onBack={onBack} onMenu={onOpenMenu} />

      <TabStrip
        active={activeTab}
        onChange={(t) => {
          if (t === 'goals') { onRequestPairGoals(); return }
          onTabChange(t)
        }}
      />

      {activeTab === 'chat' ? (
        <>
          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-3 py-3">
            {messages.map((msg) => {
              if (msg.role === 'system') {
                return (
                  <div key={msg.id} className="flex justify-center">
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-medium text-slate-500 shadow-sm ring-1 ring-slate-100">
                      {msg.text}
                    </span>
                  </div>
                )
              }
              const isMe = msg.role === 'me'
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-snug shadow-sm ${
                      isMe
                        ? 'rounded-br-md bg-gradient-to-br from-[#6d5acd] to-[#7c6ae8] text-white'
                        : 'rounded-bl-md bg-white text-slate-800 ring-1 ring-slate-100'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <p
                      className={`mt-1 text-[10px] font-medium ${isMe ? 'text-violet-100' : 'text-slate-400'}`}
                    >
                      {msg.time}
                    </p>
                  </div>
                </motion.div>
              )
            })}

            <AnimatePresence>
              {typing ? (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex justify-start"
                >
                  <span className="rounded-full bg-rose-50 px-3 py-1.5 text-[12px] font-medium text-rose-700/90 ring-1 ring-rose-100">
                    {DEMO_MATCH.displayName.split(' ')[0]} is typing… ✨
                  </span>
                </motion.div>
              ) : null}
            </AnimatePresence>

            {chips.length > 0 && !typing && (
              <motion.div
                key="chips"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-2 pt-1"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  Quick replies
                </p>
                <div className="flex flex-wrap gap-2">
                  {chips.map((text) => (
                    <motion.button
                      key={text}
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => sendChip(text)}
                      className="rounded-full border border-violet-200 bg-white px-3 py-1.5 text-[13px] font-medium text-[#6d5acd] shadow-sm transition hover:border-violet-400 hover:bg-violet-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5acd]/45"
                    >
                      {text}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            <div ref={bottomRef} />
          </div>

          <div className="shrink-0 border-t border-slate-100 bg-white px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
            <div className="flex items-end gap-2">
              <button
                type="button"
                className="mb-1 flex size-10 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5acd]/45"
                aria-label="Attach"
              >
                <Plus className="size-5" />
              </button>
              <label className="sr-only" htmlFor="pup-chat-input">Message</label>
              <input
                id="pup-chat-input"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() }
                }}
                placeholder="Say something kind…"
                className="min-h-[44px] flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-[#6d5acd]/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6d5acd]/25"
              />
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={send}
                className="mb-1 flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#6d5acd] to-[#8b5cf6] text-white shadow-md shadow-indigo-300/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6d5acd]"
                aria-label="Send"
              >
                <Send className="size-4" />
              </motion.button>
            </div>
            <p className="mt-2 px-1 text-center text-[10px] text-slate-400">
              PUP helps one match at a time move from chat to real-world connection →
            </p>
          </div>
        </>
      ) : null}

      {activeTab === 'todo' ? (
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
          <p className="text-[15px] font-semibold text-slate-800">Shared to-dos</p>
          <p className="text-sm leading-relaxed text-slate-500">
            Light tasks you agree on together will show here — e.g. "pick a film" or "suggest two cafés."
          </p>
          <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-[#6d5acd]">
            Coming in full product
          </span>
        </div>
      ) : null}
    </div>
  )
}
