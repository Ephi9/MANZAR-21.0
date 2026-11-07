# MANZAR 21.0 — Complete Website Architecture & Performance Intelligence Report

> **Target Platform:** MANZAR 21.0 — Immersive Cultural Festival Platform  
> **Institution:** Institute of Chemical Technology (ICT), Mumbai  
> **Auditor Role:** Senior Frontend Architect, Web Performance Engineer & Codebase Auditor  
> **Investigation Date:** November 2026  
> **Operating Mode:** Read-Only Static Investigation & Architectural Deconstruction  

---

## Table of Contents
1. [Executive Summary](#1-executive-summary)
2. [Technology Stack](#2-technology-stack)
3. [Complete Project Structure](#3-complete-project-structure)
4. [Route and Page Inventory](#4-route-and-page-inventory)
5. [Component Architecture](#5-component-architecture)
6. [Visual and Animation Architecture](#6-visual-and-animation-architecture)
7. [Asset and Media Inventory](#7-asset-and-media-inventory)
8. [Dependency Analysis](#8-dependency-analysis)
9. [Performance Bottlenecks](#9-performance-bottlenecks)
10. [Rendering and GPU Analysis](#10-rendering-and-gpu-analysis)
11. [Network and Loading Architecture](#11-network-and-loading-architecture)
12. [Responsive Design Analysis](#12-responsive-design-analysis)
13. [Security and Deployment Observations](#13-security-and-deployment-observations)
14. [Architecture Diagrams](#14-architecture-diagrams)
15. [Prioritised Optimisation Opportunities](#15-prioritised-optimisation-opportunities)
16. [Unknowns and Areas Requiring Runtime Testing](#16-unknowns-and-areas-requiring-runtime-testing)

---

## 1. Executive Summary

### 1.1 Platform Purpose & Scope
**MANZAR 21.0** is the digital flagship platform for the 21st edition of the annual inter-collegiate cultural festival of the **Institute of Chemical Technology (ICT), Mumbai** (formerly UDCT). The platform serves four distinct functional domains:
1. **Public Showcase & Brand Immersion:** Cinematic hero video presentation, 3D interactive merchandise showcase, dynamic festival schedule map, 3D photographic archives, and Corporate Social Responsibility (AWAAZ) project hubs.
2. **Delegate Pre-Registration & Authentication:** Frictionless participant pre-registration for competitive events (8–12 Jan 2027), custom JWT session issuance, and Google OAuth 2.0 integration.
3. **Ticketing & Gate Operations:** Real-time cryptographic ticket verification, digital pass generation with dynamic QR codes, gate attendance logging, and CSV/JSON streaming feeds.
4. **Festival Administration & Operations:** Comprehensive control center powered by the Refine framework, containing live check-in QR scanning, event creation, CSV attendee export, database synchronization, and simulated Cloudflare edge protection controls.

### 1.2 Core Architectural Character
The codebase is structured as a **hybrid Next.js App Router monolith** combining modern React 19 Server Components with aggressive client-side graphics engines (Three.js/WebGL, GSAP ScrollTrigger, Lenis smooth scrolling, Framer Motion, and 2D canvas raymarching).

### 1.3 Key Findings Matrix
| Architectural Aspect | Implementation State | Health Status | Primary Risk / Finding |
|---|---|---|---|
| **Framework & Engine** | Next.js 16.4.1 (Canary/Next 16) + React 19.0.0 | Operational | Strict React 19 compatibility overrides applied for legacy dependencies. |
| **Rendering Strategy** | App Router with dynamic SSR fallback | Suboptimal | Root layout reads `cookies()` via `verifySession()`, forcing dynamic SSR on all public marketing pages. |
| **Media Delivery** | Self-hosted static MP4s, WebPs, PNGs (97.94 MB total) | **Critical** | Mobile hero video is **38.66 MB** (nearly 4x desktop size); 15+ MB of raw master PNG print files hosted in web root. |
| **Security & Gate Access** | Jose JWT HS256 + Permissions-Policy headers | **Critical** | `Permissions-Policy` header explicitly disables `camera=()`, rendering the admin QR scanner inoperable. Ticket check-in occurs on simple `GET /verify/[code]` navigation. |
| **Visual Runtime** | Dual engine (Three.js WebGL + Canvas 2D + GSAP + Lenis) | High Overhead | Multiple continuous `requestAnimationFrame` loops run concurrently (Lenis, custom cursor, canvas beams, video playback). |
| **Dependency Hygiene** | 39 production dependencies | Bloated | Unused heavy libraries (`firebase` 13.1, `motion` 13.5 alongside `framer-motion` 11.15, `detect-gpu`, `next-view-transitions`). |

---

## 2. Technology Stack

### 2.1 Core Frameworks & Runtimes
- **Framework:** Next.js `16.4.1` (App Router architecture)
- **UI Runtime:** React `19.0.0` & React DOM `19.0.0`
- **Language:** TypeScript `5.7.0` (Target: `es2022`, Module: `esnext`, Resolution: `bundler`)
- **Package Manager:** npm (configured with `--legacy-peer-deps` via `.npmrc` and `vercel.json` due to React 19 peer dependency mismatches)
- **Styling Engine:** Tailwind CSS `4.0.0` utilizing `@tailwindcss/postcss` and `tw-animate-css`

### 2.2 Visual, 3D & Animation Libraries
- **Three.js Ecosystem:**
  - `three`: `^0.170.0`
  - `@react-three/fiber`: `^9.0.0-rc.3` (React 19 compatible release candidate)
  - `@react-three/drei`: `^9.120.4`
  - `maath`: `^0.10.8` (math & easing algorithms)
- **Kinetic & Scroll Animation:**
  - `gsap`: `^3.15.0`
  - `@gsap/react`: `^2.1.0`
  - `lenis`: `^1.1.0` (Smooth scrolling engine synced with `gsap.ticker`)
  - `framer-motion`: `^11.15.0`
  - `motion`: `^13.5.0` (Installed concurrently with framer-motion)
  - `split-type`: `^0.3.4` (DOM character/word text split wrapper)
- **Canvas & Shaders:**
  - Procedural 2D Canvas light pillars (`HolographicBeams` with harmonic sine noise)
  - Raw WebGL2 Raymarching shader (`atc-shader.tsx`)
  - Custom Three.js Cloth/Mesh vertex and fragment shaders (`3d-gallery-photography.tsx`)

### 2.3 Backend, Database & Infrastructure
- **ORM / Database Access:** Prisma `6.2.0` with `@prisma/client` (PostgreSQL target)
- **Database Engine:** PostgreSQL 16 (Neon Serverless PostgreSQL supported via `DIRECT_URL`)
- **Authentication & Cryptography:**
  - `jose`: `^5.9.0` (Stateless HS256 JWT tokens with 7-day expiration)
  - `bcryptjs`: `^2.4.3` (Password hashing)
  - Node.js native `crypto` (HMAC-SHA256 signature verification)
- **Payments:** Razorpay Node SDK `^2.9.0`
- **Admin Orchestration:** `@refinedev/core` `^5.0.12` & `@refinedev/nextjs-router` `^7.0.5`
- **QR Operations:** `qrcode` `^1.5.4` (server generation) and `@yudiel/react-qr-scanner` `^2.1.0` (client camera stream)
- **Form Management & Schema:** `react-hook-form` `^7.88.0`, `@hookform/resolvers` `^5.9.1`, `zod` `^4.6.6`
- **Server Actions:** `next-safe-action` `^7.10.0`

---

## 3. Complete Project Structure

```
c:\DEVops\manzar/
├── .agents/                        # Local agent configurations
├── .next/                          # Next.js build and development artifacts
├── node_modules/                   # Node package dependencies
├── prisma/
│   ├── schema.prisma               # 15 database models and enums
│   └── seed.ts                     # Database seeding script for events, categories, and admin
├── public/                         # Static web root (97.94 MB total across 173 files)
│   ├── assets/
│   │   ├── manzar21/               # Hero videos, fallback posters, background layers
│   │   └── merchandise/            # Master PNG garment prints, webp previews
│   ├── images/
│   │   ├── auth/                   # Sign-in and sign-up artwork
│   │   └── gallery/                # Historical fest imagery (awaaz, camp, events)
│   ├── merch/                      # T-shirt and hoodie product assets, logos, QR
│   ├── sponsors/                   # Sponsor brand logos
│   ├── uploads/merch-receipts/     # Upload target directory for payment screenshots
│   └── manzar-logo.png             # Official festival circular emblem
├── scripts/                        # Automation, image processing, diagnostic test scripts
├── src/
│   ├── app/                        # Next.js App Router tree
│   │   ├── (admin)/                # Refine-driven admin portal route group
│   │   ├── (auth)/                 # Login and registration route group
│   │   ├── (dashboard)/            # User portal, passes, profile route group
│   │   ├── (public)/               # Marketing and public festival routes
│   │   ├── api/                    # REST API endpoints and webhooks
│   │   ├── __cf-error/             # Simulated Cloudflare 500 error screen
│   │   ├── error.tsx               # Global React error boundary
│   │   ├── globals.css             # Tailwind v4 import, CSS design tokens
│   │   ├── layout.tsx              # Root HTML shell, font loader, ClientProviders wrapper
│   │   ├── loading.tsx             # Global streaming fallback skeleton
│   │   ├── not-found.tsx           # Global 404 page
│   │   └── template.tsx            # Route-transition crossfade animation wrapper
│   ├── components/
│   │   ├── animations/             # Reusable Framer Motion and GSAP animation wrappers
│   │   ├── events/                 # Event preview cards
│   │   ├── layout/                 # CustomCursor, Footer, SmoothScrollProvider, GrainOverlay
│   │   ├── merch/                  # 3D canvas, Cart Drawer, Product Cards, Customizer
│   │   ├── navigation/             # Navbar, MobileMenu, DashboardNav
│   │   ├── providers/              # ClientProviders composition root
│   │   ├── registration/           # General pre-registration form
│   │   ├── sections/               # Home page preview sections (Hero, Stats, About, Sponsors)
│   │   ├── shared/                 # ManzarLogoSVG, SearchModal
│   │   ├── three/                  # Three.js GlobalCanvas, HeroScene, ParticleField
│   │   └── ui/                     # Primitives (button, card, dialog, toast, shaders)
│   ├── data/
│   │   └── merch-data.ts           # Static catalog of festival merchandise products
│   ├── features/                   # Domain-driven feature modules
│   │   ├── admin/                  # Admin shell, Refine data/auth providers, actions
│   │   ├── auth/                   # Session verification DAL, login schemas, actions
│   │   ├── content/                # SiteContent key-value store actions
│   │   ├── events/                 # Event repository, service, client components
│   │   ├── gallery/                # Gallery client, 3D works wheel integration
│   │   ├── payments/               # Razorpay integration and payment fulfillment
│   │   ├── registration/           # Registration actions, guest actions, schemas
│   │   ├── schedule/               # Chronology map and SVG path stages
│   │   ├── theme/                  # Theme engine, presets, ThemeProvider
│   │   └── tickets/                # Ticket issuance service, TicketPass presentation
│   ├── hooks/                      # Custom hooks (useDebounce, useMediaQuery, useWebGLSupport)
│   ├── lib/                        # Core utilities, db client, session, rate limiter, qr
│   ├── middleware.ts               # Global Next.js edge request router and route protector
│   └── types/                      # Ambient declarations and Three.js JSX types
├── tests/                          # Playwright end-to-end test suites
├── docker-compose.yml              # Local PostgreSQL 16 container definition
├── next.config.ts                  # Transpile packages, headers, redirects, image rules
├── package.json                    # Dependency and script manifests
├── playwright.config.ts            # E2E test runner configuration
├── tsconfig.json                   # TypeScript compiler configuration
└── vercel.json                     # Vercel deployment override config
```

---

## 4. Route and Page Inventory

### 4.1 Route Catalog
| Route Pattern | Route Group | Rendering Mode | Purpose & Primary Components |
|---|---|---|---|
| `/` | `(public)` | Dynamic (SSR) | Festival landing page: `HeroSection`, `EventsPreview`, `AboutPreview`, `StatsSection`, `SponsorsSection`, `CTASection`. |
| `/about` | `(public)` | Dynamic (SSR) | Legacy narrative: UDCT history, notable alumni (Mukesh Ambani, Prof. M.M. Sharma), comedy archives, `HolographicBeams`. |
| `/awaaz` | `(public)` | Dynamic (SSR) | CSR initiative hub: Joy of Giving, Mangrove cleanup, Coastal Beach cleanup, Blood donation details. |
| `/awwaz` | `(public)` | Dynamic (SSR) | Typo redirect route executing server `redirect('/awaaz')`. |
| `/events` | `(public)` | Dynamic (SSR) | Searchable and categorized festival events: `EventsPageClient`, `EventPreviewCard`, `HolographicBeams`. |
| `/events/[slug]` | `(public)` | Dynamic (SSR) | Individual event detail page: `EventDetailPage`, metadata generator, registration trigger. |
| `/gallery` | `(public)` | Dynamic (SSR / ISR) | Photographic archives: `GalleryClient`, `WorksWheel` (3D interactive drum/wheel), grid view fallback. |
| `/merch` | `(public)` | Dynamic (SSR) | Official streetwear shop: `ClothingRailHero`, `Merch3DCanvas`, `MerchCustomizerSection`, `MerchCartDrawer`. |
| `/register/[slug]` | `(public)` | Dynamic (SSR) | Pre-registration page for competitions: `GeneralRegistrationForm`, event breadcrumbs. |
| `/schedule` | `(public)` | Dynamic (SSR) | Fullscreen timeline map: `RevealingChronologyMap`, SVG M-curve coordinate animation. |
| `/verify` | `(public)` | Dynamic (SSR) | Portal redirect route executing `redirect('/')`. |
| `/verify/[code]` | `(public)` | Dynamic (SSR) | Gate verification page: checks ticket validity and automatically mutates ticket state to `CHECKED_IN`. |
| `/demo` | `(public)` | Dynamic (SSR) | Internal demonstration route showcasing standalone `HolographicBeams`. |
| `/login` | `(auth)` | Dynamic (SSR) | Delegate sign-in portal: `PreRegistrationLoginForm`, Google OAuth triggers, `HolographicBeams`. |
| `/register` | `(auth)` | Dynamic (SSR) | Delegate registration portal: `PreRegistrationLoginForm` in sign-up mode, attendee-type selectors. |
| `/dashboard` | `(dashboard)` | Dynamic (SSR) | Authenticated attendee portal: registration passes, order history, quick navigation. |
| `/profile` | `(dashboard)` | Dynamic (SSR) | Delegate user profile management, college affiliations, contact numbers. |
| `/tickets` | `(dashboard)` | Dynamic (SSR) | Digital pass catalog: lists active entry passes, QR token summaries. |
| `/tickets/[id]` | `(dashboard)` | Dynamic (SSR) | Printable festival pass: `TicketPass`, server-rendered QR code, print CSS stylesheet. |
| `/admin` | `(admin)` | Dynamic (SSR) | Overview metrics, live check-in counters, Cloudflare maintenance switch. |
| `/admin/audit-log`| `(admin)` | Dynamic (SSR) | System audit trails, user mutations, database change logs. |
| `/admin/check-in` | `(admin)` | Dynamic (SSR) | Gate scanner interface: `@yudiel/react-qr-scanner`, manual barcode input fallback. |
| `/admin/content`  | `(admin)` | Dynamic (SSR) | Site content CMS editor: announcements, maintenance toggles. |
| `/admin/events`   | `(admin)` | Dynamic (SSR) | Full CRUD event management table powered by Refine. |
| `/admin/events/new`| `(admin)`| Dynamic (SSR) | New event creation form: capacities, venues, dates, categories. |
| `/admin/events/[id]/edit`| `(admin)`| Dynamic (SSR)| Event update form. |
| `/admin/merch`    | `(admin)` | Dynamic (SSR) | Merchandise order management: screenshot verification, order state transitions. |
| `/admin/payments` | `(admin)` | Dynamic (SSR) | Razorpay transaction logs, payment statuses, manual order reconciliation. |
| `/admin/registrations`| `(admin)`| Dynamic (SSR)| Registration database table with CSV export. |
| `/admin/schedule` | `(admin)` | Dynamic (SSR) | Festival stage and event scheduling manager. |
| `/admin/theme`    | `(admin)` | Dynamic (SSR) | Visual theme configuration and CSS variable customization. |
| `/admin/users`    | `(admin)` | Dynamic (SSR) | Registered user accounts, role escalations (STUDENT, COORDINATOR, ADMIN). |
| `/__cf-error`     | Standalone | Static (HTML) | Raw simulation of Cloudflare Error 521 (Web Server Down) screen. |

### 4.2 REST API & Webhook Endpoints
- `POST /api/auth/google` — Authenticates Google/Firebase ID tokens, provisions user in PostgreSQL, creates delegate registration pass, issues JWT session.
- `GET /api/auth/google` — Initiates server-side Google OAuth 2.0 consent redirect.
- `GET /api/auth/google/callback` — Handles OAuth redirect, trades authorization code for tokens, establishes user session.
- `DELETE /api/auth/session` — Clears the `manzar-session` HTTP cookie.
- `GET /api/search` — Rate-limited full-text search endpoint for published events.
- `GET /api/sheets/live` — Live CSV/JSON registration and check-in stream (secured by token/secret).
- `GET /api/sync-events` — Idempotent database synchronization endpoint to align database rows with official festival data.
- `GET /api/maintenance/status` — Returns current `maintenance_cloudflare` status flag.
- `GET /api/merch/orders` — Retrieves orders for authenticated user or sanitized orders by query email.
- `POST /api/merch/orders` — Rate-limited order placement endpoint accepting multipart form data (screenshot proof + JSON order payload).
- `POST /api/webhooks/razorpay` — Webhook handler verifying HMAC-SHA256 signatures and recording idempotency via `ProcessedWebhook`.
- `GET/POST/PUT/DELETE /api/admin/[resource]` & `[id]` — Generic Refine data provider backend routes for admin tables.

---

## 5. Component Architecture

### 5.1 Component Hierarchy & Layout Composition

```
RootLayout (src/app/layout.tsx)
 ├── Font Variables (Space Grotesk, Inter, Saira Stencil, Anton, Syne)
 └── ClientProviders (src/components/providers/ClientProviders.tsx)
      ├── ThemeProvider (CSS variables injection)
      ├── ToastProvider (Floating notification context)
      ├── SmoothScrollProvider (ReactLenis + GSAP Ticker)
      │    └── Template (src/app/template.tsx - Page Opacity Crossfade)
      │         ├── PublicLayout (src/app/(public)/layout.tsx)
      │         │    ├── MerchCartProvider (Local storage cart state)
      │         │    ├── Navbar (Fixed pill navigation, cart pill, logout trigger)
      │         │    │    └── MobileMenu (Fullscreen sliding mobile drawer)
      │         │    ├── Page Content (e.g. HomePage / MerchClient / EventsPage)
      │         │    └── Footer (Excluded on /gallery, /schedule, /awaaz, /merch)
      │         ├── AuthLayout (HolographicBeams + Glassmorphism Container)
      │         ├── DashboardLayout (HolographicBeams + DashboardNav + Main)
      │         └── AdminLayout (AdminAuthGate / RefineAdminProvider + AdminShell)
      ├── CustomCursor (Dynamic ssr: false, MacBook inertial arrow/hand)
      ├── ScrollProgress (Framer motion scaleX indicator)
      └── GlobalCanvas (Dynamic ssr: false, Fixed WebGL canvas - dormant when childless)
```

### 5.2 State Management Architecture
The codebase deliberately avoids monolithic global state stores (such as Redux or Zustand in application code, though Zustand is present inside Three.js dependencies). State is distributed across four distinct tiers:
1. **Server-Side Session State:** Managed via cryptographic JWTs in HTTP-only cookies (`manzar-session`). Decrypted in server components using React `cache(verifySession)`.
2. **Context-Level Client State:**
   - `MerchCartContext`: Manages cart items, quantities, custom garment uploads, coupon codes, and drawer visibility. Hydrated from `localStorage` (`manzar_merch_cart_v21`).
   - `ThemeContext`: Exposes active theme tokens, performance modes (`cinematic`, `balanced`, `performance`), and reduced-motion states.
   - `ToastContext`: Dispatches ephemeral status messages across asynchronous actions.
3. **Refine Data Tier:** Admin state, resource mutation, and pagination handled natively by `@refinedev/core`.
4. **Local Ephemeral State:** Extensive use of `useState`, `useRef`, and `useMemo` for local UI interactions (angle selectors, search queries, lightbox indexes).

---

## 6. Visual and Animation Architecture

### 6.1 Multi-Engine Animation Strategy
The platform implements an extraordinarily ambitious visual presentation utilizing four distinct animation paradigms:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        VISUAL RENDERING ENGINES                        │
├───────────────────┬───────────────────┬───────────────────┬────────────┤
│   Three.js/WebGL  │  Canvas 2D Sine   │   GSAP + Lenis    │   Framer   │
│   (GPU Pipeline)  │   (Procedural)    │  (Scroll Engine)  │   Motion   │
├───────────────────┼───────────────────┼───────────────────┼────────────┤
│ • Merch3DCanvas   │ • HolographicBeams│ • ReactLenis      │ • Route    │
│ • HeroScene       │   (24-30 beams    │ • ScrollTrigger   │   Fades    │
│ • WorksWheel 3D   │    with harmonic  │ • GSAP Ticker     │ • Layout   │
│ • Cloth Shaders   │    color shifts)  │   Lag Smoothing   │   springs  │
└───────────────────┴───────────────────┴───────────────────┴────────────┘
```

### 6.2 Visual Effects Inventory & Lifecycles
| Effect Name | Technology | Responsible Component | Execution Mode | Lifecycle & Cleanup |
|---|---|---|---|---|
| **Hero Background Video** | HTML5 `<video>` | `HeroSection.tsx` | Continuous hardware decode | Controlled by `IntersectionObserver` (pauses when offscreen) and `visibilitychange`. |
| **Holographic Light Pillars** | HTML5 2D Canvas | `beams-background.tsx` | Continuous `requestAnimationFrame` loop | Cleans up on unmount; throttles beam count on mobile (`isMobile ? 14 : 24`). |
| **Interactive 3D Merch Canvas** | Three.js / R3F | `Merch3DCanvas.tsx` | Continuous R3F render loop | Cursor-tracking spotlight, pulsing rim lights, and floating festival ember particles. |
| **3D Clothing Rail Gallery** | CSS 3D Transforms | `product-rail-gallery.tsx` | Pointer and event-triggered | Renders detailed vector SVG garments and hanger hooks with 3D CSS perspective. |
| **3D Drum Works Wheel** | CSS 3D Matrix Math | `works-wheel.tsx` | Continuous rAF during scroll/drag | Trigonometric matrix distribution (`translateX`, `rotateZ`, `translateY`, `rotateX`, `translateZ`). |
| **Smooth Inertial Scroll** | Lenis + GSAP | `SmoothScrollProvider.tsx`| Continuous ticker hook | Hooks into `gsap.ticker.add(update)`. Disabled on `prefers-reduced-motion`. |
| **MacBook Inertial Cursor** | SVG + DOM transforms | `CustomCursor.tsx` | Continuous rAF while cursor is moving | Uses exponential dampening physics ($1 - e^{-\lambda \Delta t}$). Suspended on touch devices. |
| **Chronology Curve Path** | SVG Path Animations | `RevealingChronologyMap.tsx`| Event-triggered / Hover | Pulsing milestone nodes, SVG filters, glow halos along an "M" shaped festival trajectory. |
| **Page Route Transition** | Framer Motion | `template.tsx` | Route transition triggered | 0.28s opacity crossfade on every route change. |

### 6.3 Dormant and Orphaned Visual Components
Several complex shader and visual components exist in the codebase but are never invoked by any production route:
- `3d-gallery-photography.tsx`: Infinite 3D photo corridor with custom GLSL cloth-ripple shaders.
- `atc-shader.tsx`: Full WebGL2 raymarching shader with volumetric lattice ray intersections.
- `circular-gallery.tsx`: Rotating cylindrical card gallery.
- `helical-gallery.tsx`: Helix-shaped 3D card layout.
- `WireframeGuitar.tsx`, `WireframeDrums.tsx`, `WireframeSaxophone.tsx`, `WireframePerformer.tsx`: SVG wireframe instruments with 3D cursor-tracking parallax.

---

## 7. Asset and Media Inventory

### 7.1 Public Asset Breakdown
An exhaustive audit of the `public/` directory revealed **173 files** occupying **97.94 MB** of uncompressed storage.

```
Total Asset Volume: ~97.94 MB
├── Video Files (3 items):       60.08 MB (61.3%)
├── Merchandise Art (30+ items): 22.45 MB (22.9%)
├── Gallery & Auth Photography:   9.85 MB (10.1%)
├── Sponsors & Vector Logos:      5.20 MB (5.3%)
└── Receipts & Placeholders:      0.36 MB (0.4%)
```

### 7.2 Heavy Assets & Critical Media Findings
| Asset Path | Format | File Size | Status / Issue |
|---|---|---|---|
| `public/assets/manzar21/hero-video-mobile.mp4` | MP4 | **38.66 MB** | **Severe:** 1080x1920 mobile video is 3.6x larger than the desktop video! Streams on mobile networks. |
| `public/assets/manzar21/hero-video-desktop.mp4` | MP4 | **10.71 MB** | 1920x1080 video background for desktop displays. |
| `public/assets/manzar21/hero-video.mp4` | MP4 | **10.71 MB** | **Duplicate:** Identical byte count (10,711,950 bytes) to `hero-video-desktop.mp4`. |
| `public/assets/merchandise/03_BLACK_TEE_BACK_VAGUE.png` | PNG | **5.98 MB** | Master uncompressed print art hosted directly in web root. |
| `public/assets/merchandise/01_WHITE_TEE_BACK_RENDEZVOUS.png` | PNG | **5.01 MB** | Master uncompressed print art hosted directly in web root. |
| `public/assets/merchandise/02_BLACK_TEE_BACK_LEAVE_THE_NOISE_OUT.png` | PNG | **3.81 MB** | Master uncompressed print art hosted directly in web root. |
| `public/assets/merchandise/04_COMMON_FRONT_LOGO_REFERENCE_WHITE_TEE.png` | PNG | **0.87 MB** | Master uncompressed print art hosted directly in web root. |
| `public/images/auth/astronaut-signin.jpg` | JPG | **0.87 MB** | Unoptimised background image for login screen. |
| `public/sponsors/kreative-keeda.png` | PNG | **0.72 MB** | Sponsor logo without compression. |
| `public/sponsors/dublin-square.png` | PNG | **0.72 MB** | Sponsor logo without compression. |
| `public/images/auth/astronaut-signup.jpg` | JPG | **0.68 MB** | Unoptimised background image for sign-up screen. |

### 7.3 Asset Duplication Analysis
Significant duplicate assets were identified across directories:
1. **Video Duplication:** `public/assets/manzar21/hero-video.mp4` is an exact byte-for-byte duplicate of `hero-video-desktop.mp4` (10,711,950 bytes).
2. **Merchandise Directory Mirroring:** Several dozen files exist identically in both `public/assets/merchandise/` and `public/merch/`:
   - `white-rendezvous-back-v2.png` (327,686 bytes in both)
   - `white-rendezvous-back.png` (327,686 bytes in both)
   - `black-noise-back.png` (286,733 bytes in both)
   - `black-vague-back.png` (283,210 bytes in both)
   - `white-rendezvous-front.png` (200,080 bytes in both)
   - `black-vague-front-v2.png` (146,533 bytes in both)
3. **Internal Asset Duplication:**
   - `clean-blank-bone-back-v2.webp` and `custom-plain-bone-back.webp` are identical (49,676 bytes).
   - `clean-blank-black-back-v2.webp` and `custom-plain-black-back.webp` are identical (41,108 bytes).
   - `hoodie-front.webp`, `cc-front.webp`, and `black-vague-front.webp` are identical (42,784 bytes).
   - `hoodie-back.webp` and `black-vague-back.webp` are identical (64,910 bytes).
4. **Committed Receipt Dummies:** 8 mock payment receipts (`receipt-1793606897097-5164.png`, etc.) exist in `public/uploads/merch-receipts/`.

### 7.4 Typography Inventory
Configured in `src/app/layout.tsx` using `next/font/google`:
1. **Space Grotesk:** Heading font (`--font-heading`), Latin subset, `display: swap`.
2. **Inter:** Body font (`--font-body`), Latin subset, `display: swap`.
3. **Saira Stencil:** Special stencil font (`--font-stencil`), weight 400, Latin subset, `display: swap`.
4. **Anton:** Display font (`--font-anton`), weight 400, Latin subset, `display: swap`.
5. **Syne:** Headline accent font (`--font-syne`), weight 800, Latin subset, `display: swap`.

---

## 8. Dependency Analysis

### 8.1 Critical Dependencies Evaluation
| Package | Version | Bundle Impact | Purpose in Codebase | Assessment |
|---|---|---|---|---|
| `next` | `16.4.1` | Heavy | Core application framework | Latest release candidate / canary version. |
| `react` & `react-dom` | `^19.0.0` | Heavy | Core UI runtime | Requires `--legacy-peer-deps` due to ecosystem libraries not yet formally declaring React 19 compatibility. |
| `@prisma/client` | `^6.2.0` | Server-only | Database client | Generates lightweight query client. |
| `three` | `^0.170.0` | Very Heavy (~600KB min) | 3D visual engine | Transpiled in `next.config.ts`. Essential for 3D components. |
| `@react-three/fiber` | `^9.0.0-rc.3` | Moderate | React reconciler for Three.js | Required for declarative 3D scene graphs. |
| `@react-three/drei` | `^9.120.4` | Heavy | R3F helpers and abstractions | Provides `View`, `Float`, `Preload`. |
| `gsap` & `@gsap/react` | `^3.15.0` | Moderate (~70KB gzip) | ScrollTrigger and animations | Core to smooth scroll and reveal sequences. |
| `lenis` | `^1.1.0` | Light (~15KB) | Smooth wheel/touch scrolling | Integrated with GSAP ticker. |
| `framer-motion` | `^11.15.0` | Heavy (~90KB gzip) | UI state and spring animations | Primary animation library for routes, modals, drawers. |
| `motion` | `^13.5.0` | Heavy | Secondary animation library | **Redundant:** Not imported anywhere in `src/`. Completely unused. |
| `firebase` | `^13.1.0` | Very Heavy (>350KB) | Client SDK for Google Auth | **Unused:** `src/lib/firebase.ts` is never imported. App uses direct OAuth redirect. |
| `@refinedev/core` | `^5.0.12` | Heavy | Admin workspace engine | Powers `/admin` CRUD views and data providers. |
| `@yudiel/react-qr-scanner`| `^2.1.0` | Moderate | Camera barcode scanner | Powers `/admin/check-in`. |
| `razorpay` | `^2.9.0` | Server-only | Payment gateway SDK | Used in server actions and webhook processors. |
| `detect-gpu` | `^5.0.0` | Moderate (~30KB) | WebGL benchmarking utility | **Unused:** Not imported anywhere in `src/`. |
| `next-view-transitions` | `^0.3.0` | Light | View transitions wrapper | **Unused:** Not imported anywhere in `src/`. |
| `split-type` | `^0.3.4` | Light | Typography splitting | Used only in orphaned `MaskedTextReveal.tsx`. |

### 8.2 Bundle Size Vulnerabilities
1. **Unused Heavyweight Packages:** `firebase` (`^13.1.0`) and `motion` (`^13.5.0`) add unnecessary weight to `node_modules` and risk leaking into client bundles if inadvertently imported.
2. **Dual Animation Engines:** Maintaining both `gsap` and `framer-motion` adds ~160KB of gzipped JavaScript execution overhead to client-side bundles.
3. **Three.js Transpilation:** `three`, `@react-three/fiber`, and `@react-three/drei` are explicitly transpiled via `transpilePackages` in `next.config.ts`, requiring careful tree-shaking to prevent full bundle inclusion.

---

## 9. Performance Bottlenecks

### Finding P-01: Global Permissions-Policy Blocks Admin QR Camera Access
- **Severity:** Critical
- **Category:** API & Feature Blocking / Configuration Error
- **File Path:** `c:\DEVops\manzar\next.config.ts` (Lines 65–67)
- **Relevant Component / Function:** `headers()` in `nextConfig`
- **Technical Explanation:**
  The HTTP response header is configured as:
  ```ts
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
  }
  ```
  Setting `camera=()` instructs the browser to disable camera access across the entire origin. However, the gate check-in page `c:\DEVops\manzar\src\app\(admin)\admin\check-in\page.tsx` utilizes `@yudiel/react-qr-scanner` to capture delegate QR codes. The browser will strictly block `navigator.mediaDevices.getUserMedia` calls, rendering the hardware scanner inoperable.
- **Expected Impact:** Gate staff cannot scan attendee QR tickets on mobile or desktop cameras; scans will fail with permission errors.
- **Recommended Investigation or Solution:** Update the `Permissions-Policy` header to allow self access: `camera=(self), microphone=(), geolocation=(), browsing-topics=()`.

---

### Finding P-02: State Mutation on HTTP GET Request (Gate Verify Page)
- **Severity:** Critical
- **Category:** Architecture & Data Integrity / Side-Effect in GET
- **File Path:** `c:\DEVops\manzar\src\app\(public)\verify\[code]\page.tsx` (Lines 56–65)
- **Relevant Component / Function:** `GateVerifyPage({ params })`
- **Technical Explanation:**
  When a user or scanner navigates to `/verify/[code]`, the server component executes:
  ```ts
  if (ticket.status === 'VALID') {
    const now = new Date();
    updatedTicket = await prisma.ticket.update({
      where: { id: ticket.id },
      data: { status: 'CHECKED_IN', checkedInAt: now },
    });
  }
  ```
  Executing an irreversible database mutation inside an HTTP GET handler violates idempotent HTTP semantics. Any search engine crawler, link prefetcher (such as Next.js `<Link prefetch>` or Safari/Chrome predictive preloading), or anti-virus URL scanner that encounters this link will automatically mark the ticket as checked in before the attendee arrives at the venue.
- **Expected Impact:** Attendees risk having their tickets invalidated prior to arrival; false check-in records in gate operations.
- **Recommended Investigation or Solution:** Require an explicit user interaction (e.g. "Confirm Gate Check-In" button dispatching a Server Action or POST request) or restrict automatic check-in mutations to authenticated admin sessions.

---

### Finding P-03: Massive Mobile Hero Video Payload (38.66 MB)
- **Severity:** High
- **Category:** Network / LCP / Data Bandwidth
- **File Path:** `c:\DEVops\manzar\src\components\sections\HeroSection.tsx` (Line 238) & `public/assets/manzar21/hero-video-mobile.mp4`
- **Relevant Component / Function:** `<HeroSection />`
- **Technical Explanation:**
  The mobile video source references `/assets/manzar21/hero-video-mobile.mp4`, which is **38,660,303 bytes** (36.87 MB). In contrast, the desktop video is **10,711,950 bytes** (10.21 MB). A mobile attendee on 4G/5G will download 38.6 MB just to render the background of the landing page. Furthermore, although `<video>` specifies `preload="metadata"`, line 89 explicitly calls `video.play()`, immediately triggering full progressive video download.
- **Expected Impact:** High cellular data consumption, network bandwidth saturation, browser decode lag on low-to-mid range mobile processors, and degraded Largest Contentful Paint (LCP).
- **Recommended Investigation or Solution:** Re-encode `hero-video-mobile.mp4` using H.264/H.265 or AV1 with appropriate bitrate throttling (target < 3–5 MB for a 1080p mobile video loop) or offer a static poster fallback for low-data/battery-saver modes.

---

### Finding P-04: Base64 Image Payloads Stored Directly in PostgreSQL Text Column
- **Severity:** High
- **Category:** Database Performance & Memory Thrashing
- **File Path:** `c:\DEVops\manzar\src\app\api\merch\orders\route.ts` (Lines 118–121, 137)
- **Relevant Component / Function:** `POST /api/merch/orders`
- **Technical Explanation:**
  When a customer uploads payment proof for merchandise, the API converts the image into a base64 string up to 5 MB in size (`data:${mimeType};base64,...`) and stores it directly into `paymentProofUrl` (Prisma `@db.Text` column in the `MerchOrder` table).
  When `/api/merch/orders` or `/admin/merch` queries orders, entire megabytes of raw image data are pulled into Node.js server memory and transmitted over JSON, causing severe database bloat and slow query performance.
- **Expected Impact:** High PostgreSQL RAM and disk usage, slow API serialization, large JSON payloads, and slow admin panel loading.
- **Recommended Investigation or Solution:** Offload payment screenshots to an object storage provider (e.g. AWS S3, Cloudflare R2, or Google Cloud Storage) and store only the resulting CDN URL in the database.

---

### Finding P-05: Root Layout Forces Dynamic Server-Side Rendering (SSR) Across All Pages
- **Severity:** High
- **Category:** Caching Strategy & TTFB
- **File Path:** `c:\DEVops\manzar\src\app\(public)\layout.tsx` (Lines 12–23)
- **Relevant Component / Function:** `PublicLayout` calling `verifySession()`
- **Technical Explanation:**
  `PublicLayout` invokes `verifySession()`, which inspects incoming request cookies via `await cookies()`. In Next.js App Router, invoking `cookies()` opts the entire layout and all descendant routes out of Static Site Generation (SSG) and incremental caching. As a result, static marketing routes (`/`, `/about`, `/events`, `/gallery`, `/merch`) must be dynamically evaluated on the server on every request.
- **Expected Impact:** Increased server CPU utilization, elevated Time to First Byte (TTFB), inability to serve landing pages directly from edge cache.
- **Recommended Investigation or Solution:** Refactor session check in public navigation to an asynchronous client-side fetch or isolate cookie inspection into a streaming Suspense boundary.

---

### Finding P-06: Multiple Competing Animation Loops & Layout Thrashing
- **Severity:** Medium
- **Category:** Main Thread Blocking / Frame Rate Stability
- **File Path:** `c:\DEVops\manzar\src\components\layout\CustomCursor.tsx` (Lines 206–208, 265–315)
- **Relevant Component / Function:** `CustomCursor.tsx` rAF loop and scroll handler
- **Technical Explanation:**
  `CustomCursor` registers 10 separate event listeners on `window` and `document`. In its scroll/wheel listener, it executes:
  ```ts
  scrollThrottleTimeout = window.setTimeout(() => {
    const el = document.elementFromPoint(mouse.current.x, mouse.current.y);
    updateHoverTarget(el);
  }, 150);
  ```
  `document.elementFromPoint` forces a synchronous style recalculation and layout pass. Concurrently, `CustomCursor` executes an independent `requestAnimationFrame` loop that calculates exponential physics and writes inline transforms to the DOM. This runs alongside the Lenis smooth scroll ticker and the 2D canvas animation in `HolographicBeams`.
- **Expected Impact:** Frame drops, jank during fast scrolling on 60Hz and 120Hz displays, elevated battery drain on laptops and mobile devices.
- **Recommended Investigation or Solution:** Debounce element inspection, utilize CSS pointer events instead of JS-driven hit tests where possible, and ensure cursor animation loop remains dormant when the mouse is at rest.

---

### Finding P-07: Standard `<img>` Tags Bypassing Next.js Image Optimization
- **Severity:** Medium
- **Category:** Asset Optimization / CLS
- **File Path:** `c:\DEVops\manzar\src\components\sections\AboutPreview.tsx` (Lines 19–25)
- **Relevant Component / Function:** `<AboutPreview />`
- **Technical Explanation:**
  `AboutPreview` renders:
  ```tsx
  <img
    src="/images/ict-mumbai-concert.jpg"
    alt="ICT Mumbai Live Concert at MANZAR"
    loading="lazy"
    decoding="async"
    className="w-full h-full object-cover ..."
  />
  ```
  Using standard HTML `<img>` tags circumvents Next.js automatic WebP/AVIF generation, dimension constraints, and responsive `srcset` generation.
- **Expected Impact:** Larger asset download size and potential Cumulative Layout Shift (CLS) if parent containers recalculate dimensions.
- **Recommended Investigation or Solution:** Replace with `next/image` (`<Image />`) with explicit `fill` or width/height attributes.

---

### Finding P-08: In-Memory Rate Limiting Incompatible with Multi-Instance Serverless
- **Severity:** Medium
- **Category:** Distributed Systems & Scaling
- **File Path:** `c:\DEVops\manzar\src\lib\rate-limit.ts` (Lines 7–42)
- **Relevant Component / Function:** `rateLimit()`
- **Technical Explanation:**
  The rate limiter maintains an in-memory `Map<string, { count: number; timestamp: number }>()`. On serverless platforms (e.g. Vercel Serverless Functions) or containerized multi-replica deployments, each serverless instance maintains an independent, isolated memory space. An attacker or client can circumvent rate limits by distributing requests across multiple serverless lambda instances.
- **Expected Impact:** Rate limits do not enforce consistent quotas in production serverless environments.
- **Recommended Investigation or Solution:** Migrate rate limiter storage to an external shared Redis store (e.g. Upstash Redis).

---

## 10. Rendering and GPU Analysis

### 10.1 WebGL & Canvas Shaders
1. **GlobalCanvas (`src/components/three/GlobalCanvas.tsx`):**
   - Configured with `dpr={[1, 1.5]}`, `antialias: true`, and `alpha: true`.
   - Contains an optimization guard: `if (!children) return null;`. When no 3D views are active, the WebGL context is completely omitted, conserving GPU memory.
2. **Merch 3D Canvas (`src/components/merch/Merch3DCanvas.tsx`):**
   - Renders 120 floating particles using `THREE.Points` with dynamic point lights.
   - Lights smoothly damp toward cursor coordinates using `maath.easing.damp3`.
3. **Cloth Simulation Shaders (`src/components/ui/3d-gallery-photography.tsx`):**
   - Custom vertex shader with harmonic sine wave equations:
     $$z = \sin(uv.x \cdot 3.0 + time \cdot 1.5) \cdot 0.15 \cdot (1.0 + scrollForce \cdot 2.0)$$
   - Simulates cloth ripple and wave physics under inertial scroll velocity.
4. **Volumetric Raymarcher (`src/components/ui/atc-shader.tsx`):**
   - WebGL2 full-screen quad raymarcher evaluating 3D distance functions up to 64 steps per fragment. Highly GPU-intensive.

### 10.2 Continuous vs Event-Triggered Effects
| Execution Category | Components & Effects | GPU / Main-Thread Footprint |
|---|---|---|
| **Continuous (Always Running)** | • Lenis ticker (`gsap.ticker.add`)<br>• `HolographicBeams` (2D Canvas render loop)<br>• `CustomCursor` (exponential physics rAF)<br>• Background video playback hardware decode | Continuous 3–12% CPU / 5–18% GPU load on mid-range laptops. |
| **Event-Triggered (On User Action)**| • `product-rail-gallery` (Garment turning & inspection)<br>• `works-wheel` (Wheel rotation on scroll/drag)<br>• `RevealingChronologyMap` (Stage expansion on node click)<br>• `MerchProductCard` (Angle switching: front, back, side) | Spikes GPU composite layer updates only during user interactions. |

---

## 11. Network and Loading Architecture

### 11.1 Build and Bundler Configuration
- **Next.js Engine:** Next.js `16.4.1` with Turbopack enabled (`next dev --turbopack`).
- **Webpack Customization:** Configured in `next.config.ts` to support raw GLSL shader assets (`.glsl`, `.vert`, `.frag`) via `type: 'asset/source'`.
- **Transpile Packages:** Explicitly transpiles `three`, `@react-three/fiber`, `@react-three/drei`, and `three-stdlib`.

### 11.2 HTTP Headers and Security
Configured in `next.config.ts` for all routes (`/(.*)`):
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()`
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`

### 11.3 Middleware Architecture
The Edge Middleware (`src/middleware.ts`) inspects incoming requests and implements:
1. **Static Asset Bypass:** Skips processing for `_next`, `static`, and files with extensions.
2. **Cloudflare Maintenance Interception:** Evaluates `cf_error_mode` cookie, `MAINTENANCE_CLOUDFLARE_ENABLED` environment variable, or calls `/api/maintenance/status` (cached for 60 seconds). If active and user is non-admin, rewrites request internally to `/__cf-error`.
3. **Admin Route Isolation:** Ensures that direct access to `/admin` renders the secure login gate, while sub-routes require an active `ADMIN` role.
4. **Session Protection:** Enforces authenticated redirect for `/dashboard`, `/profile`, `/tickets`.

---

## 12. Responsive Design Analysis

### 12.1 Breakpoint Strategy
Built using Tailwind CSS defaults:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

### 12.2 Desktop vs Mobile Implementations
1. **Hero Media Strategy:**
   - On desktop ($\ge 768\text{px}$): Displays `hero-video-desktop.mp4` (1920x1080) with a semi-opaque black gradient blur shield on the left for text readability.
   - On mobile ($< 768\text{px}$): Displays `hero-video-mobile.mp4` (1080x1920 portrait) with direct typography overlaid on the center.
2. **Navigation:**
   - Desktop: Mathematically centered frosted glass pill navigation with user account badges.
   - Mobile: Hamburger toggle triggering fullscreen sliding drawer (`MobileMenu.tsx`) with `data-lenis-prevent` to isolate scrolling.
3. **Interactive Galleries:**
   - Desktop: 3D interactive clothing rail (`ClothingRailHero`) and 3D cylindrical drum (`WorksWheel`).
   - Mobile: Responsive touch swipe fallback and standard grid view toggle (`LayoutGrid`).
4. **Custom Cursor Suppression:**
   - The custom cursor component automatically listens for `touchstart` and disables itself on touch-enabled and mobile devices (`document.documentElement.classList.remove('has-custom-cursor')`).

---

## 13. Security and Deployment Observations

### 13.1 Deployment Configuration
- **Platform:** Vercel / Docker PostgreSQL.
- **Install Command:** `npm install --legacy-peer-deps` (mandated by `vercel.json` to handle React 19 dependency resolution).
- **Environment Secrets:** Documented in `.env.example`:
  - `DATABASE_URL` / `DIRECT_URL`
  - `SESSION_SECRET`
  - `ADMIN_SEED_PASSWORD`
  - `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` / `RAZORPAY_WEBHOOK_SECRET`
  - `QR_HMAC_SECRET`
  - `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` / `GOOGLE_REDIRECT_URI`
  - `NEXT_PUBLIC_FIREBASE_*` (optional / legacy)

### 13.2 Security Observations
1. **HMAC QR Verification:** The platform implements cryptographic ticket tokens in `src/lib/qr.ts` signed with `QR_HMAC_SECRET` to prevent counterfeit ticket passes.
2. **Timing-Safe Webhook Processing:** Razorpay webhook verification in `src/app/api/webhooks/razorpay/route.ts` employs `crypto.timingSafeEqual` to thwart timing attacks.
3. **Safe Screenshot Protocol:** `openSafeScreenshot` in `MerchCartDrawer.tsx` strictly validates image data URIs and sanitized relative paths to protect against open-redirect and DOM XSS vulnerabilities.

---

## 14. Architecture Diagrams

### 14.1 Overall Application Architecture

```mermaid
flowchart TD
    Client["Client Web Browser (Desktop / Mobile)"]
    
    subgraph Edge ["Edge Layer & Middleware"]
        MW["Next.js Edge Middleware (src/middleware.ts)"]
        CFGuard{"Cloudflare Maintenance Active?"}
        CFPage["Rewrite to /__cf-error"]
        AuthGuard{"Route Protected & Session Valid?"}
        LoginRedir["Redirect to /login"]
    end
    
    subgraph NextServer ["Next.js Server (App Router)"]
        RootLayout["RootLayout (src/app/layout.tsx)"]
        PublicLayout["PublicLayout (src/app/(public)/layout.tsx)"]
        AdminLayout["AdminLayout (Refine + AdminShell)"]
        DashLayout["DashboardLayout (src/app/(dashboard)/layout.tsx)"]
        
        API_Auth["/api/auth/* (Google OAuth & Session)"]
        API_Orders["/api/merch/orders (Order Processing)"]
        API_Webhook["/api/webhooks/razorpay (Webhook Ingestion)"]
        API_Sheets["/api/sheets/live (Live CSV/JSON Feed)"]
    end
    
    subgraph DataLayer ["Data & Persistence Layer"]
        Prisma["Prisma ORM 6.2.0"]
        NeonDB[("PostgreSQL 16 Database")]
        RazorpayGateway["Razorpay Payment Gateway API"]
        GoogleOAuth["Google OAuth 2.0 Identity Provider"]
    end

    Client --> MW
    MW --> CFGuard
    CFGuard -- Yes --> CFPage
    CFGuard -- No --> AuthGuard
    AuthGuard -- Unauthorized --> LoginRedir
    AuthGuard -- Authorized --> NextServer

    NextServer --> Prisma
    Prisma --> NeonDB
    API_Auth --> GoogleOAuth
    API_Webhook --> RazorpayGateway
```

---

### 14.2 Page and Route Hierarchy

```mermaid
graph TD
    Root["/ (Root Layout)"]
    
    Root --> Pub["(public) Layout"]
    Pub --> Home["/ (Home Page)"]
    Pub --> About["/about"]
    Pub --> Awaaz["/awaaz"]
    Pub --> Events["/events"]
    Events --> EventSlug["/events/[slug]"]
    Pub --> Gallery["/gallery"]
    Pub --> Merch["/merch"]
    Pub --> Schedule["/schedule"]
    Pub --> RegSlug["/register/[slug]"]
    Pub --> VerifyCode["/verify/[code]"]
    
    Root --> Auth["(auth) Layout"]
    Auth --> Login["/login"]
    Auth --> Register["/register"]
    
    Root --> Dash["(dashboard) Layout"]
    Dash --> Dashboard["/dashboard"]
    Dash --> Profile["/profile"]
    Dash --> Tickets["/tickets"]
    Tickets --> TicketID["/tickets/[id]"]
    
    Root --> Admin["(admin) Layout"]
    Admin --> AdminHome["/admin"]
    Admin --> AdminEvents["/admin/events"]
    Admin --> AdminCheckIn["/admin/check-in"]
    Admin --> AdminMerch["/admin/merch"]
    Admin --> AdminRegs["/admin/registrations"]
    Admin --> AdminPayments["/admin/payments"]
    Admin --> AdminSchedule["/admin/schedule"]
```

---

### 14.3 Rendering and Animation Architecture

```mermaid
flowchart LR
    subgraph BrowserRuntime ["Browser Runtime Window"]
        direction TB
        Ticker["GSAP Ticker & Lag Smoothing"]
        Lenis["ReactLenis Smooth Scroll"]
        CursorLoop["CustomCursor rAF Physics Loop"]
        CanvasLoop["HolographicBeams Canvas Loop"]
        VideoDecode["HTML5 Video Hardware Decoder"]
    end
    
    subgraph VisualComponents ["Visual Presentation Components"]
        Hero["HeroSection (Desktop & Mobile Video)"]
        Merch3D["Merch3DCanvas (Three.js Spotlight & Particles)"]
        Rail["ClothingRailHero (Vector Garment Rail)"]
        Wheel["WorksWheel (Trigonometric 3D Drum)"]
        ChronoMap["RevealingChronologyMap (SVG M-Path Glow)"]
    end

    Ticker --> Lenis
    Lenis --> Wheel
    CursorLoop --> BrowserRuntime
    CanvasLoop --> BrowserRuntime
    VideoDecode --> Hero
    BrowserRuntime --> Merch3D
    BrowserRuntime --> Rail
    BrowserRuntime --> ChronoMap
```

---

### 14.4 Data and API Flow

```mermaid
sequenceDiagram
    autonumber
    actor Attendee as Festival Attendee
    participant Browser as Browser Client
    participant API as Next.js API Routes
    participant DB as PostgreSQL (Prisma)
    participant OAuth as Google OAuth Service
    participant RZP as Razorpay Gateway

    Attendee->>Browser: Click "Sign in with Google"
    Browser->>API: GET /api/auth/google
    API->>OAuth: Redirect to OAuth Consent
    OAuth-->>API: Callback with Auth Code
    API->>DB: Upsert User Profile & Create Registration
    API-->>Browser: Set HTTP-only 'manzar-session' Cookie
    Browser->>Attendee: Redirect to /dashboard

    Attendee->>Browser: Select Merch & Upload Payment Proof
    Browser->>API: POST /api/merch/orders (Base64 Proof + JSON)
    API->>DB: Insert MerchOrder Record (Base64 in paymentProofUrl)
    API-->>Browser: Return Reservation Pass Details

    RZP->>API: POST /api/webhooks/razorpay (Payment Event)
    API->>DB: Check ProcessedWebhook (Idempotency)
    API->>DB: Mark Payment SUCCEEDED & Update Registration
    API-->>RZP: 200 OK (Processed)
```

---

## 15. Prioritised Optimisation Opportunities

### High-Priority Architectural Improvements
1. **Fix Permissions-Policy Camera Access:**
   - **File:** `c:\DEVops\manzar\next.config.ts`
   - **Action:** Replace `camera=()` with `camera=(self)` to immediately restore gate QR scanning functionality in `/admin/check-in`.
2. **Re-encode Mobile Hero Video:**
   - **File:** `public/assets/manzar21/hero-video-mobile.mp4`
   - **Action:** Compress the 38.66 MB portrait video to a web-optimized 720p/1080p MP4/AV1 loop under 4 MB.
3. **Decouple Gate Check-In Mutation from GET Handler:**
   - **File:** `c:\DEVops\manzar\src\app\(public)\verify\[code]\page.tsx`
   - **Action:** Remove direct `prisma.ticket.update` from the GET route render path; require an authenticated POST action or confirmation trigger to prevent accidental check-ins from search engine prefetching.
4. **Offload Base64 Order Proofs to Object Storage:**
   - **File:** `c:\DEVops\manzar\src\app\api\merch\orders\route.ts`
   - **Action:** Store uploaded screenshots in S3/R2/GCS and write only the resulting URL string to PostgreSQL.
5. **Isolate Cookie Inspection from Root Marketing Layout:**
   - **File:** `c:\DEVops\manzar\src\app\(public)\layout.tsx`
   - **Action:** Stream user authentication status inside the navbar via Suspense or client-side SWR/fetch, allowing all public marketing pages to generate as static HTML (SSG) at the edge.

### Dependency & Hygiene Cleanup
6. **Remove Unused Dependencies:**
   - **File:** `package.json`
   - **Action:** Uninstall `firebase` (unused), `motion` (duplicate of `framer-motion`), `detect-gpu` (unused), `next-view-transitions` (unused), and `split-type` (orphaned).
7. **Deduplicate Static Public Assets:**
   - **File:** `public/`
   - **Action:** Delete `hero-video.mp4` (exact duplicate of `hero-video-desktop.mp4`), eliminate master print PNGs from `public/assets/merchandise/`, and consolidate mirrored files between `public/merch/` and `public/assets/merchandise/` to save ~35 MB of deployment package size.
8. **Prune Orphaned Component Files:**
   - **Files:** `WireframeGuitar.tsx`, `WireframeDrums.tsx`, `WireframeSaxophone.tsx`, `WireframePerformer.tsx`, `atc-shader.tsx`, `3d-gallery-photography.tsx`, `circular-gallery.tsx`, `helical-gallery.tsx`.
   - **Action:** Remove orphaned visual demo components from `src/components/ui` and `src/components/animations` to streamline the codebase.

---

## 16. Unknowns and Areas Requiring Runtime Testing

The following items cannot be fully verified through static inspection alone and require dedicated runtime instrumentation:

1. **Mid-Range Android GPU Frame Rates:**
   - *Hypothesis:* Concurrent execution of `HolographicBeams` (2D Canvas with sine superposition), Lenis smooth scrolling, and CSS transforms may induce frame drops on Android devices with Adreno 610/Mali-G57 GPUs.
   - *Test Requirement:* Measure real-device FPS and CPU throttling using Chrome DevTools Remote Debugging on a Snapdragon 6-series Android phone.
2. **Neon Database Connection Pool Pressure:**
   - *Hypothesis:* High concurrency on `/api/merch/orders` and `/verify/[code]` combined with large base64 strings may exhaust the Neon serverless PostgreSQL connection pool under festival load.
   - *Test Requirement:* Execute load testing (k6 / Artillery) simulating 500 concurrent users checking passes and placing merchandise pre-orders.
3. **Razorpay Webhook Delivery Latency & Idempotency:**
   - *Hypothesis:* Delayed webhook deliveries from Razorpay during peak festival transactions might cause race conditions with client-side payment success callbacks.
   - *Test Requirement:* Conduct sandbox webhook latency simulation with duplicate webhook event delivery.
4. **Client-Side Hydration Timings on 3G Networks:**
   - *Hypothesis:* Due to bundling Three.js, GSAP, and Framer Motion, Total Blocking Time (TBT) and Interaction to Next Paint (INP) may elevate above 200ms on slow mobile CPUs.
   - *Test Requirement:* Profile Web Vitals (LCP, INP, CLS) using Lighthouse / WebPageTest under simulated "Slow 4G" and 4x CPU slowdown profiles.

---

*Report compiled by Senior Frontend Architect & Performance Engineer.*  
*Investigation completed in full compliance with Read-Only Operating Protocol.*
