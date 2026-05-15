---
name: tracknfit-design
description: Use this skill to generate well-branded interfaces and assets for TrackNFit, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

# TrackNFit design skill

Read the `README.md` file in this skill folder first — it contains the canonical content + visual foundations, the iconography rules, and the open caveats. Then explore the other files:

- `colors_and_type.css` — every design token (light / dark / auto). Import this first in any HTML artifact.
- `assets/` — logos (JPEG + transparent PNGs).
- `preview/*.html` — small static cards that demonstrate each design token in use. Skim before designing new components so your output stays consistent.
- `ui_kits/app/` — React/JSX recreation of the mobile app. Lift components (`TnfCard`, `TnfPrimaryButton`, `TabBar`, `ExerciseCard`, `RestPill`, etc.) when prototyping screens.

## How to use this skill

**Visual artifacts** (slides, mocks, throwaway prototypes, marketing pages): copy `colors_and_type.css` and the relevant logo asset into the new file's folder, then build static HTML. Always import the token CSS first; only deviate from tokens when truly necessary. Reuse JSX components from `ui_kits/app/` for mobile screens — they're battle-tested in the kit.

**Production code**: read the foundations and copy concrete values (gradient stops, radii, shadow recipes) into the codebase as variables/tokens. Match the iOS-clean motion language: `cubic-bezier(0.32, 0.72, 0, 1)` at 240 ms is the default ease for nearly everything.

## Non-negotiables (read these every time)

- **No emoji.** Ever. Anywhere. If the moment needs energy, use the performance gradient on a stat or icon — not 🔥.
- **One performance gradient per screen.** `#FF2D55 → #FF8A1A`. Only on primary CTA, FAB, PR celebration, paywall hero, or splash. Two reds compete; pick one.
- **Always second person.** "You're up 14% on volume" — never "we" or "let's".
- **Tabular-numeric monospace** for every weight, rep, timer, percentage, heart rate. Never proportional digits on data.
- **Manrope** for type. **JetBrains Mono** for numerics. No Inter, no Roboto, no system fonts.
- **Cards = surface-1 fill + 18 px radius + soft md shadow + no border.** Never a colored left-edge accent.
- **Hover ≠ color shift.** Translate Y up 1 px, deepen shadow. Press scales to 0.97.

## If the user invokes the skill without further guidance

Ask what they want to build (screen mockup, marketing page, email, full prototype), then ask 3–5 targeted questions before producing anything:
1. Surface — mobile screen, desktop, email, paywall, deck slide?
2. Light, dark, or auto?
3. Specific component or full screen flow?
4. Real copy + numbers, or placeholder?
5. Any deviations from the existing system, or strict adherence?

Then act as an expert designer for TrackNFit and output HTML artifacts (or production code) using the foundations here.
