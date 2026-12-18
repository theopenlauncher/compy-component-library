<div align="center">

# Compy

**A curated playground of the best React components on the web — live, readable, and properly credited.**

[![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-15-0055ff?logo=framer&logoColor=white)](https://motion.dev)
[![Components](https://img.shields.io/badge/components-17-7f8f6a)](#catalogue)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-22c55e)](#contributing)

</div>

---

## Overview

Compy is a hand-picked collection of interactive React components worth keeping. Every entry is:

- **Live** — rendered on its own stage, ready to click, type into, and break.
- **Readable** — its full source is shown alongside it, with a one-click copy.
- **Credited** — the original author is named and linked on the list and on the component's page.
- **Self-contained** — one folder per component, with its own styles and metadata.

## Catalogue

| #  | Component | Category | Tags | Author |
|----|-----------|----------|------|--------|
| 01 | **Huddle** — a voice room where people pop in, the row makes room, and a wave plays on whoever is talking | Social | `voice` `avatars` `layout animation` `framer-motion` | [bencho.dev](https://bencho.dev) |
| 02 | **Seek** — a search icon that becomes a search field; one object whose width is the state | Inputs | `search` `spring` `magnetic` `input` | [bencho.dev](https://bencho.dev) |
| 03 | **Stacked Bars** — a stacked bar chart you scrub along; a ring hugs the column and a tooltip glides beside it | Data | `chart` `tooltip` `spring` `framer-motion` | [bencho.dev](https://bencho.dev/blocks/stacked-bars) |
| 04 | **Like** — a like button whose heart blooms into confetti while the count rolls like an odometer | Buttons | `button` `confetti` `counter` `framer-motion` | [bencho.dev](https://bencho.dev/blocks/like) |
| 05 | **Slingshot** — an elastic socket you pull back and let go; the ball arcs and bounces round the card | Playful | `physics` `drag` `spring` `game` | [bencho.dev](https://bencho.dev/blocks/slingshot) |
| 06 | **Context Meter** — a model's context window as a field of dots, one per thousand tokens, with a compact that ripples | Data | `ai` `meter` `dots` `framer-motion` | [bencho.dev](https://bencho.dev/blocks/context-meter) |
| 07 | **Toast Stack** — three stacked toasts that fan out into a list on hover and refill when you dismiss one | Feedback | `toast` `notification` `spring` `framer-motion` | [bencho.dev](https://bencho.dev/blocks/toast-stack) |
| 08 | **Emoji Reactions** — a message that turns into an emoji picker; your pick flies to its chip and the count rolls up | Social | `emoji` `reactions` `picker` `framer-motion` | [bencho.dev](https://bencho.dev/blocks/emoji-reactions) |
| 09 | **Voice Note** — hold to record, slide left to bin it, then play and scrub through its bars | Inputs | `audio` `hold` `scrub` `gesture` | [bencho.dev](https://bencho.dev/blocks/voice-note) |
| 10 | **Signature Pad** — ink that thins with speed, folds into a Signed pill, and rewinds on Clear | Inputs | `signature` `drawing` `svg` `form` | [bencho.dev](https://bencho.dev/blocks/signature) |
| 11 | **Asset Swap** — a two-slab token swap whose arrow keeps turning and whose slab grows into the coin picker | Finance | `swap` `crypto` `picker` `framer-motion` | [bencho.dev](https://bencho.dev/blocks/asset-swap) |
| 12 | **One-Time Code** — code cells that fuse into one capsule on a right code and shiver empty on a wrong one | Inputs | `otp` `input` `goo` `verification` | [bencho.dev](https://bencho.dev/blocks/one-time-code) |
| 13 | **Slide to Confirm** — a handle you drag across a track that finishes on its own and unfurls into a check | Buttons | `slider` `confirm` `drag` `framer-motion` | [bencho.dev](https://bencho.dev/blocks/slide-confirm) |
| 14 | **Image Compare** — a before/after slider whose line bends like jelly when you swing it | Media | `before-after` `slider` `spring` `image` | [bencho.dev](https://bencho.dev/blocks/image-compare) |
| 15 | **Generate** — a picture that forms like a generated image — shapes, then form, then grain | Media | `ai` `image` `svg-filter` `loading` | [bencho.dev](https://bencho.dev/blocks/generate) |
| 16 | **Create Menu** — a Create pill that melts open into a menu on a gooey metaball filter | Navigation | `menu` `goo` `metaball` `framer-motion` | [bencho.dev](https://bencho.dev/blocks/liq-create) |
| 17 | **Dock** — a magnifying dock whose icons swell on a curve around the pointer while one label glides above | Navigation | `dock` `magnify` `tooltip` `lucide` | [bencho.dev](https://bencho.dev/blocks/dock) |

> Seek also powers the search box on the landing page.

## Features

- **Natural dark theme** — warm charcoal ground, bone text, and a sage accent; components sit on their own lit stage
- **Interactive dotted background** — a single canvas whose dots swell, brighten and lean away from the cursor, with a ripple on click
- **Motion throughout** — staggered entrances, cursor-following spotlights on cards, animated search filtering, and page transitions (Framer Motion)
- **Landing page** with a numbered list of live previews
- **Search** across names, descriptions, categories, tags, and authors
- **Component pages** with a large interactive stage, reset, install command, tabbed source viewer, and previous/next navigation
- **A single index** (`src/components/index.ts`) that drives the list
- **Zero router dependency** — lightweight hash routing (`#/c/<slug>`)
- **Respects `prefers-reduced-motion`** — the dot field goes static and animations are reduced

## Getting started

**Requirements:** Node.js 20 or newer.

```bash
git clone https://github.com/theopenlauncher/compy-component-library.git
cd compy-component-library
npm install
npm run dev
```

Then open <http://localhost:5173>.

### Scripts

| Command             | Description                          |
|---------------------|--------------------------------------|
| `npm run dev`       | Start the development server         |
| `npm run build`     | Build for production into `dist/`    |
| `npm run preview`   | Serve the production build locally   |
| `npm run typecheck` | Run the TypeScript compiler (no emit)|

## Project structure

```
src/
├── components/
│   ├── index.ts            # The index — every component, in list order
│   ├── types.ts            # The PlaygroundEntry type
│   ├── huddle/
│   │   ├── Huddle.tsx      # Component
│   │   ├── huddle.css      # Styles
│   │   └── index.ts        # Entry: name, author, tags, dependencies, source
│   ├── seek/
│   │   ├── Seek.tsx
│   │   ├── seek.css
│   │   └── index.tsx
│   ├── stacked-bars/
│   │   ├── StackedBars.tsx
│   │   ├── StackedBars.css
│   │   └── index.ts
│   ├── like/
│   │   ├── Like.tsx
│   │   ├── Like.css
│   │   └── index.ts
│   ├── slingshot/
│   │   ├── Slingshot.tsx
│   │   ├── Slingshot.css
│   │   └── index.ts
│   ├── context-meter/
│   │   ├── ContextMeter.tsx
│   │   ├── ContextMeter.css
│   │   └── index.ts
│   ├── toast-stack/
│   │   ├── ToastStack.tsx
│   │   ├── ToastStack.css
│   │   └── index.ts
│   ├── emoji-reactions/
│   │   ├── Reactions.tsx
│   │   ├── Reactions.css
│   │   └── index.ts
│   ├── voice-note/
│   │   ├── VoiceNote.tsx
│   │   ├── VoiceNote.css
│   │   └── index.ts
│   ├── signature/
│   │   ├── Signature.tsx
│   │   ├── Signature.css
│   │   └── index.ts
│   ├── asset-swap/
│   │   ├── Swap.tsx
│   │   ├── Swap.css
│   │   └── index.ts
│   ├── one-time-code/
│   │   ├── Otp.tsx
│   │   ├── Otp.css
│   │   └── index.ts
│   ├── slide-confirm/
│   │   ├── SlideConfirm.tsx
│   │   ├── SlideConfirm.css
│   │   └── index.ts
│   ├── image-compare/
│   │   ├── Compare.tsx
│   │   ├── Compare.css
│   │   ├── before.svg
│   │   ├── after.svg
│   │   └── index.ts
│   ├── generate/
│   │   ├── Generate.tsx
│   │   ├── Generate.css
│   │   ├── flower.svg
│   │   └── index.ts
│   ├── liq-create/
│   │   ├── Create.tsx
│   │   ├── Create.css
│   │   └── index.ts
│   └── dock/
│       ├── GlassDock.tsx
│       ├── GlassDock.css   # dock rules only, from the original stylesheet
│       ├── dock-theme.css  # Compy stand-ins for bencho's site variables
│       └── index.tsx
├── pages/
│   ├── Landing.tsx         # Hero, search, list
│   ├── ComponentPage.tsx   # Stage, credits, install, source
│   └── Credit.tsx          # Author credit link
├── site/
│   ├── DotField.tsx        # Cursor-reactive dotted background
│   ├── motion.ts           # Shared motion presets
│   └── spotlight.ts        # Cursor spotlight helper
├── App.tsx                 # Shell and routing
├── useHashRoute.ts
└── styles.css              # Site styles
```

## Adding a component

1. **Create a folder** at `src/components/<slug>/` containing the component and its CSS.
2. **Describe it** in an `index.ts` that exports a `PlaygroundEntry` (copy `huddle/index.ts` as a template):

   ```ts
   const entry: PlaygroundEntry = {
     slug: "my-component",
     name: "My Component",
     summary: "One line for the list.",
     description: "A short paragraph for the component's page.",
     category: "Inputs",
     tags: ["tag", "another"],
     author: { name: "author.dev", url: "https://author.dev" },
     dependencies: ["framer-motion"],
     added: "2026-12-18",
     Component: MyComponent,
     source: [{ file: "MyComponent.tsx", code: tsx }],
   };
   ```

3. **Register it** by importing the entry in `src/components/index.ts` and adding it to the array.
4. **Install** any dependencies it needs with `npm i`.

## Contributing

Suggestions are welcome. Please open an issue or pull request with:

- a link to the original component and its author,
- confirmation that its licence permits inclusion, and
- the component added following the steps above.

## Credits

Every component in Compy belongs to the person credited on it. This project only collects and showcases their work — please visit and support the original authors.

| Component | Author |
|-----------|--------|
| Huddle    | [bencho.dev](https://bencho.dev) |
| Seek      | [bencho.dev](https://bencho.dev) |
| Stacked Bars | [bencho.dev](https://bencho.dev/blocks/stacked-bars) |
| Like      | [bencho.dev](https://bencho.dev/blocks/like) |
| Slingshot | [bencho.dev](https://bencho.dev/blocks/slingshot) |
| Context Meter | [bencho.dev](https://bencho.dev/blocks/context-meter) |
| Toast Stack | [bencho.dev](https://bencho.dev/blocks/toast-stack) |
| Emoji Reactions | [bencho.dev](https://bencho.dev/blocks/emoji-reactions) |
| Voice Note | [bencho.dev](https://bencho.dev/blocks/voice-note) |
| Signature Pad | [bencho.dev](https://bencho.dev/blocks/signature) |
| Asset Swap | [bencho.dev](https://bencho.dev/blocks/asset-swap) |
| One-Time Code | [bencho.dev](https://bencho.dev/blocks/one-time-code) |
| Slide to Confirm | [bencho.dev](https://bencho.dev/blocks/slide-confirm) |
| Image Compare | [bencho.dev](https://bencho.dev/blocks/image-compare) |
| Generate | [bencho.dev](https://bencho.dev/blocks/generate) |
| Create Menu | [bencho.dev](https://bencho.dev/blocks/liq-create) |
| Dock | [bencho.dev](https://bencho.dev/blocks/dock) |

The bencho.dev components are free bencho.dev blocks, MIT licensed — © 2026 Lorenzo Cabra. The full notice and the list of bencho.dev blocks are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Gradient avatars by [@outpacelabs/avatars](https://avatars.outpacestudios.com) · Icons by [Phosphor](https://phosphoricons.com).
