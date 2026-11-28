# Offline Flashcards

Roadmap Phase 1 foundation for a free, offline-first flashcard PWA. This package intentionally contains no production flashcard data model, scheduler, import/export, restore, sync, backend, or account system.

## Requirements
- Node.js 20.19 or later; Node.js 22 LTS is recommended.
- npm

## Start locally
```bash
npm install
npm run dev
```

## Verify
```bash
npm run typecheck
npm test
npm run build
npm run test:e2e
```
Install Playwright browsers once if needed:
```bash
npx playwright install
```

## GitHub Pages deployment
1. Create a GitHub repository and push this project to its `main` branch.
2. In GitHub, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. The included workflow tests, builds, and deploys the static `dist/` artifact.

Routing uses `HashRouter`, and Vite uses relative asset paths. This avoids dependence on a particular repository name and prevents path-refresh failures on static Pages hosting.

## PWA update behavior
`vite-plugin-pwa` uses prompt-based updates. The application shell is precached for offline launch. No runtime cloud data, synchronization, account, or update-discovery system is present.

## Structure
- `src/components`: reusable UI components
- `src/screens`: route-level screens
- `src/styles`: plain CSS
- `src/test`: unit-test setup
- `tests/e2e`: Playwright tests
- `docs`: verification and decision records
- Empty `.gitkeep` directories reserve the Blueprint layers without speculative implementation.

## Phase 1 completion
Automated tests and a successful deployment are necessary but not sufficient. Complete `docs/foundation-verification-checklist.md`, including the real iPhone Add-to-Home-Screen and offline-launch checks, before closing Roadmap Phase 1.
