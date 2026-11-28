# Roadmap Phase 1 Verification Checklist

## Automated
- [ ] `npm ci` completes.
- [ ] `npm run typecheck` passes.
- [ ] `npm test` passes.
- [ ] `npm run build` creates `dist/`.
- [ ] `npm run test:e2e` passes in Chromium, WebKit, and iPhone WebKit emulation.
- [ ] GitHub Actions deploys `dist/` to GitHub Pages.

## Manual: all platforms
- [ ] Deployed URL opens without a server.
- [ ] Home and placeholder routes navigate correctly.
- [ ] Refreshing a hash route returns to the same route.
- [ ] Manifest is recognized.
- [ ] Service worker controls the app after the first visit.
- [ ] Application shell opens with networking disabled after the first successful load.
- [ ] No server, account, cloud database, or synchronization dependency is present.

## Manual: iPhone Safari
- [ ] Open the GitHub Pages URL in Safari.
- [ ] Use Share > Add to Home Screen.
- [ ] Launch from the Home Screen in standalone display mode.
- [ ] Navigate through all primary routes.
- [ ] Close and relaunch the PWA.
- [ ] Disable connectivity and confirm the shell launches.

## Manual: Windows and macOS
- [ ] Verify Chrome on Windows.
- [ ] Verify Safari on macOS.
- [ ] Confirm keyboard focus is visible and touch targets are usable.

Phase 1 is not closed until the real-device iPhone checks pass.
