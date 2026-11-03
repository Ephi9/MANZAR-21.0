# Test Infrastructure & Methodology — Manzar 74 Diagnostics Verification Suite

## Overview
This document defines the automated verification and End-to-End (E2E) testing framework designed to validate the complete resolution of all 74 lint, TypeScript, Snyk security, and Tailwind CSS v4 diagnostics across the **Manzar 21.0** Next.js platform (`c:\DEVops\manzar`).

The test architecture implements a rigorous **4-Tier Verification Hierarchy**, providing end-to-end guarantees ranging from individual diagnostic isolation to adversarial security boundary fuzzing, cross-feature integration, and whole-project compilation gating.

---

## The 4-Tier Test Architecture

```
+-------------------------------------------------------------------------+
|                  TIER 4: REAL-WORLD APPLICATION GATE                   |
|  npx tsc --noEmit (0 err) | eslint on touched files | npm ls qs (>=6.17)|
+-------------------------------------------------------------------------+
                                    ▲
+-------------------------------------------------------------------------+
|              TIER 3: CROSS-FEATURE INTEGRATION FLOWS                    |
| Cookie Clear + Router Nav | Proof Viewer Sanitizer | Tailwind Harmonize |
+-------------------------------------------------------------------------+
                                    ▲
+-------------------------------------------------------------------------+
|              TIER 2: BOUNDARY & ADVERSARIAL CORNER CASES                |
| SSRF Allowlist Bypasses | Open Redirect Attacks | Data-URI / XSS Fuzzing|
+-------------------------------------------------------------------------+
                                    ▲
+-------------------------------------------------------------------------+
|                   TIER 1: FEATURE COVERAGE (ISOLATION)                  |
| 74 Diagnostics Tested Individually (AST/Pattern/Symbol/Static Analysis) |
+-------------------------------------------------------------------------+
```

### Tier 1: Feature Coverage (Diagnostics in Isolation)
Every single one of the 74 diagnostics cataloged in `PROJECT.md` and `ORIGINAL_REQUEST.md` is mapped to an isolated verification assertion:

1. **Dead Imports & Unused Symbols** (Diagnostics 1-7, 9-14, 26-29, 32, 34):
   - AST / regex validation ensuring unused variables (`Filter`, `ChevronDown`, `AlertCircle`, `User`, `Phone`, `Calendar`, `EventStatus`, `MANZAR_SECRETARIES`, `isPending`, `React`) are eradicated from import statements and function scopes.
2. **Deprecated APIs & Types** (Diagnostics 8, 30, 31, 33):
   - Confirms deprecation-free codebase: `win.document.write` replaced with safe DOM/modal handlers; `React.FormEvent` updated to specific typed event signatures (e.g. `React.FormEvent<HTMLFormElement>` or `React.SyntheticEvent`).
3. **Tailwind CSS v4 Canonical Classes** (Diagnostics 15-22, 39-52, 61, 68):
   - Validates that arbitrary and deprecated class syntaxes (`max-w-[220px]`, `max-w-[130px]`, `min-h-[300px]`, `md:min-h-[500px]`, `h-[400px]`, `md:h-[520px]`, `bg-white/[0.02]`, `max-w-[140px]`, `lg:max-h-[850px]`, `bg-gradient-to-b`, `from-white/[0.08]`, `max-w-[240px]`, `hover:bg-white/[0.02]`, `max-w-[210px]`, `bg-gradient-to-r`) are completely transformed into their canonical Tailwind v4 equivalents (`max-w-55`, `max-w-32.5`, `min-h-75`, `md:min-h-125`, `h-100`, `md:h-130`, `bg-white/2`, `max-w-35`, `lg:max-h-212.5`, `bg-linear-to-b`, `from-white/8`, `max-w-60`, `hover:bg-white/2`, `max-w-52.5`, `bg-linear-to-r`).
4. **Tailwind CSS Conflicting Classes** (Diagnostics 35-38):
   - Ensures no conflicting utility declarations apply simultaneously (e.g. `py-1` and `py-1.5` at tab buttons in `MerchCartDrawer.tsx`).
5. **Security Defect Eradication** (Diagnostics 23-25, 53-57, 58-59, 60, 62-67, 69-74):
   - Confirms `Secure` attribute on sensitive session cookie strings in `MobileMenu.tsx`, `DashboardNav.tsx`, and `Navbar.tsx`.
   - Confirms Next.js navigation (`useRouter().push`) is used instead of direct `window.location.href = '/'` in `MobileMenu.tsx`.
   - Confirms elimination of raw `window.open` calls with unsanitized parameters.
   - Confirms SSRF checks in `middleware.ts`.
   - Confirms Open Redirect sanitization in `PreRegistrationLoginForm.tsx` and `GeneralRegistrationForm.tsx`.
   - Confirms `qs` package resolution in `package.json` overrides.

---

### Tier 2: Boundary & Corner Cases (Adversarial Security Fuzzing)
Tier 2 subjects the security contracts to empirical, adversarial attack vectors:

1. **SSRF Allowlist Contract (`isAllowedHost`)**:
   - **Allowed**: `localhost`, `127.0.0.1`, `manzar21.me`, `www.manzar21.me`, `stage.manzar21.me`, `manzar.vercel.app`, `preview-pr-12.vercel.app`.
   - **Rejected (Attack Payloads)**:
     - `http://evil.com` / `evil.com`
     - `169.254.169.254` (Cloud Instance Metadata Service)
     - `10.0.0.1`, `192.168.1.1` (Internal private RFC1918 subnets)
     - `manzar21.me.attacker.com` (Subdomain spoofing / suffix confusion)
     - `evil-manzar21.me`
     - `notmanzar21.me`
     - `manzar21.me@attacker.com` (Userinfo URL parsing flaw)
     - `attacker.com/manzar21.me`
     - `evilvercel.app`
     - Empty host `""`, `null`, `undefined`

2. **Open Redirect Sanitizer Contract (`getSafeRedirectUrl`)**:
   - **Allowed**: `/dashboard`, `/tickets`, `/profile`, `/merch`, `/events?cat=dance&sort=asc`, `/?source=app`.
   - **Rejected & Sanitized to Fallback (`/dashboard`)**:
     - `//attacker.com` (Protocol-relative URL)
     - `/\attacker.com` (Backslash bypass)
     - `/\\attacker.com`
     - `https://evil.com/login` (Full external URL)
     - `http://evil.com`
     - `javascript:alert(document.cookie)` (XSS via pseudo-protocol)
     - `data:text/html,<script>alert(1)</script>`
     - `vbscript:msgbox(1)`
     - `///evil.com`
     - `\\attacker.com\path`
     - Empty `""`, `null`, `undefined`

3. **Safe Screenshot & Receipt Opener (`openSafeScreenshot` / Proof Preview)**:
   - **Allowed**:
     - Relative image paths: `/uploads/proofs/123.png`, `/images/hero.webp`
     - Valid base64 image data URIs: `data:image/png;base64,iVBORw0KGgo...`, `data:image/jpeg;base64,...`
   - **Rejected**:
     - Non-image MIME types: `data:text/html,...`, `data:application/javascript,...`
     - External URLs: `https://evil.com/fake.png`
     - Malformed data URIs or executable payloads

---

### Tier 3: Cross-Feature Integration Flows
Tier 3 validates multi-module interoperability and state synchronization:

1. **Session Logout Synchronization Flow**:
   - Tests that `MobileMenu.tsx`, `DashboardNav.tsx`, and `Navbar.tsx` apply identical session cookie eviction semantics:
     `manzar-session=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT; Max-Age=0; Secure;`
   - Tests that client-side route transitions trigger Next.js internal router pushing (`router.push('/')`) rather than harsh window unloads.
2. **Proof Modal & Receipt Inspection Flow**:
   - Verifies neither `MerchAdminClient.tsx` nor `MerchCartDrawer.tsx` contains `document.write` or unescaped HTML template literals.
   - Verifies payment proof images render safely inside React modal structures with proper `Image` or sanitized handlers.
3. **Tailwind v4 Harmonization Across Domains**:
   - Scans all touched JSX files to ensure no regressions back to deprecated Tailwind v3 arbitrary utility brackets where v4 numeric classes exist.

---

### Tier 4: Real-World Application & Project Gate
Tier 4 represents the authoritative gatekeepers of the CI/CD pipeline:

1. **TypeScript Compilation Check**:
   - Command: `npx.cmd tsc --noEmit`
   - Requirement: Zero errors, exit code 0.
2. **ESLint Code Health**:
   - Command: `npx.cmd eslint <touched_files>`
   - Touched Files:
     - `manzar/prisma/seed.ts`
     - `manzar/src/middleware.ts`
     - `manzar/src/features/auth/components/PreRegistrationLoginForm.tsx`
     - `manzar/src/components/registration/GeneralRegistrationForm.tsx`
     - `manzar/src/components/navigation/MobileMenu.tsx`
     - `manzar/src/components/navigation/DashboardNav.tsx`
     - `manzar/src/components/navigation/Navbar.tsx`
     - `manzar/src/app/(admin)/admin/merch/MerchAdminClient.tsx`
     - `manzar/src/components/merch/MerchCartDrawer.tsx`
   - Requirement: Zero warnings, zero errors on all touched files.
3. **Dependency Security Check**:
   - Command: `npm.cmd ls qs`
   - Requirement: Confirms resolution to `qs@6.17.1` or higher via `package.json` overrides, eliminating Snyk vulnerability CVE-2024-45296 / improper escaping.

---

## Test Runner Architecture

The test suite is implemented as a standalone, dependency-free Node.js ESM script:
- Path: `c:\DEVops\manzar\scripts\verify-74-diagnostics.mjs`

### Execution Command
```bash
# Run the full 4-tier verification suite
node scripts/verify-74-diagnostics.mjs

# Run specific tiers
node scripts/verify-74-diagnostics.mjs --tier=1
node scripts/verify-74-diagnostics.mjs --tier=2
node scripts/verify-74-diagnostics.mjs --tier=3
node scripts/verify-74-diagnostics.mjs --tier=4

# Run specific milestone
node scripts/verify-74-diagnostics.mjs --milestone=M1
node scripts/verify-74-diagnostics.mjs --milestone=M2
node scripts/verify-74-diagnostics.mjs --milestone=M3

# Output machine-readable JSON
node scripts/verify-74-diagnostics.mjs --json
```

### Exit Codes & Pass/Fail Semantics
- **Exit Code 0**: 100% of selected tests passed. All targeted diagnostics are completely resolved.
- **Exit Code 1**: One or more assertions failed. The runner outputs detailed diagnostic failure information, including file, line, expected value, actual value, and recommended remediation.

---

## Authoritative Mapping: All 74 Diagnostics

| ID | File | Category | Diagnostic Description | Tier |
|---|---|---|---|---|
| 1 | `MerchAdminClient.tsx:3` | TS Hint | Unused import `'React'` | Tier 1 |
| 2 | `MerchAdminClient.tsx:10` | TS Hint | Unused import `'Filter'` | Tier 1 |
| 3 | `MerchAdminClient.tsx:20` | TS Hint | Unused import `'ChevronDown'` | Tier 1 |
| 4 | `MerchAdminClient.tsx:21` | TS Hint | Unused import `'AlertCircle'` | Tier 1 |
| 5 | `MerchAdminClient.tsx:24` | TS Hint | Unused import `'User'` | Tier 1 |
| 6 | `MerchAdminClient.tsx:25` | TS Hint | Unused import `'Phone'` | Tier 1 |
| 7 | `MerchAdminClient.tsx:26` | TS Hint | Unused import `'Calendar'` | Tier 1 |
| 8 | `MerchAdminClient.tsx:671` | Deprecated DOM | Signature of `win.document.write` is deprecated | Tier 1, 3 |
| 9 | `MerchAdminClient.tsx:10` | ESLint Warning | `'Filter'` defined but never used | Tier 1, 4 |
| 10 | `MerchAdminClient.tsx:20` | ESLint Warning | `'ChevronDown'` defined but never used | Tier 1, 4 |
| 11 | `MerchAdminClient.tsx:21` | ESLint Warning | `'AlertCircle'` defined but never used | Tier 1, 4 |
| 12 | `MerchAdminClient.tsx:24` | ESLint Warning | `'User'` defined but never used | Tier 1, 4 |
| 13 | `MerchAdminClient.tsx:25` | ESLint Warning | `'Phone'` defined but never used | Tier 1, 4 |
| 14 | `MerchAdminClient.tsx:26` | ESLint Warning | `'Calendar'` defined but never used | Tier 1, 4 |
| 15 | `MerchAdminClient.tsx:449` | Tailwind Canonical | `max-w-[220px]` -> `max-w-55` | Tier 1, 3 |
| 16 | `MerchAdminClient.tsx:467` | Tailwind Canonical | `max-w-[130px]` -> `max-w-32.5` | Tier 1, 3 |
| 17 | `MerchAdminClient.tsx:558` | Tailwind Canonical | `min-h-[300px]` -> `min-h-75` | Tier 1, 3 |
| 18 | `MerchAdminClient.tsx:558` | Tailwind Canonical | `md:min-h-[500px]` -> `md:min-h-125` | Tier 1, 3 |
| 19 | `MerchAdminClient.tsx:560` | Tailwind Canonical | `h-[400px]` -> `h-100` | Tier 1, 3 |
| 20 | `MerchAdminClient.tsx:560` | Tailwind Canonical | `md:h-[520px]` -> `md:h-130` | Tier 1, 3 |
| 21 | `MerchAdminClient.tsx:595` | Tailwind Canonical | `bg-white/[0.02]` -> `bg-white/2` | Tier 1, 3 |
| 22 | `MerchAdminClient.tsx:606` | Tailwind Canonical | `max-w-[140px]` -> `max-w-35` | Tier 1, 3 |
| 23 | `MerchAdminClient.tsx:671` | Snyk DOM XSS | Unsanitized input from React state into write | Tier 1, 2, 3 |
| 24 | `MerchAdminClient.tsx:676` | Snyk Open Redirect | Unsanitized input into `window.open` | Tier 1, 2, 3 |
| 25 | `MerchAdminClient.tsx:664` | Snyk DOM XSS | Unsanitized input flows into React state | Tier 1, 3 |
| 26 | `prisma/seed.ts:1` | TS Hint | Unused import `'EventStatus'` | Tier 1 |
| 27 | `prisma/seed.ts:3` | TS Hint | Unused import `'MANZAR_SECRETARIES'` | Tier 1 |
| 28 | `prisma/seed.ts:1` | ESLint Warning | `'EventStatus'` defined but never used | Tier 1, 4 |
| 29 | `prisma/seed.ts:3` | ESLint Warning | `'MANZAR_SECRETARIES'` defined but never used | Tier 1, 4 |
| 30 | `MerchCartDrawer.tsx:302` | Deprecated Type | `'FormEvent'` is deprecated on handleConfirmReservation | Tier 1 |
| 31 | `MerchCartDrawer.tsx:413` | Deprecated Type | `'FormEvent'` is deprecated on handleEmailLookup | Tier 1 |
| 32 | `MerchCartDrawer.tsx:1131` | TS Hint | `'isPending'` declared but never read | Tier 1 |
| 33 | `MerchCartDrawer.tsx:1197` | Deprecated DOM | Signature of `win.document.write` is deprecated | Tier 1, 3 |
| 34 | `MerchCartDrawer.tsx:1131` | ESLint Warning | `'isPending'` assigned a value but never used | Tier 1, 4 |
| 35 | `MerchCartDrawer.tsx:484` | Tailwind Conflict | `'py-1'` applies same CSS properties as `'py-1.5'` | Tier 1, 3 |
| 36 | `MerchCartDrawer.tsx:484` | Tailwind Conflict | `'py-1.5'` applies same CSS properties as `'py-1'` | Tier 1, 3 |
| 37 | `MerchCartDrawer.tsx:500` | Tailwind Conflict | `'py-1'` applies same CSS properties as `'py-1.5'` | Tier 1, 3 |
| 38 | `MerchCartDrawer.tsx:500` | Tailwind Conflict | `'py-1.5'` applies same CSS properties as `'py-1'` | Tier 1, 3 |
| 39 | `MerchCartDrawer.tsx:464` | Tailwind Canonical | `lg:max-h-[850px]` -> `lg:max-h-212.5` | Tier 1, 3 |
| 40 | `MerchCartDrawer.tsx:537` | Tailwind Canonical | `bg-gradient-to-b` -> `bg-linear-to-b` | Tier 1, 3 |
| 41 | `MerchCartDrawer.tsx:537` | Tailwind Canonical | `from-white/[0.08]` -> `from-white/8` | Tier 1, 3 |
| 42 | `MerchCartDrawer.tsx:579` | Tailwind Canonical | `max-w-[240px]` -> `max-w-60` | Tier 1, 3 |
| 43 | `MerchCartDrawer.tsx:627` | Tailwind Canonical | `bg-white/[0.02]` -> `bg-white/2` | Tier 1, 3 |
| 44 | `MerchCartDrawer.tsx:728` | Tailwind Canonical | `bg-white/[0.02]` -> `bg-white/2` | Tier 1, 3 |
| 45 | `MerchCartDrawer.tsx:785` | Tailwind Canonical | `bg-white/[0.02]` -> `bg-white/2` | Tier 1, 3 |
| 46 | `MerchCartDrawer.tsx:815` | Tailwind Canonical | `bg-white/[0.02]` -> `bg-white/2` | Tier 1, 3 |
| 47 | `MerchCartDrawer.tsx:888` | Tailwind Canonical | `bg-gradient-to-b` -> `bg-linear-to-b` | Tier 1, 3 |
| 48 | `MerchCartDrawer.tsx:988` | Tailwind Canonical | `hover:bg-white/[0.02]` -> `hover:bg-white/2` | Tier 1, 3 |
| 49 | `MerchCartDrawer.tsx:1058` | Tailwind Canonical | `bg-white/[0.02]` -> `bg-white/2` | Tier 1, 3 |
| 50 | `MerchCartDrawer.tsx:1070` | Tailwind Canonical | `bg-white/[0.02]` -> `bg-white/2` | Tier 1, 3 |
| 51 | `MerchCartDrawer.tsx:1138` | Tailwind Canonical | `bg-white/[0.02]` -> `bg-white/2` | Tier 1, 3 |
| 52 | `MerchCartDrawer.tsx:1173` | Tailwind Canonical | `max-w-[210px]` -> `max-w-52.5` | Tier 1, 3 |
| 53 | `MerchCartDrawer.tsx:1197` | Snyk DOM XSS | Unsanitized input from React state into write | Tier 1, 2, 3 |
| 54 | `MerchCartDrawer.tsx:1202` | Snyk Open Redirect | Unsanitized input into `window.open` | Tier 1, 2, 3 |
| 55 | `MerchCartDrawer.tsx:1152` | Snyk DOM XSS | Unsanitized input flows into React state | Tier 1, 3 |
| 56 | `MerchCartDrawer.tsx:1197` | Snyk DOM XSS | Unsanitized input from React state into write (ref 2) | Tier 1, 2, 3 |
| 57 | `MerchCartDrawer.tsx:1202` | Snyk Open Redirect | Unsanitized input into `window.open` (ref 2) | Tier 1, 2, 3 |
| 58 | `package.json:27` | Snyk Outdated Dep | Improper Encoding / Escaping in `qs` | Tier 1, 4 |
| 59 | `package.json:27` | Snyk Outdated Dep | Improper Encoding / Escaping in `qs` (ref 2) | Tier 1, 4 |
| 60 | `MobileMenu.tsx:68` | Next.js Nav | Do not use `window.location.href` to navigate to internal pages | Tier 1, 3 |
| 61 | `MobileMenu.tsx:198` | Tailwind Canonical | `bg-gradient-to-r` -> `bg-linear-to-r` | Tier 1, 3 |
| 62 | `MobileMenu.tsx:67` | Snyk Cookie | Sensitive cookie misses `'Secure'` attribute | Tier 1, 3 |
| 63 | `MobileMenu.tsx:67` | Snyk Cookie | Sensitive cookie misses `'Secure'` attribute (ref 2) | Tier 1, 3 |
| 64 | `middleware.ts:38` | Snyk SSRF | Unsanitized input from request URL into fetch | Tier 1, 2 |
| 65 | `middleware.ts:38` | Snyk SSRF | Unsanitized input from request URL into fetch (ref 2) | Tier 1, 2 |
| 66 | `PreRegistrationLoginForm.tsx:160` | Snyk Open Redirect | Unsanitized remote input into `window.location` | Tier 1, 2 |
| 67 | `PreRegistrationLoginForm.tsx:160` | Snyk Open Redirect | Unsanitized remote input into `window.location` (ref 2) | Tier 1, 2 |
| 68 | `GeneralRegistrationForm.tsx:274` | Tailwind Canonical | `bg-gradient-to-r` -> `bg-linear-to-r` | Tier 1, 3 |
| 69 | `GeneralRegistrationForm.tsx:99` | Snyk Open Redirect | Unsanitized remote input into `window.location` | Tier 1, 2 |
| 70 | `GeneralRegistrationForm.tsx:99` | Snyk Open Redirect | Unsanitized remote input into `window.location` (ref 2) | Tier 1, 2 |
| 71 | `DashboardNav.tsx:23` | Snyk Cookie | Sensitive cookie misses `'Secure'` attribute | Tier 1, 3 |
| 72 | `DashboardNav.tsx:23` | Snyk Cookie | Sensitive cookie misses `'Secure'` attribute (ref 2) | Tier 1, 3 |
| 73 | `Navbar.tsx:58` | Snyk Cookie | Sensitive cookie misses `'Secure'` attribute | Tier 1, 3 |
| 74 | `Navbar.tsx:58` | Snyk Cookie | Sensitive cookie misses `'Secure'` attribute (ref 2) | Tier 1, 3 |
