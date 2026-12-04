# Eminent Global Enterprises website

Next.js 16 (App Router, TypeScript), React Three Fiber, GSAP + ScrollTrigger, Lenis, Tailwind v4.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

- All copy and data: `lib/content.ts` (add a venture, founder or expertise row there).
- 3D hero letters: `components/HeroWords.tsx`, glyph outlines in `lib/glyphs.ts`.
- Venture pages: `app/ventures/[id]/page.tsx`, built statically from `VENTURES`.
