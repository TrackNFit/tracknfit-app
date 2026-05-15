# TrackNFit — Mobile app UI kit

Hi-fi recreation of the TrackNFit mobile app, in React/JSX, suitable for prototyping.

## Run

Open `index.html` directly. Everything is CDN-loaded (React 18 UMD + Babel standalone). No build step.

## Components

| File | What's inside |
|---|---|
| `Icons.jsx` | Lucide-style icon components. Stroke-based, `currentColor`, 1.75 px @ 24. |
| `Primitives.jsx` | `TnfPrimaryButton`, `TnfTonalButton`, `TnfGhostButton`, `TnfCard`, `TnfChip`, `TnfBadge`, `TnfEyebrow`, `TnfScreenHeader`, `TnfStat`, `TnfSparkbars`. |
| `TabBar.jsx` | 5-slot bottom tab bar with a center FAB. Blurred material chrome. |
| `HomeScreen.jsx` | Dashboard — hero last session, 7-day stats grid, today's routine, recent PR, AI coach CTA. |
| `SessionScreen.jsx` | Active session — running timer, exercise cards with set rows (warmup/set/AMRAP), rest-timer pill. |
| `CalendarScreen.jsx` | Month grid + this-week sessions list. |
| `AnalyticsScreen.jsx` | 1RM line chart, volume-by-muscle bars, PR streak. Tab-filtered. |
| `ProfileScreen.jsx` | User card, premium upsell, body metrics, settings list. |
| `AiCoachSheet.jsx` | Bottom-sheet AI chat with a tool-action card. |
| `PaywallSheet.jsx` | Full-screen modal — Monthly / Annual / Lifetime plan selector. |
| `App.jsx` | Wires it all together inside the phone frame. |

## What's interactive

- Bottom tab navigation (Home / Calendar / Analytics / Profile).
- Center FAB opens the active session.
- Set rows toggle complete/incomplete; "Add set" appends to an exercise.
- "Finish" on the session returns to Home.
- AI Coach CTA on Home opens the chat sheet; typing + Enter sends.
- Profile premium card opens the paywall; plan tap selects.

## What's not

- No persistence (state resets on reload).
- No real timer countdown — the rest-pill ring is static.
- No exercise database, no muscle map, no nutrition or social — the brief specifies these but they're beyond this kit's scope. Add as additional screen modules.

## Substitutions

Icons are inline JSX redraws of Lucide glyphs (no CDN dependency) — see CAVEATS in the root README for the iconography substitution flag.
