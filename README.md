# PairUpPeople (PUP) — Interactive demo

**PairUpPeople** is a mobile-first **digital befriending** concept for young adults in Singapore (18–30): one meaningful peer match at a time, with verification cues, guided chat, shared **Pair Goals**, and light reflection — **not a dating app**.

This repository is a **browser-based, presentation-ready prototype**. All data is **mock JSON and local React state**; there is **no backend**.

## Tech stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/) (v4 via `@tailwindcss/vite`)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/) (icons)

## How to run

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

Production build:

```bash
npm run build
npm run preview
```

## Intended demo flow (60–90 seconds)

The app is designed as a **stateful journey**, not a static showcase. Follow these steps in order:

### 1 · Home
Read the value prop. Tap **Trust, verification & code of conduct** to open the reassurance modal (verification, conduct, privacy). Dismiss to return.

### 2 · Open PUPCHAT Demo
Launches the onboarding carousel — 4 steps covering verified profile, interests, one match at a time, and code of conduct. Tap **Next** → **Let's go**.

### 3 · Matching
Animated loading screen with 4 progress steps (~2 seconds). Auto-advances to the match card. Back arrow returns to Home.

### 4 · Match Found
Polished profile card showing Chloe Tan's photo, name, verified badge, interests tags, vibe copy, and a trust note. Two CTAs:
- **Start chat** → enters chat immediately.
- **See why you matched** → opens the **Why Match** modal (shared interests, comfort level, active lifestyle). Dismiss and tap **Start chat**.

### 5 · Chat
Opens with Chloe's greeting and 4 **Quick Reply chips** at the bottom. Tapping a chip:
- Sends it as a message (animated).
- Triggers a typing indicator.
- Reveals Chloe's contextual reply after ~1.6 s.

Free-text replies are also supported. A footer nudge reminds users: "PUP helps one match at a time move from chat to real-world connection."

The **⋮** overflow menu opens **Safety & support** (report, conduct, privacy).

### 6 · Pair Goals
Tap the **Pair Goals** tab. Cards:
- **Icebreakers** — shared prompt with "Answer together."
- **Shared goal** — progress bar (3/5 steps, 60%) and "Propose it!" CTA → toast.
- **Friendship level** — Level 4, XP progress bar.
- **Plan an offline meet-up this week** → opens **Reflection** modal.
- **How did the interaction feel?** → also opens Reflection modal.

### 7 · Reflection
Post-meet check-in with three choices: Continue / Request a rematch / Pause. Each shows a confirming toast. A disclaimer notes PUP is not a replacement for professional mental health care.

## Presentation mode — ideal click path

| # | Action | What it shows |
|---|--------|---------------|
| 1 | Home → **Trust…** | Verification and conduct visible upfront |
| 2 | **Open PUPCHAT Demo** | Lightweight onboarding (skip available) |
| 3 | Matching animation | "One match at a time" messaging in action |
| 4 | Match card — **See why you matched** | Intentional, human-centred pairing |
| 5 | **Start chat** | Interactive chips + realistic reply |
| 6 | **Pair Goals** tab | Guided move from chat to real-world plans |
| 7 | **Plan an offline meet-up** | Reflection modal — safe, non-clinical check-in |

## Product disclaimer (copy in-app)

PUP is framed as **social connection support**, not a replacement for professional mental health care. The demo includes a short crisis-line note for Singapore context.

## Project structure

```
src/
  data/demo.ts              — Mock match, messages, goals, matching steps, onboarding
  components/
    layout/PhoneFrame.tsx   — Phone-sized browser frame
    ui/VerifiedBadge.tsx    — Reusable verified badge
    screens/
      HomeScreen.tsx        — Landing
      MatchingScreen.tsx    — Animated matching state
      MatchFoundScreen.tsx  — Match profile card
      PupChatScreen.tsx     — Chat + quick-reply chips
      PairGoalsScreen.tsx   — Action-oriented goals
      ConversationHeader.tsx— Shared header (avatar, badge, back)
      TabStrip.tsx          — Chat / To-Do / Pair Goals tabs
    modals/
      VerificationModal.tsx — Trust + verification (from Home)
      OnboardingModal.tsx   — 4-step product onboarding
      WhyMatchModal.tsx     — "Why you matched" signals
      ReflectionModal.tsx   — Post-meet check-in
      ChatSafetySheet.tsx   — Report / conduct / privacy sheet
  App.tsx                   — Screen state machine + navigation
```

---

Built for university presentations, pitch-style demos, and hackathon judging — **design and flow clarity over backend complexity**.
