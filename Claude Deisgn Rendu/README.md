# TrackNFit — Design System

> Apple Clean Premium fitness tracking. Performance, progression, intelligent analysis.

TrackNFit is a premium fitness application — a single product that sits in the lineage of Apple Health, Strong, Hevy and Whoop, with an AI Coach woven through every screen. The design system here covers the iOS-style mobile app, the web/PWA shell, marketing templates, and transactional email.

This system is the **single source of truth** for visuals, type, motion, copy and components. Designers and engineers should read this README in full before producing any TrackNFit artifact.

---

## Sources

This system was built from a written product brief (`TrackNFit V2 — Master Prompt`) and a single brand asset:

- `uploads/tracknfit_logo.jpeg` — primary wordmark + monogram on black ground (1024×1024 JPEG).

No codebase, Figma file, or shipped product was provided. Foundations (color, type scale, motion, components) were derived from the brief's stated principles ("Apple Clean Premium · no emoji · no gaming aesthetic · soft elevation · iOS transitions · red/orange performance accent"). **Where assumptions were necessary they are flagged in CAVEATS.**

---

## Index — what lives in this folder

| Path | What it is |
|---|---|
| `README.md` | This document — system overview, content + visual foundations, iconography |
| `SKILL.md` | Agent-skill manifest. Read first when invoked as `tracknfit-design` |
| `colors_and_type.css` | All design tokens. Light + Dark + Auto. Import this file first. |
| `assets/` | Logo (JPEG + transparent PNGs), app icon, marketing imagery |
| `preview/` | Static HTML cards rendered in the Design System tab |
| `ui_kits/app/` | Mobile-app UI kit — components, screens, interactive index.html |
| `fonts/` | Self-hosted font files (currently loaded from Google Fonts — see CAVEATS) |

---

## Brand essence

| | |
|---|---|
| **Name** | TrackNFit |
| **Category** | Performance fitness tracker + AI coach (iOS-first, PWA) |
| **Vibe** | Quiet confidence. Precision. The data does the talking. |
| **Sits next to** | Apple Health, Strong, Hevy, Whoop, Linear |
| **Avoid** | Gamification badges, neon, emoji, dark-academia, "bro" hype copy |

The product's job is to make the work visible — clean numerals, calm surfaces, and a single hot accent reserved for moments that matter (PR detected, session live, primary CTA).

---

## CONTENT FUNDAMENTALS

**Voice.** Calm, precise, second-person. Speak to a serious athlete who already knows what they are doing — never explain a barbell. The product is a **silent partner**, not a hype coach. Direct address, no exclamation points outside a confirmed PR.

**Casing.**
- UI labels, buttons, tabs: **Sentence case** — "Start session", "Body metrics", "New personal record"
- Section headers / eyebrows: **UPPERCASE TRACKED** — "TODAY · MAY 15", "VOLUME 7D"
- Display headings: Sentence case, occasionally one-word ("Pull", "Legs", "Recovery")

**Person.** Always second-person *you* / *your*. Never *we*, *us*, or "let's". The user is the protagonist.
- ✅ "You're up 14% on volume this week."
- ✅ "Your last bench was 5×5 at 92.5 kg."
- ❌ "Let's crush this workout!"
- ❌ "We've detected a new PR for you 💪"

**Numbers.** Always tabular-numeric. Use the actual unit (`kg`, `lb`, `cm`, `in`, `kcal`, `bpm`, `min`). Spell out only when the integer is alone in a sentence ("seven days"). Show one decimal for weight (`92.5 kg`), zero for reps, `mm:ss` for time.

**Punctuation.** Mid-dot `·` separates inline metadata ("Push · 47 min · 4 312 kg"). Em-dash for asides. No semicolons. No exclamation marks except in confirmation hero copy ("New PR.").

**Emoji.** None. Anywhere. Ever. The brief is explicit. If a moment needs visual celebration, use the **performance gradient** on a stat or icon — never a 🔥.

**Tone matrix (examples).**

| Moment | Copy |
|---|---|
| Empty home (first run) | `Log your first session.` |
| Session timer running | `Pull · 00:24:18` |
| Rest timer | `Rest · 01:30` |
| PR detected | `New PR. Bench press · 100 kg × 5.` |
| AI suggestion | `Your right knee has 3 flags this month. Consider swapping back squat for split squat.` |
| Error | `Couldn't reach the server. Your set is saved locally.` |
| Destructive confirm | `Type SUPPRIMER to delete your account. This cannot be undone.` |
| Paywall headline | `Unlock the full coach.` |
| Marketing hero | `The fitness tracker that actually tracks.` |

**Language.** Primary UI English. French copy is supported (the brief references "SUPPRIMER" for account deletion); i18n keys live in `i18n-master.json`. When localizing, preserve the **calm, second-person** register — French uses *tu*, not *vous*.

---

## VISUAL FOUNDATIONS

### Palette philosophy
A two-axis system: **neutral surfaces** (pure white → off-black) carry 95% of the pixels. A **single performance gradient** (red → orange) is the only saturated color in the product. Status colors (green/red/blue) appear only in data viz and toast feedback — never as accents on a button.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--tnf-bg` | `#FFFFFF` | `#000000` | App background |
| `--tnf-surface-1` | `#F7F7F8` | `#141417` | Cards |
| `--tnf-surface-2` | `#F1F1F3` | `#1C1C1F` | Inputs, insets |
| `--tnf-fg-1` | `#0A0A0B` | `#FFFFFF` | Primary text |
| `--tnf-fg-3` | `#57575C` | `#A5A5AA` | Secondary text |
| `--tnf-brand-red` → `--tnf-brand-orange` | `#FF2D55 → #FF8A1A` | same | Performance gradient (CTAs, PR, FAB) |
| `--tnf-success` / `--tnf-danger` / `--tnf-info` | `#34C759` / `#FF3B30` / `#0A84FF` | same | Charts + toasts |

**Rule of one.** Per screen, at most **one** element wears the performance gradient. If two compete, the secondary becomes a tonal/ghost button.

### Typography
- **Manrope** for everything UI — display, headings, body, labels. Geometric, premium, distinctly not Inter.
- **JetBrains Mono** for every numeric readout (weights, timers, stats, chart axes). Tabular-numeric is non-negotiable; jiggling digits in a rest timer is a bug.

Scale lives in `colors_and_type.css`. Headings tighten letter-spacing (`-0.028em` at h1), body sits at `-0.002em`. The mono stat at 64 px is the **hero** voice; everything else recedes.

> **Substitution flag.** Manrope and JetBrains Mono are loaded from Google Fonts. If TrackNFit owns proprietary type (e.g. a custom display face matching the logo wordmark), drop the `.woff2` files into `fonts/` and rewrite the `@import` in `colors_and_type.css`.

### Spacing & layout
4-pt grid. Card insets default to `--tnf-space-5` (20 px). Stack rhythm inside cards is `--tnf-space-3` (12 px). Between cards in a screen: `--tnf-space-4` (16 px). The mobile shell caps at `428 px` (iPhone 14 Pro Max width); the tab bar is `84 px` including safe area; the nav bar is `52 px`.

Layout obeys an **iOS list-edge rhythm**: card insets `16 px` from screen edges; card content insets another `20 px`; first/last rows do not show their separator hairline (which is the only `1 px` line in the system).

### Backgrounds
- **Solid first.** Pure white in light, pure black in dark. No gradients on app surfaces.
- **The performance gradient** appears only on: primary CTA, active FAB, PR celebration card, paywall hero, splash screen.
- **No textures, no patterns, no hand-drawn illustrations.** Imagery is photographic and treated cool (slight desaturation, hint of warm shadow) — see `assets/`.
- **No full-bleed marketing photography in-app.** Photos appear only in onboarding hero, paywall, and progress photo posing.

### Corner radii
| Token | Use |
|---|---|
| `6 px` | Pills inside dense cells, badge corners |
| `10 px` | Inputs, segmented controls |
| `14 px` | Tonal buttons, small cards |
| `18 px` | **Default card** — the system's resting radius |
| `24 px` | Bottom sheets, modal cards |
| `32 px` | Hero cards (paywall, PR celebration) |
| `999 px` | Primary capsule buttons, FAB chip |

Avatars and icon chips: perfect circles. Photos in cards: `14 px`.

### Cards
A TrackNFit card is **surface-1 fill, no border, soft md shadow, 18 px radius**, with `20 px` internal padding. It never has a colored left-border accent. It never has a gradient background unless it's the PR hero. On press, it does not depress — only the inner action does.

### Shadows
Diffuse, low-opacity, vertically biased — emulating iOS sheets, not Material Design layered planes.
- `xs` `(0 1px 2px 4%)` — hairline lift, used on chips
- `sm` `(0 2px 8px 6%)` — input focus
- `md` `(0 8px 24px 8%)` — **default card**
- `lg` `(0 16px 48px 10%)` — bottom sheet
- `xl` `(0 24px 80px 14%)` — fullscreen modal
- `accent` `(0 12px 32px rgba(255,45,85,28%))` — only on the active primary CTA / FAB

### Borders
The system prefers **shadows over borders**. The only borders that ship:
- Hairline `1 px rgba(0,0,0,0.06)` between list rows
- `1 px rgba(0,0,0,0.10)` on text inputs (resting), thickening to `1 px rgba(0,0,0,0.18)` on focus + accent ring
- `2 px solid var(--tnf-brand-red)` ring on focus for keyboard a11y (offset 2 px)

### Hover, press, focus
TrackNFit is mobile-first; hover states exist for web only and are restrained.
- **Hover (web)**: surface lifts by `-1 px` `translateY`, shadow grows one step, opacity unchanged. No color shift.
- **Press (everywhere)**: scale `0.97`, duration `120 ms`, ease `var(--tnf-ease-ios)`. **No color flash.** Haptic light tap fired in parallel (PWA `navigator.vibrate(8)`).
- **Focus (keyboard)**: 2 px solid red ring, 2 px offset, never removed.
- **Disabled**: opacity `0.4`, no pointer events. Never gray-out the label — keep contrast, dim the whole element.

### Motion
- Primary curve `--tnf-ease-ios` — `cubic-bezier(0.32, 0.72, 0, 1)` — Apple's standard "ease".
- Spring curve `--tnf-ease-spring` for FAB expansion and PR celebration only.
- Durations: `140 / 240 / 420 / 520 ms`. Anything longer than `520 ms` is a bug.
- Page transitions: lateral slide from right at `420 ms`. Modals: bottom-up sheet at `420 ms` with backdrop fade `240 ms`.
- Skeleton loaders: 1.4 s shimmer left → right, `linear`. Never spinners on content loads.

### Transparency & blur
Materials used sparingly, only at chrome layers:
- **Tab bar** — `backdrop-filter: blur(24px) saturate(180%)` over `rgba(255,255,255,0.72)` (light) / `rgba(0,0,0,0.6)` (dark)
- **Nav bar (scrolled)** — same recipe
- **Rest timer floating pill** — same recipe, but on `surface-1` semi-transparent
- **Scrim under modal** — solid `rgba(10,10,11,0.45)`, no blur

No glassmorphism on cards or inputs.

### Imagery treatment
Photography is **cool-neutral**, slight desaturation (~10%), warm shadow lift. No filters, no grain, no duotone. Human bodies are shown unmarked and unstylized. Progress photos are user content and are never altered by the app.

### Dynamic Island / live activity
A session live state surfaces in a floating pill at the top of the screen (within `--tnf-safe-top + 8 px`): blurred dark capsule, mono timer, current exercise name. Tapping expands to the session.

---

## ICONOGRAPHY

TrackNFit ships **no icon font of its own**. The brief does not specify an icon source and the codebase was not provided, so we standardize on **Lucide** (https://lucide.dev) — a permissively-licensed, Feather-derived icon set whose stroke aesthetic (`1.75 px`, rounded line caps, geometric construction) matches Apple SF Symbols closely enough for a clean-premium product, without the licensing entanglement of SF Symbols outside Apple platforms.

**Substitution flag.** If TrackNFit licenses SF Symbols (Apple-only) or has a proprietary icon set, replace the Lucide CDN import with the licensed assets and update `ICONOGRAPHY` here.

### Usage rules
- Stroke width: **1.75 px** at 24 px, **2 px** at 20 px and below. Never solid-fill icons in body chrome.
- Sizes: `16 / 20 / 24 / 28` px. Tab bar uses `28 px`. Inline-with-text uses `16 px`.
- Color: inherits `currentColor`. Never tinted with the brand gradient except on the **active FAB icon**.
- Spacing from label: `6 px` (compact) or `8 px` (tab bar).
- **Never** rotate or animate icons except: rest-timer ring (stroke-dashoffset), refresh/sync (rotate-360 on event), expand/collapse chevron (180° rotate).

### Common mapping (Lucide → TrackNFit semantic)
| Concept | Icon |
|---|---|
| Home tab | `house` |
| Calendar tab | `calendar` |
| Session FAB | `plus` (gradient ring) |
| Analytics tab | `bar-chart-3` |
| Profile tab | `user-round` |
| Start session | `play` |
| Pause / rest | `pause` |
| PR / personal record | `flame` (used **only** at the PR moment) |
| AI Coach | `sparkles` |
| Body metrics | `ruler` |
| Cardio | `heart-pulse` |
| Settings | `settings-2` |
| Notifications | `bell` |
| Add exercise | `plus-circle` |
| Search | `search` |
| Filter | `sliders-horizontal` |
| Delete (destructive) | `trash-2` |

### Emoji
Forbidden. Including, but not limited to: 🔥 💪 ✅ 🎉. If you see one in a TrackNFit artifact, it is a regression.

### Unicode glyphs (sparingly)
Permitted: `·` (middle dot, metadata separator), `↑` `↓` (delta arrows, always paired with a number and a status color), `—` (em dash), `×` (multiplication sign, for "5 × 5"). Forbidden: `>`, `→`, `✓` as standalone affordances — use Lucide instead.

---

## CAVEATS / open questions for the team

The user should help iterate on these before this system is treated as final:

1. **Logo.** Only a 1024×1024 JPEG was provided. We need: SVG wordmark + monogram, light-on-dark and dark-on-light lockups, app-icon mask (squircle 1024×1024 PNG), and a single-color version for emails.
2. **Custom typeface.** The logo wordmark has a distinctive tech/geometric feel that Manrope only approximates. If a custom or licensed display face exists, drop it in `fonts/`.
3. **Icon set licensing.** Substituted Lucide as a stand-in. Confirm whether SF Symbols (Apple-only) or a custom set is preferred.
4. **No codebase / Figma.** Component implementations in `ui_kits/app/` are inferred from the brief, not lifted from production code. Some interaction details (exact swipe thresholds, navigation stack behavior, set-row affordances) are guesses.
5. **Marketing photography.** No reference imagery was provided. Photographic treatment rules are stated but a sample library does not exist.
6. **Language.** Brief mixes English and French. UI built in English here. Confirm primary locale before localization passes.
