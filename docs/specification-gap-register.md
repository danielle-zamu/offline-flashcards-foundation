# Specification Gap Register

No item in this register authorizes an architectural change. Resolve each item against the Canonical Specification first, then the Blueprint, and record an explicit implementation decision before affected production work.

| ID | Gap | Required by | Status |
|---|---|---|---|
| GAP-001 | Numeric input-length limits are not fully specified. | Content Management | Open |
| GAP-002 | `reviewSortMode` allowed values and default require confirmation. | Data Model / Study Workflow | Open |
| GAP-003 | Checksum algorithm and canonical serialization require definition. | Import / Export | Open |
| GAP-004 | Exact behavior for all NEW and RELEARNING rating transitions requires a locked test table. | Scheduler | Open |
| GAP-005 | Restore staging representation must be defined without exposing staged data to active workflows. | Restore | Open |

## Foundation decisions

| ID | Decision | Rationale |
|---|---|---|
| FDN-001 | Use `HashRouter`. | Static GitHub Pages hosting has no server rewrite support; hashes preserve direct navigation without a 404 fallback. |
| FDN-002 | Use Vite `base: './'`. | Keeps built asset paths repository-name independent for Pages deployment. |
| FDN-003 | Use prompt-based PWA updates. | Avoids silently activating a new service worker during active offline work. |
| FDN-004 | Precache the application shell only. | Phase 1 has no remote runtime data and must remain offline-capable without inventing sync or update services. |
