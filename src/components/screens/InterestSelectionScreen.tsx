import { motion } from 'framer-motion'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'

const INTERESTS = [
  'Hiking',
  'Art',
  'Cafés',
  'Movies',
  'Museums',
  'Sketching',
  'Fitness',
  'Music',
  'Food',
  'Volunteering',
] as const

const VIBES = [
  { id: 'chill', label: 'Chill & low-pressure', icon: '🌿' },
  { id: 'deep', label: 'Deep conversations', icon: '✨' },
  { id: 'activity', label: 'Activity buddy', icon: '⚡' },
  { id: 'explore', label: 'Explore new places', icon: '🌏' },
] as const

type Props = {
  onSubmit: (interests: string[], vibe: string) => void
  onBack: () => void
}

export function InterestSelectionScreen({ onSubmit, onBack }: Props) {
  const [step, setStep] = useState<'interests' | 'vibe'>('interests')
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])
  const [selectedVibe, setSelectedVibe] = useState<string | null>(null)

  function toggleInterest(interest: string) {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : prev.length < 5
          ? [...prev, interest]
          : prev,
    )
  }

  const canAdvance =
    step === 'interests'
      ? selectedInterests.length >= 3
      : selectedVibe !== null

  function next() {
    if (step === 'interests') {
      setStep('vibe')
    } else {
      onSubmit(selectedInterests, selectedVibe ?? 'chill')
    }
  }

  const isMaxed = selectedInterests.length >= 5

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
          {step === 'interests' ? 'Step 1 of 2' : 'Step 2 of 2'}
        </p>
      </div>

      <div className="flex min-h-0 flex-1 flex-col px-5 pb-6 pt-2">
        {step === 'interests' ? (
          <>
            <div className="mb-5">
              <h1 className="text-[22px] font-bold text-slate-900">
                Tell us what you enjoy
              </h1>
              <p className="mt-1.5 text-sm text-slate-500">
                Pick 3–5 interests so we can find a meaningful peer match.
              </p>
            </div>

            <div className="mb-4 flex flex-wrap gap-2">
              {INTERESTS.map((interest) => {
                const isSelected = selectedInterests.includes(interest)
                return (
                  <motion.button
                    key={interest}
                    type="button"
                    whileTap={{ scale: 0.93 }}
                    onClick={() => toggleInterest(interest)}
                    disabled={!isSelected && isMaxed}
                    className={[
                      'flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5acd]/45',
                      isSelected
                        ? 'border-[#6d5acd] bg-[#6d5acd] text-white shadow-sm'
                        : isMaxed
                          ? 'cursor-not-allowed border-slate-200 bg-slate-50 text-slate-300'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-violet-300 hover:bg-violet-50 hover:text-[#6d5acd]',
                    ].join(' ')}
                  >
                    {isSelected ? (
                      <Check className="size-3.5 shrink-0" strokeWidth={3} />
                    ) : null}
                    {interest}
                  </motion.button>
                )
              })}
            </div>

            <p className="mb-auto text-xs text-slate-400">
              {selectedInterests.length === 0
                ? 'Select at least 3 interests'
                : selectedInterests.length < 3
                  ? `Select ${3 - selectedInterests.length} more`
                  : `${selectedInterests.length} of 5 selected`}
            </p>
          </>
        ) : (
          <>
            <div className="mb-5">
              <h1 className="text-[22px] font-bold text-slate-900">
                What&apos;s your preferred vibe?
              </h1>
              <p className="mt-1.5 text-sm text-slate-500">
                Choose one — this helps us match you with someone on the same page.
              </p>
            </div>

            <div className="mb-auto space-y-2.5">
              {VIBES.map(({ id, label, icon }) => {
                const isSelected = selectedVibe === id
                return (
                  <motion.button
                    key={id}
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedVibe(id)}
                    className={[
                      'flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6d5acd]/45',
                      isSelected
                        ? 'border-[#6d5acd] bg-[#6d5acd]/5 shadow-sm ring-1 ring-[#6d5acd]/30'
                        : 'border-slate-200 bg-white hover:border-violet-200',
                    ].join(' ')}
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-xl" aria-hidden>
                      {icon}
                    </span>
                    <span
                      className={[
                        'text-sm font-semibold',
                        isSelected ? 'text-[#6d5acd]' : 'text-slate-800',
                      ].join(' ')}
                    >
                      {label}
                    </span>
                    {isSelected && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="ml-auto flex size-5 items-center justify-center rounded-full bg-[#6d5acd] text-white"
                      >
                        <Check className="size-3" strokeWidth={3} />
                      </motion.span>
                    )}
                  </motion.button>
                )
              })}
            </div>
          </>
        )}

        <div className="mt-6 space-y-2">
          <motion.button
            type="button"
            whileTap={{ scale: 0.99 }}
            onClick={next}
            disabled={!canAdvance}
            className={[
              'flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-[15px] font-semibold shadow-lg transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
              canAdvance
                ? 'bg-gradient-to-r from-[#5548b0] to-[#6d5acd] text-white shadow-indigo-300/40 focus-visible:ring-[#6d5acd]'
                : 'cursor-not-allowed bg-slate-200 text-slate-400',
            ].join(' ')}
          >
            {step === 'interests' ? (
              <>
                Next <ArrowRight className="size-4" />
              </>
            ) : (
              <>
                Find my match <Check className="size-4" strokeWidth={2.5} />
              </>
            )}
          </motion.button>

          {step === 'interests' && (
            <button
              type="button"
              onClick={() => onSubmit([], 'chill')}
              className="w-full py-2 text-sm text-slate-400 transition hover:text-slate-600 focus:outline-none"
            >
              Skip for demo
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
