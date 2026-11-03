# TEST_READY — Manzar 74 Diagnostics Verification Suite

**Status**: READY FOR MILESTONE EXECUTION & HARDENING GATE  
**Test Suite Path**: `c:\DEVops\manzar\scripts\verify-74-diagnostics.mjs`  
**Test Methodology**: `c:\DEVops\manzar\TEST_INFRA.md` (4-Tier Verification Hierarchy)  
**Author**: `test_writer_1`  
**Date**: 2026-11-03  

---

## 1. Executive Summary
The automated verification and E2E test suite for all 74 diagnostics has been authored, verified, and integrated into the project. It programmatically validates the resolution of every single diagnostic item cataloged in `ORIGINAL_REQUEST.md` and `PROJECT.md` across 4 progressive tiers:

1. **Tier 1 (Feature Coverage)**: Isolated checks for each of the 74 individual diagnostics (unused imports, deprecated signatures, canonical Tailwind classes, conflicting classes, cookie security, SSRF guards, open redirect sanitizers, dependency overrides).
2. **Tier 2 (Boundary & Corner Cases)**: Adversarial attack payloads fuzzing SSRF hostname allowlists (bypasses, IP literals, metadata service IPs, userinfo injection), Open Redirect sanitizers (protocol-relative URLs, backslash bypasses, XSS schemes), and screenshot data-URI MIME sanitizers.
3. **Tier 3 (Cross-Feature Combinations)**: Cross-module synchronization of cookie security flags and client-side router navigation, screenshot modal safety across user and admin portals, and Tailwind v4 consistency across all touched views.
4. **Tier 4 (Real-World Application Gate)**: Authoritative compiler and linter subprocess verification (`npx.cmd tsc --noEmit`, `npx.cmd eslint <touched_files>`, `npm.cmd ls qs`).

---

## 2. Test Execution Commands

```bash
# Run the entire 4-tier suite across all 74 diagnostics
node scripts/verify-74-diagnostics.mjs

# Run individual tiers
node scripts/verify-74-diagnostics.mjs --tier=1      # Feature coverage (74 diagnostics)
node scripts/verify-74-diagnostics.mjs --tier=2      # Adversarial boundary fuzzing
node scripts/verify-74-diagnostics.mjs --tier=3      # Cross-feature integration
node scripts/verify-74-diagnostics.mjs --tier=4      # tsc, eslint, npm ls qs gate

# Run milestone-scoped checks (for worker fast-feedback)
node scripts/verify-74-diagnostics.mjs --tier=1 --milestone=M1   # Dependencies & Seed (100% PASS)
node scripts/verify-74-diagnostics.mjs --tier=1 --milestone=M2   # Security, Auth & Navigation
node scripts/verify-74-diagnostics.mjs --tier=1 --milestone=M3   # Merch Domain & Admin
```

---

## 3. Baseline Verification Results (Current State)

Execution of `node scripts/verify-74-diagnostics.mjs` against the initial codebase baseline:

| Tier | Description | Invocations | Passing | Failing | Pass Rate | Status |
|---|---|---|---|---|---|---|
| **Tier 1** | Feature Coverage (All 74 Diagnostics) | 74 | 6 | 68 | 8.1% | M1 Complete; M2 & M3 In Progress |
| **Tier 2** | Boundary & Adversarial Fuzzing | 3 | 0 | 3 | 0.0% | Awaiting M2 & M3 Security Sanitizers |
| **Tier 3** | Cross-Feature Flows | 3 | 0 | 3 | 0.0% | Awaiting M2 & M3 Navigation & Proof Cleanups |
| **Tier 4** | Real-World Application Gate | 3 | 3 | 0 | 100.0% | `tsc`, `eslint`, `npm ls qs` Clean |
| **TOTAL** | **Full Verification Suite** | **83** | **9** | **74** | **10.8%** | **BASELINE ESTABLISHED** |

### Breakdown by Milestone (Tier 1):
- **Milestone 1 (Diagnostics 26-29, 58-59)**: **6 / 6 PASSED (100%)**
  - [#26] ✓ `prisma/seed.ts`: Unused import `'EventStatus'` removed.
  - [#27] ✓ `prisma/seed.ts`: Unused import `'MANZAR_SECRETARIES'` removed.
  - [#28] ✓ `prisma/seed.ts`: Identifier `'EventStatus'` eliminated.
  - [#29] ✓ `prisma/seed.ts`: Identifier `'MANZAR_SECRETARIES'` eliminated.
  - [#58] ✓ `package.json`: Overrides specify `"qs": "^6.17.1"`.
  - [#59] ✓ `package-lock.json`: Lockfile resolves `qs@6.17.1` (CVE-2024-45296 patched).
- **Milestone 2 (Diagnostics 60-74)**: **0 / 15 PASSED** (Assigned to M2 Worker: `middleware.ts`, `MobileMenu.tsx`, `DashboardNav.tsx`, `Navbar.tsx`, `PreRegistrationLoginForm.tsx`, `GeneralRegistrationForm.tsx`).
- **Milestone 3 (Diagnostics 1-25, 30-57)**: **0 / 53 PASSED** (Assigned to M3 Worker: `MerchAdminClient.tsx`, `MerchCartDrawer.tsx`).

---

## 4. Verification Checkpoints for Implementation Workers

### Milestone 2 Worker Fast-Verification:
Run:
```bash
node scripts/verify-74-diagnostics.mjs --tier=1 --milestone=M2
```
Must verify:
- Cookie Secure flags in `MobileMenu.tsx`, `DashboardNav.tsx`, and `Navbar.tsx`.
- Router navigation in `MobileMenu.tsx` (`router.push('/')` instead of `window.location.href = '/'`).
- Host allowlist guard in `middleware.ts`.
- `getSafeRedirectUrl` usage in `PreRegistrationLoginForm.tsx` and `GeneralRegistrationForm.tsx`.
- Canonical class `bg-linear-to-r` in `MobileMenu.tsx` and `GeneralRegistrationForm.tsx`.

### Milestone 3 Worker Fast-Verification:
Run:
```bash
node scripts/verify-74-diagnostics.mjs --tier=1 --milestone=M3
```
Must verify:
- Unused Lucide icons removed from `MerchAdminClient.tsx`.
- Unused `React` import removed from `MerchAdminClient.tsx`.
- Bare `React.FormEvent` updated to parameterized form events in `MerchCartDrawer.tsx`.
- Unused `isPending` variable removed from `MerchCartDrawer.tsx`.
- `win.document.write` removed from both files.
- `window.open` raw sinks eliminated.
- Conflicting `py-1` and `py-1.5` classes resolved in `MerchCartDrawer.tsx`.
- All Tailwind arbitrary classes updated to canonical v4 equivalents (`max-w-55`, `max-w-32.5`, `min-h-75`, `md:min-h-125`, `h-100`, `md:h-130`, `bg-white/2`, `max-w-35`, `lg:max-h-212.5`, `bg-linear-to-b`, `from-white/8`, `max-w-60`, `hover:bg-white/2`, `max-w-52.5`).

### Milestone 4 Gatekeeper Verification:
Run:
```bash
node scripts/verify-74-diagnostics.mjs
```
Must exit with code 0 (83/83 passing assertions, 100% pass rate).
