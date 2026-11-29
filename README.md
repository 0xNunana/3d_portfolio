# Paul Yao Kudaya: personal website

Live at https://0xnunana.vercel.app. Next.js (App Router), React 19, Tailwind CSS v4 and three.js.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
```

`RESEND_API_KEY` (in `.env.local` / Vercel) powers the contact form. Without it the form shows a clear "email me directly" message.

Linting: typescript-eslint does not support TypeScript 7 yet, so run `npm i --no-save typescript@6 && npm run lint`, then `npm ci` to restore.

## Where things live

- `lib/content.ts`: every fact on the site (research, experience, education, publications, links). Edit content here, not in components. Facts must match the CV in `public/`.
- `app/page.tsx`: home page, composed from `components/home/*`.
- `app/research/[slug]/page.tsx`: one page per research project, generated from `research` in `lib/content.ts`.
- `components/hero/LatticeScene.tsx`: the WebGL hero (a 28 × 28 lattice moving between FP32 and INT8). three.js loads after the page is idle; software-rendered WebGL, low-memory devices and reduced motion get the static `LatticeFallback`.
- `components/viz/*`: research figures. They show methods and verified numbers only.
- `app/globals.css`: design tokens (`@theme`) and the motion system. Reveal-on-scroll is driven by one observer (`components/RevealObserver.tsx`) and the `data-reveal` attribute.
