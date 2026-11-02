# MANZAR 21.0 — Engineering & Agentic Standards

## 1. Code Discipline & Architecture (YAGNI & Zero Bloat)
- **Zero-Dependency Bias**: Never install new external libraries unless strictly required by core features and approved. Prefer standard Web APIs, React 19 hooks, and existing utilities (`clsx`, `tailwind-merge`, `date-fns`).
- **Minimal Code Footprint**: The best code is code you never wrote. Avoid speculative generalization, dead code, or placeholder abstractions.
- **Dead Code Cleanup**: Remove unused imports, variables, and legacy commented code immediately.

## 2. Verification & Safety Pipeline
Before proposing changes or committing:
1. **Type Safety**: Execute `npx tsc --noEmit` and ensure 0 TypeScript errors.
2. **Lint Cleanliness**: Execute `npm run lint` and address any newly introduced warnings or errors.
3. **Regression Tests**: Execute `npm run test:e2e` or automated smoke tests on critical paths.
4. **Build Verification**: Run `npm run build` whenever route structures or configs are modified.

## 3. Security & Secret Hygiene
- **Never Commit Secrets**: Never expose API keys, database URLs, JWT tokens, or `.env` files in git or logs.
- **No Hardcoded Credentials**: Strictly prohibit fallback backdoor passwords (e.g., hardcoded admin bypasses) in authentication actions.
- **Strict Input Validation**: All Server Actions and API route payloads must pass strict Zod schema validation before database queries.

## 4. Performance, SEO & Accessibility
- **Images**: Use Next.js `<Image />` component with descriptive `alt` tags instead of raw `<img>` to protect Core Web Vitals (LCP/CLS).
- **Semantic HTML**: Use proper `<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`, and `<button>` elements with keyboard focus and ARIA attributes.
- **Bundle Efficiency**: Keep bundle impact in check, especially on dynamic 3D (`three`, `@react-three`) routes like `/gallery`.

## 5. UI Cleanliness & Tag Policy (Strict)
- **No Unsolicited Descriptive Tags**: Do NOT add decorative eyebrow tags, pill badges, metadata badges, or descriptive labels (e.g., `OFFICIAL MERCHANDISE · MANZAR 21.0 | ICT MUMBAI`, `LIMITED DROP`, `SPECIAL EDITION`, etc.) above headers, titles, cards, or hero sections unless explicitly requested by the user.
- **Direct & Restrained Presentation**: Keep layouts, headers, and hero banners clean, focused, and minimal without unprompted decorative pill badges.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
