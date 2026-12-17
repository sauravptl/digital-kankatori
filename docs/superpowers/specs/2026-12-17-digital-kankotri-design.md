# Digital Kankotri — Drashti (દૃષ્ટિ) & Dhruvin (ધ્રુવિન) Design Spec

**Date:** 2026-12-17  
**Status:** Draft for Review  
**Target:** Local-first static web application (ready for future static hosting)

---

## 1. Overview & Purpose

Build a mobile-first interactive Gujarati Digital Kankotri (wedding invitation) for **ચિ. દૃષ્ટિ** (Drashti) and **ચિ. ધ્રુવિન** (Dhruvin) on **તા. ૦૨-૦૨-૨૦૨૭, મંગળવાર** (Vyara, Gujarat).

The experience combines:
1. The interactive gesture-driven choreography and lavender/plum/gold visual polish of the reference video (`Video-63688.mp4`): pull-to-open ribbon curtain, romantic couple mandap hero reveal, wax-sealed unsealing invitation folio, and animated Save-the-Date calendar.
2. Complete, authentic Gujarati content and hybrid artwork from `Dashti + Dhruvin PDF.pdf`: the `D` peacock/elephant monogram crest, couple-on-swing illustration, poem, Vikram Samvat 2083 muhurat text, all 5 `માંગલિક પ્રસંગો`, family/blessings sections, home & venue addresses, and contact numbers.

---

## 2. Visual System & Typography

### Color Palette
| Token | Hex | Usage |
|---|---|---|
| `--lavender-silk` | `#EDE3F6` | Primary page canvas & silk curtain base |
| `--lavender-mid` | `#D8C8E8` | Card surfaces & soft gradients |
| `--plum-satin` | `#5D2A52` | Ribbon bow, wax seals, primary CTAs |
| `--plum-deep` | `#3D1835` | Curtain shadows, drawer background |
| `--parchment` | `#FAF5EF` | Invitation card interior & calendar frame |
| `--gold-antique` | `#C8A252` | Lace trim, dividers, crest borders |
| `--gold-light` | `#E7CF8B` | Shimmer highlights & lantern glow |
| `--olive-ink` | `#4C6B43` | Couple names (`ચિ. દૃષ્ટિ` / `ચિ. ધ્રુવિન`) matching PDF |
| `--maroon-ink` | `#5E2346` | Headings, dates, and formal Gujarati body text |

### Typography
- **Display & Body Serif:** `Noto Serif Gujarati` (couple names, invocations, poem, section headings).
- **UI & Schedule Sans:** `Noto Sans Gujarati` (event cards, calendar numerals, buttons, addresses).
- **Viewport Layout:** Mobile-first `max-width: 430px` centered app shell (`100dvh` hero/curtain) over a subtle blurred lavender ambient backdrop on desktop viewports.

---

## 3. Hybrid Media Assets

### Extracted from PDF (`public/assets/pdf/`)
- `crest-monogram.png` — Intertwined `D` crest inside floral wreath with peacock & two elephants.
- `couple-swing.png` — Illustrated couple on floral hindolo (swing), cropped cleanly for the Family/Blessings section.
- `ganesha-emblem.png` — Top Ganesha icon for invocations.

### Custom Generated (`public/assets/generated/`)
- `curtain-silk-floral.png` — Lavender silk panel with 3D pink/lavender flower garlands, gold sparkles, and twin peacocks along the bottom border.
- `hero-mandap-couple.png` — Full-bleed illustrated romantic couple (groom in pastel floral sherwani, bride in pink/lavender lehenga matching the PDF couple) standing before a floral mandap overlooking distant hills.
- `card-floral-cover.png` — Lavender floral embossed invitation cover for the unsealing folio and Save-the-Date arch header.

### Audio (`public/assets/audio/`)
- `wedding-theme.mp3` — Gentle Indian instrumental loop (stored locally in `public/assets/audio/`), triggered safely on first user gesture.

---

## 4. Interactive User Flow & Sections

1. **પડદો / Ribbon Curtain Reveal (`CurtainReveal`)**
   - Full-screen overlay with twin lavender silk curtain halves, top/bottom floral garlands, `શુભ વિવાહ`, `ચિ. દૃષ્ટિ & ચિ. ધ્રુવિન`, `૦૨ ફેબ્રુઆરી ૨૦૨૭ • વ્યારા`, horizontal plum satin ribbon, bow, and dangling pearl/jewel charm (`મોતી ખેંચો`).
   - Vertical drag gesture (`drag="y"`) on the pearl charm stretches the ribbon; passing a 90px pull threshold (or tapping `આગળ વધો`) unties the bow, triggers optional background music, and parts the curtains smoothly to reveal the Hero.

2. **શુભ વિવાહ Hero (`HeroSection`)**
   - Full-bleed `hero-mandap-couple.png` with gentle ambient falling petals/sparkles, `|| શ્રી ગણેશાય નમઃ ||`, couple names, `તા. ૦૨-૦૨-૨૦૨૭ • વ્યારા`.
   - Bottom `અમારું નિમંત્રણ` smooth-scroll pill CTA and Replay Curtain button (`ફરી જુઓ`).

3. **અમારું નિમંત્રણ — Unsealing Card (`InvitationCard`)**
   - Displays sealed `card-floral-cover.png` fastened with a horizontal ribbon and `D` crest wax seal (`ખોલવા માટે ટૅપ કરો`).
   - Tapping the seal opens the card cover in a 3D hinge animation to reveal:
     - Invocations: `|| શ્રી ગણેશાય નમઃ ||`, `|| જય મ્હાળશા દેવી ||`, `|| જય મહાદેવ ||`
     - Personalized greeting: `સ્નેહી સ્વજનશ્રી, [Guest Name]` (or blank line if no `?to=` param)
     - Full 4-line Gujarati poem from PDF Page 2
     - Formal Vikram Samvat ૨૦૮૩ invitation paragraph with bride & groom parent names (`અ.સૌ. ગાયત્રીબેન અને વિઠોબા વામનરાવ સોનાર` / `અ.સૌ. સીમાબેન અને ઘનશ્યામ કિશનશેઠ સોની`).

4. **તારીખ સાચવો — Save the Date Calendar (`SaveTheDate`)**
   - Arched parchment frame topped with `D` monogram wax seal and `ફેબ્રુઆરી ૨૦૨૭`.
   - 7-column Gujarati calendar (`રવિ` to `શનિ`, numerals `૧`–`૨૮`, Feb 1 = Monday).
   - When scrolled into view, an animated SVG hand-drawn heart loops smoothly and lands around **૨** (`મંગળવાર, ૨ ફેબ્રુઆરી ૨૦૨૭`).
   - `કૅલેન્ડરમાં ઉમેરો` button generates and downloads `Drashti-Dhruvin-Wedding.ics`.

5. **માંગલિક પ્રસંગો — Event Timeline (`EventsSection`)**
   - Invocation header (`|| જય સચ્ચિદાનંદ ||`, `|| માંગલિક પ્રસંગો ||`).
   - Grouped by Day 1 & Day 2:
     - **સોમવાર, તા. ૦૧-૦૨-૨૦૨૭ (પોષ વદ દશમ):**
       - ગણેશ સ્થાપના / મંડપ મુહુર્ત — સવારે ૭:૩૦ કલાકે
       - હલ્દી — સવારે ૧૧:૦૦ કલાકે (`નિવાસ સ્થાને`: ૧૭, એમ.બી. પાર્ક સોસાયટી, ચીખલી રોડ, વ્યારા)
       - સંગીત સંધ્યા — રાત્રે ૦૯:૦૦ કલાકે
     - **મંગળવાર, તા. ૦૨-૦૨-૨૦૨૭ (પોષ વદ અગિયારસ):**
       - હસ્ત મેળાપ — સાંજે ૦૬:૧૫ કલાકે
       - ભોજન સમારંભ — સાંજે ૦૭:૧૫ કલાકે

6. **શુભ સ્થળ & પરિવાર (`FamilyAndVenue`)**
   - PDF `couple-swing.png` showcase.
   - `:: આશીર્વાદ ::` (4 elders), `:: લિ. સ્નેહાધિન ::` (9 family members), `:: નિમંત્રક ::` (શ્રી વિઠોબા વામનરાવ સોનાર અને પરિવાર), `:: સ્વાગતોત્સુક ::` (ચિ. રોહન વિઠોબા સોનાર).
   - Venue Card (`:: શુભ સ્થળ ::`): **શ્રી તથાસ્તુ રેસિડેન્સી**, કાનપુરા, મુસા કેનાલ રોડ, દેવવીલા સામે, વ્યારા - ૩૯૪૬૫૦.
   - Action buttons: Google Maps (`નકશામાં જુઓ`), Call (`9979986637` / `9016413814`), and WhatsApp RSVP (`વોટ્સએપ શુભેચ્છા / RSVP`).

7. **Floating Controls & Navigation Drawer (`FloatingControls`)**
   - Bottom-left: Persistent Audio Mute/Unmute button.
   - Bottom-right: Hamburger drawer toggling quick-jump links to all sections plus a discreet `મહેમાન લિંક બનાવો` (Host Link Generator) panel to copy personalized `?to=<Name>` invite URLs.

---

## 5. Architecture & Data Flow

```text
src/
  data/
    kankotriData.js          # Single source of truth for all Gujarati copy & schedule
  utils/
    guestPersonalization.js  # Parse/sanitize ?to= & ?guest=, build personalized URLs
    calendarIcs.js           # Pure RFC 5545 .ics builder + download helper
    whatsappRsvp.js          # WhatsApp wa.me link generator
  hooks/
    useAudioPlayer.js        # Safe audio playback state + reduced-motion helper
  components/
    CurtainReveal.jsx
    HeroSection.jsx
    InvitationCard.jsx
    SaveTheDate.jsx
    EventsSection.jsx
    FamilyAndVenue.jsx
    FloatingControls.jsx
    GuestLinkModal.jsx
  App.jsx
  main.jsx
  index.css
```

- **Data Flow:** `App` reads the personalized guest name once on mount via `getGuestName(window.location.search)` and passes it down to `InvitationCard` (and optionally `CurtainReveal`). Static copy and event schedules flow directly from `kankotriData.js`. Curtain state (`isOpened`, `replayKey`) and audio state (`isPlaying`, `toggleAudio`, `startAudio`) live in `App` / `useAudioPlayer` so the curtain drag/skip action can synchronize audio startup cleanly.

---

## 6. Error Handling & Edge Cases

- **Browser Autoplay Policy:** Audio starts strictly inside a user gesture handler (curtain drag release, skip click, or music toggle). `audio.play()` rejections are caught so `isPlaying` never drifts out of sync.
- **Query Parameter Safety:** `?to=` / `?guest=` is trimmed, stripped of control characters, capped at 60 characters, and rendered via standard React text nodes (no `dangerouslySetInnerHTML`). Empty values default cleanly to an ornamental underline or `સ્નેહી સ્વજનશ્રી`.
- **Reduced Motion:** `useReducedMotion()` from Framer Motion disables continuous floating petal loops and converts 3D card flips / curtain slides to fast fades.
- **Image Fallback:** All `<img>` assets render cleanly inside sized containers with matching background gradients so there is zero layout shift while loading.

---

## 7. Testing & Local Verification Plan

1. **Automated Unit & Component Tests (`Vitest` + `@testing-library/react`):**
   - `guestPersonalization.test.js`: extracts `?to=`, handles `?guest=`, trims whitespace, caps length at 60 chars, builds encoded share URLs.
   - `calendarIcs.test.js`: outputs valid `BEGIN:VCALENDAR` / `VEVENT` blocks with correct `20270202` IST/UTC timestamps and Vyara venue.
   - `whatsappRsvp.test.js`: produces properly encoded `https://wa.me/919979986637?text=...` URLs.
   - `App.test.jsx`: verifies curtain skip opens hero, invitation seal tap reveals Gujarati poem & guest name, Save-the-Date renders February 2027 with day `૨`, and all 5 events + venue appear.
2. **Local Browser Verification:**
   - Run `npm run build` and `npm run dev` locally, inspect both mobile (`390×844`) and desktop views in the browser, verify Gujarati typography rendering, curtain pull/skip, card unseal, heart calendar animation, `.ics` download, and drawer navigation.
