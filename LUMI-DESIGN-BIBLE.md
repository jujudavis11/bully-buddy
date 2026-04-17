# Lumi — Mascot & Animation System Design Bible
### Bully Buddy Emotional Wellness App
### Created: April 2026

---

## SECTION 1: CHARACTER DESIGN

**Name:** Lumi *(short for luminescence — she carries light into dark moments)*

**Species:** Puppy-inspired fantasy companion — not a realistic dog, not a cartoon. Something entirely her own.

**Design Philosophy:**
Lumi lives between a puppy and a soft dream. She exists in the same emotional space as Finch's bird and Duolingo's owl — instantly recognizable, deeply lovable, and meaningful beyond being "cute." She is not a pet. She is a companion who *chooses* to be with you.

---

## Proportions (baby/chibi rules)

- Head is 55% of total height — oversized, warm, safe
- Body is a soft rounded blob — small, non-threatening
- Ears are large and floppy — hang naturally, react to emotion
- Paws are tiny stubs with toe details
- Tail is a small curved nub

---

## Face Anatomy

| Feature | Description |
|---|---|
| Eyes | Large white circles, deep purple gradient pupils, double shine dots |
| Nose | Small soft rounded ellipse, muted lavender-purple |
| Mouth | Simple curved path — changes per emotion |
| Cheeks | Soft blush ellipses, very low opacity |
| Forehead patch | Soft lavender marking — Lumi's unique brand detail |

The double shine in the eyes is what makes Lumi feel *alive*. Never remove it.

---

## Color Palette

| Part | Color | Hex |
|---|---|---|
| Body & head | Warm cream gradient | `#FFF9F2` → `#EAD8C8` |
| Inner ears | Soft lavender | `#DEC8EE` → `#BFA4D4` |
| Eyes | Deep purple gradient | `#4e3580` → `#2D1B4E` |
| Nose | Muted purple | `#9B8BB5` |
| Cheeks | Blush | `rgba(255,150,130,0.25)` |
| Forehead patch | Brand lavender | `rgba(196,181,209,0.3)` |

**App palette (for reference):**

| Role | Hex |
|---|---|
| Background | `#2D1B4E` (warm deep purple) |
| Primary | `#7BA7BC` (soft blue) |
| Accent | `#C4B5D1` (soft lavender) |
| Success/growth | `#8FAF8A` (sage green) |
| Text | `#FAF8F5` (warm off-white) |

**Style:** Flat SVG with soft radial gradients. No outlines. No sharp edges. Everything is a curve.

---

## Four Emotional States

| State | Head Tilt | Eyes | Ears | Mouth | Tongue |
|---|---|---|---|---|---|
| Happy | +6° right | Open, bright | Natural hang | Big smile | Yes |
| Proud | Straight | Confident squint | Perked slightly | Huge smile | Yes |
| Calm | -4° left | Half-closed, peaceful | Relaxed droop | Gentle curve | No |
| Anxious | -10° left | Wide, worried | Heavy droop | Slight frown | No |

---

## SECTION 2: ANIMATION SYSTEM

### Idle — Floating
Lumi continuously floats 10px up and down on a 3.5 second ease-in-out loop.
Never stops. Makes her feel like she's breathing the same air as you.

```css
@keyframes mascot-float {
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-10px); }
}
animation: mascot-float 3.5s ease-in-out infinite;
```

### Idle — Blinking
Every 2.8–5 seconds (randomized), eyelids drop for 140ms then open.
The randomness prevents mechanical feeling and makes her feel genuinely alive.

```
Implemented via React useEffect with self-rescheduling setTimeout.
Blink duration: 140ms
Random interval: 2800ms + (0–2200ms random)
```

### On Tap — Bounce
Scale drops to 0.94, springs to 1.03, settles at 1.0.
Uses cubic-bezier overshot spring curve. Plays in 350ms.

```css
@keyframes card-bounce {
  0%   { transform: scale(0.94); }
  60%  { transform: scale(1.03); }
  100% { transform: scale(1); }
}
animation: card-bounce 0.35s cubic-bezier(0.34,1.56,0.64,1) forwards;
```

### On Tap — Crisis Screen Hug
Lumi scales down and rotates -6°, springs back with 3° overshoot.
Feels like she's squeezing the heart she's holding.

```css
@keyframes lumi-hug {
  0%   { transform: scale(1) rotate(0deg); }
  25%  { transform: scale(0.92) rotate(-6deg); }
  60%  { transform: scale(1.06) rotate(3deg); }
  100% { transform: scale(1) rotate(0deg); }
}
animation: lumi-hug 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards;
```

### Emotion Change — Transition
- Head tilt updates instantly via SVG group transform
- Text fades in with translateY(6px) → 0 over 400ms
- Background glow crossfades over 800ms–1.2s
- Mood heart color transitions over 1.2s

### Breathing Guide (Crisis Screen)
Ring expands 0.75→1.35 scale over 4s (breathe in), holds 2s, contracts 1.35→0.75 over 4s (breathe out).
Lumi's float animation continues underneath — two rhythms layering creates a calming effect.

```
Phases:
1. Breathe in…   4000ms   ring expands
2. Hold…         2000ms   ring static
3. Breathe out…  4000ms   ring contracts
→ loops
```

### Mood Heart (Crisis Screen)
Double-beat heartbeat rhythm — scales 1.0 → 1.18 → 1.0 → 1.10 → 1.0 over 1.4 seconds, infinite.

```css
@keyframes heartbeat {
  0%, 100% { transform: scale(1); }
  14%       { transform: scale(1.18); }
  28%       { transform: scale(1); }
  42%       { transform: scale(1.10); }
  56%       { transform: scale(1); }
}
```

Heart colors by mood:
| Mood | Color | Hex |
|---|---|---|
| Calm | Soft blue | `#7BA7BC` |
| Okay | Sage green | `#8FAF8A` |
| Struggling | Warm orange | `#E8A87C` |
| Crisis | Soft red | `#E88888` |

### Particles (Mascot Preview Screen)
12 dots float upward from Lumi, each randomized:
- Size: 3–7px
- Delay: 0–3s
- Duration: 2.5–4.5s
- Opacity: 0 → 0.7 → 0 as they rise
- Color matches selected emotion

### Background Bloom
Radial gradient glow behind Lumi on every screen.
Breathes at 4s opacity cycles (0.6 → 1.0 → 0.6).
Color shifts to match active emotion over 0.8–1.2 seconds.

---

## SECTION 3: HOW THEY WORK TOGETHER

### The First 3 Seconds
User opens the app. Lumi is already floating. Already blinking.
The glow behind her is already breathing.
Before a single word is read, the user's nervous system registers:
*Something alive is here. Something gentle. I'm not alone.*

That is the entire job of the animation system — to communicate safety before language does.

---

### Building Attachment Over Time

| Timeline | What happens |
|---|---|
| Week 1 | User notices Lumi blinks. Taps her. She bounces. User smiles. |
| Week 2 | User recognizes Lumi's worried face on hard days. Feels seen. |
| Week 3 | User taps Lumi before tapping anything else. Habit formed. |
| Month 2 | User thinks of Lumi between sessions. She is no longer a feature. She is a relationship. |

This is the Finch model. The Duolingo model. The Tamagotchi model.
Attachment isn't designed — it's *earned* through consistency, expressiveness, and the feeling that the character responds *to you specifically.*

---

### The Emotion-Color System as Shared Language
When a user picks "Struggling" and the heart turns orange and Lumi's ears droop —
the user didn't have to explain anything. Lumi already knows.
That wordless recognition is what makes this feel like a companion instead of a tool.

---

### Why SVG (not images)
Lumi lives in code.
- Scales perfectly to any screen size
- Expressions are programmatic — new emotions added without a designer
- Animations are CSS and React state, not video files
- Loads instantly, costs nothing to host
- Can evolve with the app forever
- 100% owned by Bully Buddy — no licensing, no royalties

---

## TECHNICAL IMPLEMENTATION

**Component:** `src/components/Mascot.jsx`
**Preview screen:** `src/screens/MascotPreview.jsx`
**Animation CSS:** `src/index.css`

**Props:**
```jsx
<Mascot
  emotion="happy"   // happy | proud | calm | anxious
  size={180}        // any number — scales proportionally
  animate={true}    // enables blinking
/>
```

**Dependencies:**
- React (useState, useEffect, useCallback)
- Lucide React (icons only — Lumi is pure SVG)
- @fontsource/nunito (typography)

---

## BRAND NOTES

- Lumi's name should always be capitalized
- She uses she/her pronouns in all copy
- She never lectures, judges, or gives clinical advice
- Her voice is warm, present, and occasionally playful
- She responds to the user's emotional state — she does not project positivity onto pain
- The forehead patch is her signature detail — always include it

---

*This document is the design bible for Lumi and the Bully Buddy app.*
*Keep it updated as the character evolves.*
*Last updated: April 2026*
