# Digital Kankotri (Drashti & Dhruvin) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a mobile-first interactive Gujarati Digital Kankotri web app for **ચિ. દૃષ્ટિ** and **ચિ. ધ્રુવિન** (02-02-2027, Vyara) combining the video's interactive choreography with all content and crests from the wedding PDF, running locally.

**Architecture:** Modular React 18 + Vite + Framer Motion single-page application centered in a `430px` mobile-first viewport. Static Gujarati copy lives in `src/data/kankotriData.js`, side-effect-free URL/ICS/WhatsApp helpers live in `src/utils/`, and each visual stage (`CurtainReveal`, `HeroSection`, `InvitationCard`, `SaveTheDate`, `EventsSection`, `FamilyAndVenue`, `FloatingControls`) is an isolated, testable component.

**Tech Stack:** React 18, Vite 6, Framer Motion, Vitest, React Testing Library, jsdom, Python + ffmpeg (for local PDF image extraction and audio synthesis).

**Spec:** [docs/superpowers/specs/2026-12-17-digital-kankotri-design.md](../specs/2026-12-17-digital-kankotri-design.md)

## Global Constraints

- **Language:** Gujarati only throughout the UI, matching the PDF text verbatim (`ચિ. દૃષ્ટિ`, `ચિ. ધ્રુવિન`, `તા. ૦૨-૦૨-૨૦૨૭ મંગળવાર`, Vikram Samvat ૨૦૮૩, all 5 `માંગલિક પ્રસંગો`, `આશીર્વાદ`, `લિ. સ્નેહાધિન`, `નિમંત્રક`, `સ્વાગતોત્સુક`, and `શુભ સ્થળ`).
- **Fonts:** `Noto Serif Gujarati` (headings, couple names, poem) and `Noto Sans Gujarati` (schedules, calendar numerals, controls).
- **Palette:** `--lavender-silk: #EDE3F6`, `--lavender-mid: #D8C8E8`, `--plum-satin: #5D2A52`, `--plum-deep: #3D1835`, `--parchment: #FAF5EF`, `--gold-antique: #C8A252`, `--gold-light: #E7CF8B`, `--olive-ink: #4C6B43`, `--maroon-ink: #5E2346`.
- **Target Viewport:** Mobile-first `max-width: 430px` centered canvas on desktop, full-bleed on mobile.
- **No external runtime API dependencies:** All generated/extracted artwork and `wedding-theme.mp3` are served locally from `public/assets/`.

## Review Focus

1. **Malformed or oversized `?to=` / `?guest=` query parameters:** Whitespace-only strings, `<script>`-like strings, and strings >60 characters must be trimmed, capped at 60 characters, rendered strictly as plain text (never HTML), and fall back cleanly to `સ્નેહી સ્વજનશ્રી` (pinned in Task 3).
2. **Browser autoplay policy rejection:** Calling `audio.play()` before or during curtain interaction may reject with `NotAllowedError`; `useAudioPlayer` must catch rejections cleanly and keep `isPlaying === false` without throwing (pinned in Task 4).
3. **Calendar `.ics` formatting & timezone accuracy:** Generated `.ics` must escape newlines/commas properly and emit accurate IST/UTC timestamps for `2027-02-02 18:15 IST` (`20270202T124500Z`) and `19:15 IST` (`20270202T134500Z`) at Vyara (pinned in Task 3).
4. **Curtain accessibility & reduced motion:** Users must never get trapped behind `CurtainReveal` — drag threshold (`>= 90px`), `આગળ વધો` skip button, and `prefers-reduced-motion` must all cleanly unlock the hero (pinned in Task 5).
5. **Empty guest fallback in invitation & WhatsApp RSVP:** Missing guest name must render `સ્નેહી સ્વજનશ્રી,` cleanly with no `undefined` text or broken WhatsApp URLs (pinned in Task 3 & Task 6).

---

### Task 1: Project Scaffolding & Design Tokens

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `vitest.config.js`
- Create: `index.html`
- Create: `src/index.css`
- Create: `src/main.jsx`
- Create: `src/App.jsx`
- Test: `src/test/setup.js`
- Test: `src/App.test.jsx`

**Interfaces:**
- Consumes: none
- Produces: runnable Vite + React + Framer Motion + Vitest workspace, global CSS design tokens in `src/index.css`, root `App` component in `src/App.jsx`

- [ ] **Step 1: Initialize `package.json`, `vite.config.js`, `vitest.config.js`, and install dependencies**

Create `package.json` with scripts (`dev`, `build`, `preview`, `test`) and dependencies (`react`, `react-dom`, `framer-motion`) plus devDependencies (`vite`, `@vitejs/plugin-react`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`), then run `npm install`.

- [ ] **Step 2: Create `index.html` and `src/index.css` with Gujarati fonts & color tokens**

Include Google Fonts for `Noto Serif Gujarati` and `Noto Sans Gujarati`, set `<html lang="gu">` and Gujarati `<title>શુભ વિવાહ | ચિ. દૃષ્ટિ & ચિ. ધ્રુવિન</title>`, and define all CSS custom properties from Global Constraints plus `.phone-shell` (`max-width: 430px`) and ambient desktop backdrop in `src/index.css`.

- [ ] **Step 3: Write the failing smoke test in `src/App.test.jsx`**

```jsx
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders couple names in Gujarati', () => {
  render(<App />);
  expect(screen.getAllByText(/દૃષ્ટિ/).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/ધ્રુવિન/).length).toBeGreaterThan(0);
});
```

- [ ] **Step 4: Run test to verify it fails**

Run: `npx vitest run src/App.test.jsx`
Expected: FAIL (`App.jsx` does not exist yet)

- [ ] **Step 5: Implement minimal `src/main.jsx`, `src/App.jsx`, and `src/test/setup.js`**

Render `.phone-shell` containing `ચિ. દૃષ્ટિ` and `ચિ. ધ્રુવિન` in `src/App.jsx`, and import `@testing-library/jest-dom` in `src/test/setup.js`.

- [ ] **Step 6: Run test to verify it passes and `vite build` succeeds**

Run: `npx vitest run src/App.test.jsx && npm run build`
Expected: 1 test PASS and clean `dist/` build

- [ ] **Step 7: Commit**

```bash
git add package.json package-lock.json vite.config.js vitest.config.js index.html src/
git commit -m "chore: scaffold React, Vite, Framer Motion, and Vitest with Gujarati tokens"
```

---

### Task 2: Hybrid Media & Local Audio Assets

**Files:**
- Create: `public/assets/pdf/crest-monogram.png`
- Create: `public/assets/pdf/couple-swing.png`
- Create: `public/assets/pdf/ganesha-emblem.png`
- Create: `public/assets/generated/curtain-silk-floral.png`
- Create: `public/assets/generated/hero-mandap-couple.png`
- Create: `public/assets/generated/card-floral-cover.png`
- Create: `public/assets/audio/wedding-theme.mp3`
- Create: `scripts/verify-assets.mjs`

**Interfaces:**
- Consumes: `/Users/geniussau/Downloads/Dashti + Dhruvin PDF.pdf`
- Produces: Static assets served from `/assets/pdf/*`, `/assets/generated/*`, and `/assets/audio/wedding-theme.mp3`

- [ ] **Step 1: Write asset verification script `scripts/verify-assets.mjs` (failing before assets exist)**

Check that all 7 asset paths exist under `public/assets/` and each file is > 1KB; exit non-zero if any are missing or empty.

- [ ] **Step 2: Run verification script to verify it fails**

Run: `node scripts/verify-assets.mjs`
Expected: FAIL listing missing asset files

- [ ] **Step 3: Extract PDF artwork into `public/assets/pdf/`**

Inspect embedded images in `/Users/geniussau/Downloads/Dashti + Dhruvin PDF.pdf` via `pypdf` (or render PDF pages with macOS `qlmanage` / `sips` + `ffmpeg` crop if flattened) to produce clean, transparent/tight-cropped `crest-monogram.png`, `couple-swing.png`, and `ganesha-emblem.png`. Visually inspect each cropped PNG via `read_file` to verify clean framing and zero cutoffs.

- [ ] **Step 4: Generate custom illustrated scenes into `public/assets/generated/`**

Use `image-generator` subagent to generate:
1. `curtain-silk-floral.png`: Portrait 9:16 vertical lavender silk curtain backdrop with 3D pink & lavender flower garlands along top and bottom corners, antique gold sparkles, and twin decorative peacocks at bottom (no text, no bow).
2. `hero-mandap-couple.png`: Portrait 9:16 romantic Indian wedding illustration seen from behind/three-quarter view — groom in pastel floral sherwani and bride in pink-and-lavender lehenga matching the PDF couple — standing before an ornate floral mandap overlooking misty hills at golden hour (no text).
3. `card-floral-cover.png`: Square/portrait embossed lavender silk card cover with pink floral corner garlands, twin bottom peacocks, and subtle antique gold border (no text).

Visually inspect all 3 generated images via `read_file` to confirm quality and consistency.

- [ ] **Step 5: Generate gentle Indian instrumental wedding audio `public/assets/audio/wedding-theme.mp3`**

Use a short Python script generating a warm, soothing Raag Yaman / Bhupali-inspired tanpura drone + soft flute-like harmonic melody loop (20–30s seamless fade-in/out) to WAV and encode via `ffmpeg` to `public/assets/audio/wedding-theme.mp3` (~128kbps, < 500KB).

- [ ] **Step 6: Run asset verification script**

Run: `node scripts/verify-assets.mjs`
Expected: PASS — all 7 assets verified

- [ ] **Step 7: Commit**

```bash
git add public/assets scripts/verify-assets.mjs
git commit -m "assets: add extracted PDF crests, generated scenes, and instrumental theme"
```

---

### Task 3: Kankotri Data & Pure Utilities

**Files:**
- Create: `src/data/kankotriData.js`
- Create: `src/utils/guestPersonalization.js`
- Create: `src/utils/calendarIcs.js`
- Create: `src/utils/whatsappRsvp.js`
- Test: `src/utils/guestPersonalization.test.js`
- Test: `src/utils/calendarIcs.test.js`
- Test: `src/utils/whatsappRsvp.test.js`

**Interfaces:**
- Consumes: none
- Produces:
  - `KANKOTRI_DATA` object from `src/data/kankotriData.js`
  - `getGuestName(search: string): string` & `buildGuestInviteUrl(origin: string, pathname: string, guestName: string): string`
  - `generateWeddingIcs(): string` & `downloadWeddingIcs(): void`
  - `buildWhatsAppRsvpUrl(phone: string, guestName?: string): string`

- [ ] **Step 1: Write failing unit tests for `guestPersonalization`, `calendarIcs`, and `whatsappRsvp`**

Cover:
- `getGuestName('?to=%E0%AA%B0%E0%AA%AE%E0%AB%87%E0%AA%B6%E0%AA%AD%E0%AA%BE%E0%AA%88')` -> `'રમેશભાઈ'`, `?guest=Mehta`, empty/whitespace -> `''`, `> 60` chars -> truncated to 60 chars, control chars stripped, `buildGuestInviteUrl` encodes `to`.
- `generateWeddingIcs()` -> contains `BEGIN:VCALENDAR`, `DTSTART:20270202T124500Z`, `DTEND:20270202T163000Z`, `શ્રી તથાસ્તુ રેસિડેન્સી`, and properly escaped commas/newlines.
- `buildWhatsAppRsvpUrl('9979986637', 'રમેશભાઈ')` -> `https://wa.me/919979986637?text=...` containing encoded couple names and guest name; empty guest name omits `undefined`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/utils/`
Expected: FAIL with missing module errors

- [ ] **Step 3: Create `src/data/kankotriData.js` with verbatim Gujarati PDF copy**

Populate all invocations, couple names (`ચિ. દૃષ્ટિ`, `ચિ. ધ્રુવિન`), parent details, 4-line poem, Vikram Samvat ૨૦૮૩ invitation paragraph, `FEB_2027_CALENDAR` grid metadata (28 days, `offset: 1` for Monday Feb 1, `weddingDay: 2`), all 5 `માંગલિક પ્રસંગો` across 01-02-2027 and 02-02-2027, `આશીર્વાદ`, `લિ. સ્નેહાધિન`, `નિમંત્રક`, `સ્વાગતોત્સુક`, home address, venue address, Google Maps URL, and phones (`9979986637`, `9016413814`).

- [ ] **Step 4: Implement `guestPersonalization.js`, `calendarIcs.js`, and `whatsappRsvp.js`**

Write clean, pure helper functions matching the exact Interfaces signatures above.

- [ ] **Step 5: Run tests to verify they pass**

Run: `npx vitest run src/utils/`
Expected: All utility tests PASS

- [ ] **Step 6: Commit**

```bash
git add src/data/ src/utils/
git commit -m "feat: add Gujarati kankotri data and guest/ICS/WhatsApp utilities"
```

---

### Task 4: Audio Hook, Floating Controls & Host Link Generator

**Files:**
- Create: `src/hooks/useAudioPlayer.js`
- Create: `src/components/FloatingControls.jsx`
- Create: `src/components/GuestLinkModal.jsx`
- Test: `src/hooks/useAudioPlayer.test.js`
- Test: `src/components/FloatingControls.test.jsx`

**Interfaces:**
- Consumes: `buildGuestInviteUrl` from `src/utils/guestPersonalization.js`, `KANKOTRI_DATA.sections`
- Produces:
  - `useAudioPlayer(src: string): { isPlaying: boolean, toggleAudio: () => Promise<void>, startAudio: () => Promise<void> }`
  - `<FloatingControls isPlaying={boolean} onToggleAudio={fn} onOpenLinkHelper={fn} sections={array} />`
  - `<GuestLinkModal isOpen={boolean} onClose={fn} />`

- [ ] **Step 1: Write failing tests for `useAudioPlayer` and `FloatingControls`**

Verify:
- `useAudioPlayer`: `startAudio()` sets `isPlaying` to `true` when `play()` resolves, and keeps `isPlaying` `false` without throwing when `play()` rejects (`NotAllowedError`). `toggleAudio()` pauses when playing.
- `FloatingControls`: clicking music button calls `onToggleAudio`; clicking drawer button reveals section navigation links (`અમારું નિમંત્રણ`, `તારીખ સાચવો`, `માંગલિક પ્રસંગો`, `શુભ સ્થળ`) and `મહેમાન લિંક બનાવો`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/hooks/ src/components/FloatingControls.test.jsx`
Expected: FAIL with missing modules

- [ ] **Step 3: Implement `useAudioPlayer.js`, `FloatingControls.jsx`, and `GuestLinkModal.jsx`**

Use an `HTMLAudioElement` ref inside `useAudioPlayer` with `loop = true`, `volume = 0.45`, safe `.play().then(...).catch(...)`, and cleanup on unmount. Style floating bottom-left music button and bottom-right drawer button matching the video's circular frosted lavender/plum pill controls, plus `GuestLinkModal` to type a guest name and copy the personalized `?to=` link.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/hooks/ src/components/FloatingControls.test.jsx`
Expected: All PASS

- [ ] **Step 5: Commit**

```bash
git add src/hooks/ src/components/FloatingControls* src/components/GuestLinkModal*
git commit -m "feat: add audio hook, floating navigation drawer, and guest link modal"
```

---

### Task 5: Curtain Reveal & Hero Couple Section

**Files:**
- Create: `src/components/CurtainReveal.jsx`
- Create: `src/components/HeroSection.jsx`
- Test: `src/components/CurtainReveal.test.jsx`

**Interfaces:**
- Consumes: `/assets/generated/curtain-silk-floral.png`, `/assets/generated/hero-mandap-couple.png`, `/assets/pdf/crest-monogram.png`, `/assets/pdf/ganesha-emblem.png`, `KANKOTRI_DATA`
- Produces:
  - `<CurtainReveal isOpen={boolean} onOpen={fn} />`
  - `<HeroSection onReplayCurtain={fn} onScrollToInvitation={fn} />`

- [ ] **Step 1: Write failing tests for `CurtainReveal` and `HeroSection`**

Verify:
- `CurtainReveal`: renders `શુભ વિવાહ`, `ચિ. દૃષ્ટિ`, `ચિ. ધ્રુવિન`, `મોતી ખેંચો`, and `આગળ વધો` skip button; clicking `આગળ વધો` invokes `onOpen`; when `isOpen` is `true`, curtain overlay is dismissed/hidden cleanly.
- `HeroSection`: renders `|| શ્રી ગણેશાય નમઃ ||`, couple names, `તા. ૦૨-૦૨-૨૦૨૭ • વ્યારા`, replay button (`ફરી જુઓ`), and `અમારું નિમંત્રણ` CTA calling `onScrollToInvitation`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/components/CurtainReveal.test.jsx`
Expected: FAIL with missing modules

- [ ] **Step 3: Implement `CurtainReveal.jsx` and `HeroSection.jsx`**

In `CurtainReveal.jsx`:
- Render twin left/right lavender silk curtain panels (`curtain-silk-floral.png`) with gold lace inner edges, plum satin ribbon, center bow SVG/graphic, and draggable pearl/jewel charm (`drag="y"`, `dragConstraints={{ top: 0, bottom: 140 }}`, `onDragEnd` triggers `onOpen()` when `offset.y >= 90` or `velocity.y > 300`; tapping bow/pearls also opens).
- Respect `useReducedMotion()` for instant fade transition when reduced motion is enabled.
In `HeroSection.jsx`:
- Full-bleed `hero-mandap-couple.png` with soft gradient scrim, Ganesha emblem, falling petal particles (disabled under `useReducedMotion()`), Replay button, and `અમારું નિમંત્રણ` scroll pill.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/components/CurtainReveal.test.jsx`
Expected: All PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/CurtainReveal* src/components/HeroSection.jsx
git commit -m "feat: add interactive ribbon curtain reveal and hero couple scene"
```

---

### Task 6: Unsealing Invitation Card & Save-the-Date Calendar

**Files:**
- Create: `src/components/InvitationCard.jsx`
- Create: `src/components/SaveTheDate.jsx`
- Test: `src/components/InvitationCard.test.jsx`
- Test: `src/components/SaveTheDate.test.jsx`

**Interfaces:**
- Consumes: `KANKOTRI_DATA`, `downloadWeddingIcs`, `/assets/generated/card-floral-cover.png`, `/assets/pdf/crest-monogram.png`
- Produces:
  - `<InvitationCard guestName={string} />`
  - `<SaveTheDate />`

- [ ] **Step 1: Write failing tests for `InvitationCard` and `SaveTheDate`**

Verify:
- `InvitationCard`: initially shows sealed cover button (`ખોલવા માટે ટૅપ કરો`); clicking seal reveals invocations, `સ્નેહી સ્વજનશ્રી, રમેશભાઈ` (when `guestName="રમેશભાઈ"`), fallback `સ્નેહી સ્વજનશ્રી,` (when `guestName=""`), the Gujarati poem, and Vikram Samvat ૨૦૮૩ invitation paragraph.
- `SaveTheDate`: renders `ફેબ્રુઆરી ૨૦૨૭`, Gujarati weekday headers (`રવિ`–`શનિ`), Gujarati day `૨`, wedding caption `મંગળવાર, ૨ ફેબ્રુઆરી ૨૦૨૭`, and clicking `કૅલેન્ડરમાં ઉમેરો` calls `downloadWeddingIcs`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/components/InvitationCard.test.jsx src/components/SaveTheDate.test.jsx`
Expected: FAIL with missing modules

- [ ] **Step 3: Implement `InvitationCard.jsx` and `SaveTheDate.jsx`**

In `InvitationCard.jsx`:
- Animate cover unsealing (`rotateY` / folio reveal or fold transition via Framer Motion) when tapped; keep inside copy legible on `--parchment` with gold inner border.
In `SaveTheDate.jsx`:
- Render arched parchment card with `crest-monogram.png` seal, Feb 2027 7-column grid (Monday start offset = 1), animated SVG hand-drawn heart looping & settling around `૨` via `whileInView` (`viewport={{ once: true, amount: 0.4 }}`), and `કૅલેન્ડરમાં ઉમેરો` button.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/components/InvitationCard.test.jsx src/components/SaveTheDate.test.jsx`
Expected: All PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/InvitationCard* src/components/SaveTheDate*
git commit -m "feat: add unsealing invitation card and animated Save-the-Date calendar"
```

---

### Task 7: Events Timeline, Family & Venue, Full Integration & Local Verification

**Files:**
- Create: `src/components/EventsSection.jsx`
- Create: `src/components/FamilyAndVenue.jsx`
- Modify: `src/App.jsx`
- Modify: `src/App.test.jsx`

**Interfaces:**
- Consumes: `KANKOTRI_DATA`, `getGuestName`, `buildWhatsAppRsvpUrl`, `useAudioPlayer`, all section components
- Produces: Complete end-to-end interactive Digital Kankotri in `src/App.jsx`

- [ ] **Step 1: Write failing tests for `EventsSection`, `FamilyAndVenue`, and full `App` flow**

Verify:
- All 5 events (`ગણેશ સ્થાપના / મંડપ મુહુર્ત`, `હલ્દી`, `સંગીત સંધ્યા`, `હસ્ત મેળાપ`, `ભોજન સમારંભ`) render with their Gujarati times and `નિવાસ સ્થાને` badge on Haldi.
- `આશીર્વાદ`, `લિ. સ્નેહાધિન`, `નિમંત્રક`, `સ્વાગતોત્સુક`, `શ્રી તથાસ્તુ રેસિડેન્સી`, phone `tel:` links, Google Maps link, and WhatsApp RSVP link render accurately.
- `App.test.jsx`: exercises `?to=રમેશભાઈ`, skipping the curtain, unsealing the invitation card, and verifying all sections are reachable in the DOM.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run`
Expected: FAIL with missing `EventsSection` / `FamilyAndVenue`

- [ ] **Step 3: Implement `EventsSection.jsx`, `FamilyAndVenue.jsx`, and wire complete `src/App.jsx`**

Connect `CurtainReveal` -> `HeroSection` -> `InvitationCard` -> `SaveTheDate` -> `EventsSection` -> `FamilyAndVenue` + `FloatingControls` + `GuestLinkModal`, with section `id` anchors (`#hero`, `#invitation`, `#save-the-date`, `#events`, `#venue`) and coordinated audio startup on curtain open/skip.

- [ ] **Step 4: Run full test suite and production build**

Run: `npx vitest run && npm run build`
Expected: All unit & component tests PASS, zero build warnings/errors

- [ ] **Step 5: Local Browser Verification**

Start `npm run dev -- --port 5173` locally, open in browser (or browser subagent / Chrome DevTools) at mobile (`390×844`) and desktop (`1280×800`) viewports, test:
- Curtain pearl pull & `આગળ વધો` skip
- Hero falling petals & replay
- Invitation wax seal unsealing & `?to=રમેશભાઈ` guest name rendering
- Save-the-Date animated heart on `૨` & `.ics` download
- Events, Family, Venue links, Drawer navigation & Host Link Generator modal
- Zero console errors and clean Gujarati glyph rendering.

- [ ] **Step 6: Final Commit**

```bash
git add src/components/EventsSection.jsx src/components/FamilyAndVenue.jsx src/App.jsx src/App.test.jsx
git commit -m "feat: integrate events, family/venue sections, and complete digital kankotri"
```
