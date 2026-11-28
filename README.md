# Reefmap: Starter Pack

The starting point for the **Reefmap** coding tutorial: a Next.js app that turns any public GitHub repository into a 3D maple tree (every file is a leaf, every folder a branch) using three.js.

The Starter Pack has the project setup and all assets done, so the tutorial can go straight to building. The components, data logic and 3D scene are written during the tutorial.

## Requirements

- Node.js **20.9 or newer** (Node 22 LTS recommended)
- npm

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Other commands:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
npm run lint       # oxlint
```

No environment variables or API keys are needed.

## What's already here

- **Next.js App Router + TypeScript (strict)** configured, with the `@/*` import alias pointing to `src/`.
- **Tailwind CSS v4** wired through PostCSS. The color tokens and base styles live in `src/app/globals.css` (`foam`, `ink`, `foam-line`, and so on) and become utilities like `bg-foam` and `text-ink-dim`.
- **Fonts** (DM Sans, IBM Plex Mono) hosted locally in `src/fonts` and loaded with `next/font/local` in `src/app/layout.tsx`.
- **Metadata**: page title, description and Open Graph tags, driven by `src/lib/site.ts`.
- **Two routes**: `/` and `/reef/[owner]/[repo]`, both simple placeholders.
- **Assets** in `public/`: favicon set, social preview image, and the 3D maple model.

## Project structure

```
reefmap-starter/
├── public/
│   ├── models/maple/
│   │   ├── maple.json        the maple tree: trunk and branches, plus one transform per leaf
│   │   ├── bark.jpg          bark texture
│   │   └── leaf.png          maple leaf texture (with transparency)
│   ├── favicon.svg / favicon.ico / apple-touch-icon.png
│   └── og-image.png
├── src/
│   ├── app/
│   │   ├── layout.tsx        fonts + metadata
│   │   ├── globals.css       Tailwind import, theme tokens, base styles
│   │   ├── page.tsx          home (placeholder)
│   │   └── reef/[owner]/[repo]/page.tsx   explorer route (placeholder)
│   ├── components/           empty: built in the tutorial
│   ├── context/  hooks/  services/  types/  utils/      empty: built in the tutorial
│   ├── fonts/                local font files
│   └── lib/site.ts           site name, tagline, example repos
├── package.json
├── tsconfig.json  next.config.ts  postcss.config.mjs  .oxlintrc.json
└── README.md
```

## Key dependencies

| Package | Used for |
| --- | --- |
| `next`, `react`, `react-dom` | App framework |
| `tailwindcss`, `@tailwindcss/postcss` | Styling |
| `three`, `@react-three/fiber`, `@react-three/drei` | The 3D scene |
| `framer-motion` | UI animation |
| `lenis` | Smooth scrolling |
| `axios` | GitHub API requests |
| `lucide-react` | Icons |

## Credits

Tutorial by **Script Valley**. Fonts: DM Sans and IBM Plex Mono (SIL Open Font License 1.1). The sugar maple model and textures come from a third-party download; check its license before using the project commercially.
