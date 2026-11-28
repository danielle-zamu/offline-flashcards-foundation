# Roadmap Phase 2 Implementation Package

Copy the contents of this package into the root of the existing `offline-flashcards-foundation` project while GitHub Desktop is on the `roadmap-phase-2` branch.

This package adds an isolated IndexedDB/Dexie architecture-validation prototype. It does not create or access the future production database `flashcard-db`.

## Files replaced
- `src/App.tsx`
- `src/screens/HomeScreen.tsx`
- `src/styles/index.css`
- `tests/e2e/foundation.spec.ts`

## Files added
- `src/prototypes/architectureValidation/architecturePrototypeTypes.ts`
- `src/prototypes/architectureValidation/architecturePrototypeDb.ts`
- `src/prototypes/architectureValidation/architecturePrototypeService.ts`
- `src/prototypes/architectureValidation/ArchitectureValidationScreen.tsx`
- `src/prototypes/architectureValidation/ArchitectureValidationScreen.test.tsx`
- `src/prototypes/architectureValidation/architecturePrototypeService.test.ts`
- `docs/roadmap-phase-2-validation.md`

## Local verification commands
Run one at a time:

```powershell
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd run preview
```

The Playwright test is prepared but should be run after its browsers are installed:

```powershell
npx.cmd playwright install
npm.cmd run test:e2e
```
