# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## Locked visual direction

- Use a light, exceptionally clear theme with luminous white and powder-blue surfaces.
- Keep deep navy typography, confident visual weight, generous spacing, cobalt-blue accents, and premium device mockups.
- The overall feeling should be fresh, positive, trustworthy, and premium. Avoid dark themes, beige editorial styling, neon accents, and dense card grids.
- The selected visual source is the second light-theme concept generated on 2026-12-17 (`exec-f1c5fca9-3b75-4a1b-aa1d-d149e7de8193.png`).
