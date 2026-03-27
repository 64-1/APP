/** Mock demo data — local only, no backend */

export const DEMO_MATCH = {
  id: 'match-1',
  displayName: 'Chloe Tan',
  ageRange: '22',
  locale: 'Singapore',
  avatarUrl:
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
  isOnline: true,
  verifiedAt: '2025-03-01',
  interests: ['Hiking', 'Art', 'Cafés', 'Movies', 'Sketching'],
  vibe: 'Weekend explorer, quiet gallery mornings, and good kopi chats',
  whyMatched: [
    {
      label: 'Shared interest',
      detail: 'Both enjoy hiking & outdoor cafés',
      icon: '🌿',
    },
    {
      label: 'Social comfort level',
      detail: 'Both prefer small, low-pressure gatherings',
      icon: '🤝',
    },
    {
      label: 'Active lifestyle',
      detail: 'Regular weekend plans & trying new activities',
      icon: '✨',
    },
  ],
  matchedLabel: 'Matched today',
} as const

export const QUICK_REPLY_CHIPS = [
  'Ask about weekend plans',
  'Talk about favourite cafés',
  'Suggest a museum visit',
  'Share a playlist or movie tip',
] as const

export type ChatMessage = {
  id: string
  role: 'peer' | 'me' | 'system'
  text: string
  time: string
  isQuickReply?: boolean
}

export const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'm0',
    role: 'system',
    text: 'Today · You’re matched! One meaningful connection at a time.',
    time: '',
  },
  {
    id: 'm1',
    role: 'peer',
    text: "Hey! I'm Chloe 👋 So glad we matched. What do you like to do to unwind after a long week?",
    time: '',
  },
]

export const CHIP_REPLIES: Record<string, ChatMessage> = {
  'Ask about weekend plans': {
    id: 'reply-1',
    role: 'peer',
    text: "Usually I hit a trail — Bukit Timah or MacRitchie. Sometimes I just grab a flat white and sketch. What about you? Weekend rituals? 😊",
    time: '',
  },
  'Talk about favourite cafés': {
    id: 'reply-2',
    role: 'peer',
    text: "Oh I have too many! Nylon in Everton, Grip in Tiong Bahru… I love a good quiet corner to sketch in. Do you have a go-to?",
    time: '',
  },
  'Suggest a museum visit': {
    id: 'reply-3',
    role: 'peer',
    text: "Yes! I've been wanting to check out SAM or the National Design Centre. We could make it a proper debrief + kopi after — sounds like a nice Plan.",
    time: '',
  },
  'Share a playlist or movie tip': {
    id: 'reply-4',
    role: 'peer',
    text: "Love this! I'm usually watching indie films or something quiet. Any recent watches you'd recommend? I'm always hunting for good suggestions.",
    time: '',
  },
}

export const SEED_MESSAGES: ChatMessage[] = [
  {
    id: 'm0',
    role: 'system',
    text: 'Today · You\'re matched! One meaningful connection at a time.',
    time: '',
  },
  {
    id: 'm1',
    role: 'peer',
    text: "Hey! I'm Chloe 👋 So glad we matched. What do you like to do to unwind after a long week?",
    time: '',
  },
  {
    id: 'm2',
    role: 'me',
    text: 'Hi! I\'m into weekend hikes and sketching at cafés. Ever tried the trails around Bukit Timah?',
    time: '10:06',
  },
  {
    id: 'm3',
    role: 'peer',
    text: 'Yes! I go there sometimes. I also want to visit more small galleries — we could pick one and debrief over kopi after.',
    time: '10:08',
  },
  {
    id: 'm4',
    role: 'me',
    text: 'That sounds perfect. Let\'s add "visit a museum + kopi" to our Pair Goals so we actually make it happen.',
    time: '10:10',
  },
  {
    id: 'm5',
    role: 'peer',
    text: 'Love that. I\'ll check the National Gallery weekend slots. Excited to plan something real, not just chat forever 😊',
    time: '10:12',
  },
]

export const MATCHING_STEPS = [
  'Reviewing your interests & preferences',
  'Finding verified peers with similar vibes',
  'Confirming a comfortable match for both sides',
  'Your match is ready!',
] as const

export const ICEBREAKER_PROMPT =
  "What's a hobby you've always wanted to try but haven't yet?"

export const SHARED_GOAL = {
  title: 'Watch an indie film together',
  subtitle: 'Pick a showtime this week — no pressure, just a shared plan.',
  progress: { done: 3, total: 5, percent: 60 },
  status: 'Active' as const,
}

export const FRIENDSHIP_PROGRESS = {
  level: 4,
  title: 'Rising Duo',
  xp: 720,
  xpToNext: 1000,
  emoji: '⚡',
}

export const TRUST_COPY = {
  codeOfConductTitle: 'Community code of conduct',
  codeOfConduct:
    'Be kind, respect boundaries, and meet in public first. PUP is for friendship and wellbeing — not romance or harassment.',
  privacyNote:
    'Your messages are encrypted in transit. We never sell your data. You can report concerns anytime.',
  verificationNote:
    'Profiles show a verified badge after Singpass-linked or photo verification (demo).',
}

export const ONBOARDING_STEPS = [
  {
    title: 'Verified profile',
    body: 'Every peer is identity-verified. You\'ll see a badge on trusted profiles.',
    icon: '🔐',
  },
  {
    title: 'Your interests',
    body: "Tell us what you enjoy — hiking, art, cafés, movies. We use this to find your match.",
    icon: '🎯',
  },
  {
    title: 'One match at a time',
    body: "No endless swiping. We give you one quality peer at a time — focus on building one real friendship.",
    icon: '💜',
  },
  {
    title: 'Code of conduct',
    body: 'PUP is a safe, respectful community. Harassment is taken seriously and actioned quickly.',
    icon: '🤝',
  },
] as const
