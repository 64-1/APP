import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { PhoneFrame } from './components/layout/PhoneFrame'
import { ChatSafetySheet } from './components/modals/ChatSafetySheet'
import { OnboardingModal } from './components/modals/OnboardingModal'
import { ReflectionModal } from './components/modals/ReflectionModal'
import { VerificationModal } from './components/modals/VerificationModal'
import { WhyMatchModal } from './components/modals/WhyMatchModal'
import { HomeScreen } from './components/screens/HomeScreen'
import { InterestSelectionScreen } from './components/screens/InterestSelectionScreen'
import { MatchFoundScreen } from './components/screens/MatchFoundScreen'
import { MatchingScreen } from './components/screens/MatchingScreen'
import { PairGoalsScreen } from './components/screens/PairGoalsScreen'
import { PupChatScreen } from './components/screens/PupChatScreen'
import type { MainTab } from './components/screens/TabStrip'

type Screen = 'home' | 'matching' | 'interests' | 'matchFound' | 'chat' | 'pairGoals'

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [tab, setTab] = useState<MainTab>('chat')

  // User's selected interests — stored so match card can reference them
  const [userInterests, setUserInterests] = useState<string[]>([])

  // Modal state
  const [verifyOpen, setVerifyOpen] = useState(false)
  const [onboardingOpen, setOnboardingOpen] = useState(false)
  const [reflectionOpen, setReflectionOpen] = useState(false)
  const [safetyOpen, setSafetyOpen] = useState(false)
  const [whyMatchOpen, setWhyMatchOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const showToast = useCallback((msg: string) => {
    setToast(msg)
  }, [])

  useEffect(() => {
    if (!toast) return
    const id = window.setTimeout(() => setToast(null), 2800)
    return () => window.clearTimeout(id)
  }, [toast])

  // — Navigation helpers ——————————————————————————————————————

  function openChatDemo() {
    setOnboardingOpen(true)
  }

  function onOnboardingComplete() {
    setOnboardingOpen(false)
    setScreen('interests')
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function onInterestsSubmit(interests: string[], _vibe: string) {
    setUserInterests(interests)
    setScreen('matching')
  }

  function onMatchingComplete() {
    setScreen('matchFound')
  }

  function onMatchingBack() {
    setScreen('interests')
  }

  function onInterestsBack() {
    setOnboardingOpen(false)
    setScreen('home')
  }

  function onMatchFoundStartChat() {
    setScreen('chat')
    setTab('chat')
  }

  function onMatchFoundBack() {
    setScreen('matching')
  }

  function onChatBack() {
    setSafetyOpen(false)
    setScreen('matchFound')
  }

  function onGoalsBack() {
    setScreen('chat')
    setTab('chat')
  }

  function handleMainTab(t: MainTab) {
    if (t === 'goals') {
      setScreen('pairGoals')
      setTab('goals')
      return
    }
    setScreen('chat')
    setTab(t)
  }

  return (
    <div className="relative min-h-svh">
      <PhoneFrame>
        <AnimatePresence mode="wait">
          {/* — Home ——————————————————————————————————————————— */}
          {screen === 'home' ? (
            <motion.div
              key="home"
              role="main"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.28 }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <HomeScreen
                onOpenChat={openChatDemo}
                onOpenTrust={() => setVerifyOpen(true)}
              />
            </motion.div>
          ) : null}

          {/* — Matching ———————————————————————————————————————— */}
          {screen === 'matching' ? (
            <motion.div
              key="matching"
              role="main"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.28 }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <MatchingScreen
                onComplete={onMatchingComplete}
                onBack={onMatchingBack}
              />
            </motion.div>
          ) : null}

          {/* — Interest Selection ————————————————————————————————— */}
          {screen === 'interests' ? (
            <motion.div
              key="interests"
              role="main"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.28 }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <InterestSelectionScreen
                onSubmit={onInterestsSubmit}
                onBack={onInterestsBack}
              />
            </motion.div>
          ) : null}

          {/* — Match Found ————————————————————————————————————— */}
          {screen === 'matchFound' ? (
            <motion.div
              key="matchFound"
              role="main"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.28 }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <MatchFoundScreen
                onStartChat={onMatchFoundStartChat}
                onWhyMatched={() => setWhyMatchOpen(true)}
                onBack={onMatchFoundBack}
                userInterests={userInterests}
              />
            </motion.div>
          ) : null}

          {/* — Chat ————————————————————————————————————————— */}
          {screen === 'chat' ? (
            <motion.div
              key="chat"
              role="main"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.28 }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <PupChatScreen
                activeTab={tab}
                onTabChange={handleMainTab}
                onBack={onChatBack}
                onOpenMenu={() => setSafetyOpen(true)}
                onRequestPairGoals={() => {
                  setScreen('pairGoals')
                  setTab('goals')
                }}
              />
            </motion.div>
          ) : null}

          {/* — Pair Goals ———————————————————————————————————— */}
          {screen === 'pairGoals' ? (
            <motion.div
              key="goals"
              role="main"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.28 }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <PairGoalsScreen
                activeTab={tab}
                onTabChange={handleMainTab}
                onBack={onGoalsBack}
                onProposeGoal={() =>
                  showToast("Goal proposal saved — you're making plans together!")
                }
                onAnswerIcebreaker={() =>
                  showToast('Opening shared prompt — answer together in your next message.')
                }
                onWeeklyMeetup={() => setReflectionOpen(true)}
                onReflection={() => setReflectionOpen(true)}
                onHeart={() => showToast('Friendship saved — keep showing up kindly.')}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </PhoneFrame>

      {/* — Modals ————————————————————————————————————————— */}
      <VerificationModal open={verifyOpen} onClose={() => setVerifyOpen(false)} />

      <OnboardingModal
        open={onboardingOpen}
        onClose={() => setOnboardingOpen(false)}
        onComplete={onOnboardingComplete}
      />

      <WhyMatchModal open={whyMatchOpen} onClose={() => setWhyMatchOpen(false)} />

      <ReflectionModal
        open={reflectionOpen}
        onClose={() => setReflectionOpen(false)}
        onChoose={(choice) => {
          setReflectionOpen(false)
          const copy =
            choice === 'continue'
              ? 'Great — keep showing up kindly. Real friendships take time.'
              : choice === 'rematch'
                ? 'Noted. You\'ll be matched with someone new when you\'re ready.'
                : 'Take the time you need — your wellbeing comes first.'
          showToast(copy)
        }}
      />

      <ChatSafetySheet open={safetyOpen} onClose={() => setSafetyOpen(false)} />

      {/* — Toast ——————————————————————————————————————————— */}
      <AnimatePresence mode="wait">
        {toast ? (
          <motion.p
            key={toast}
            role="status"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="pointer-events-none fixed bottom-6 left-1/2 z-[60] max-w-[min(360px,calc(100%-2rem))] -translate-x-1/2 rounded-2xl bg-slate-900/92 px-4 py-3 text-center text-xs font-medium leading-snug text-white shadow-lg backdrop-blur-sm"
          >
            {toast}
          </motion.p>
        ) : null}
      </AnimatePresence>

      <footer className="pointer-events-none pb-4 text-center text-[11px] text-slate-500">
        PairUpPeople demo · local state only · Singapore 18–30 · friendship &amp; wellbeing
      </footer>
    </div>
  )
}
