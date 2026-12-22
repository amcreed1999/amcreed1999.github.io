# Hero planet legibility and orbit labels

Local checks against the Next.js static export (`npm run build`, then serve `out`).

| Viewport | Screenshots / recording |
| --- | --- |
| 1363 × 900 | [Hero](hero-desktop.png) · [Reduced motion](hero-desktop-reduced-motion.png) · [Recording](hero-orbit-desktop.mp4) |
| 390 × 844 | [Hero](hero-mobile.png) |

## Orbit label availability

`getAvailableOrbitProjects()` only includes a label when `src/app/work/<id>/page.tsx` exists. Today that ships Invoicing and Fleet tracking. FCX MCP and Driver assignment appear automatically on the next build after their pages land — no further edit to the candidate list is required.
