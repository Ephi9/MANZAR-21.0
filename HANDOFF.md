# MANZAR 21.0 — Comprehensive Engineering & Design Handoff

> **Repository:** `MANZAR-21.0`  
> **Production URL:** `https://manzar21.me`  
> **Institution:** Technological Association, Institute of Chemical Technology (ICT), Mumbai  
> **Status:** Production-Ready / Active Iteration  
> **Last Updated:** October 2026

---

## 1. Project Purpose & Goals

**MANZAR 21.0** is the official digital web platform and immersive event operating system for the annual cultural festival of the **Institute of Chemical Technology (ICT), Mumbai**. 

### Primary Objectives
1. **Brand Showcase & Experience:** Deliver an atmospheric, cinematic, and responsive digital experience reflecting the festival's theme (*"Where moments become memories"* and the *Kaleidoscopic Pulse*).
2. **Event Discovery & Universes:** Provide comprehensive schedules, rules, guidelines, venue maps, and historical archives across cultural verticals (Music, Dance, Drama, Fine Arts, Literary, Fashion, Pronites, and AWAAZ CSR).
3. **Registration & Pass Issuance:** Frictionless collegiate delegate pre-registration and event pass issuance with cryptographically signed QR codes (HMAC SHA-256).
4. **AWAAZ Social Responsibility Portal:** Dedicated hub for social outreach drives (Mangrove wetland eco-restoration, Coastal Beach Cleanup, Joy of Giving, Blood & Stem Cell donation).
5. **3D Interactive Photography Gallery:** Immersive infinite cylindrical 3D canvas gallery allowing visitors to explore festival moments.
6. **Administrative Control Center:** Comprehensive multi-role back-office dashboard (`/admin`) for festival coordinators, event heads, and secretaries to oversee registrations, payments, scanner-based QR check-ins, user roles, CMS content, and audit logs.

---

## 2. Complete Website Architecture

The platform is engineered using **Next.js 15 (App Router)** and **React 19**, running on modern Server Components (RSC) and selective Client Components for WebGL and interactive animations.

```
manzar/
├── prisma/
│   ├── schema.prisma              # Database schema (PostgreSQL via Neon)
│   └── seed.ts                    # Official database seed data & events
├── public/
│   ├── images/                    # Static image assets
│   │   ├── gallery/               # 33 optimized WebP/JPEG gallery photos
│   │   ├── camp-night.jpg         # Camp night tent hero image
│   │   ├── joy-of-giving.jpg      # Joy of Giving official initiative flyer
│   │   ├── ict-mumbai-concert.jpg # Star concert arena photograph
│   │   └── awaaz-logo.png         # AWAAZ CSR initiative emblem
│   ├── sponsors/                  # Official sponsor logos (SVG/PNG)
│   ├── manzar-logo.png            # Official MANZAR golden emblem
│   └── manzar-wordmark.jpg        # Typography wordmark
├── src/
│   ├── app/
│   │   ├── (public)/              # Public festival pages & routes
│   │   │   ├── page.tsx           # Homepage (Hero, Showcase, Spotlight, Lineup, Stats, Sponsors, CTA)
│   │   │   ├── about/page.tsx     # Legacy, history, and secretariat contacts
│   │   │   ├── events/page.tsx    # Complete Event Universe with tabs & search
│   │   │   ├── events/[slug]/     # Dynamic event detail page (rules, coordinators, passes)
│   │   │   ├── schedule/page.tsx  # Chronological festival roadmap & venue timeline
│   │   │   ├── gallery/page.tsx   # Infinite 3D cylindrical photography canvas
│   │   │   ├── awaaz/page.tsx     # AWAAZ CSR Initiatives hub
│   │   │   ├── register/          # Event & festival registration flows
│   │   │   └── verify/[code]/     # Public QR pass validation landing page
│   │   ├── (auth)/                # Authentication views
│   │   │   ├── login/page.tsx     # Delegate / Admin login
│   │   │   └── register/page.tsx  # Account creation
│   │   ├── (dashboard)/           # Delegate user dashboard
│   │   │   ├── dashboard/page.tsx # Attendee overview
│   │   │   ├── profile/page.tsx   # User profile management
│   │   │   └── tickets/           # Issued digital QR tickets
│   │   ├── (admin)/               # Administrative back-office
│   │   │   ├── layout.tsx         # Responsive collapsible admin sidebar & topbar
│   │   │   └── admin/
│   │   │       ├── page.tsx       # KPI overview & analytics
│   │   │       ├── events/        # Event CRUD management
│   │   │       ├── registrations/ # Registration table with CSV export
│   │   │       ├── payments/      # Razorpay transaction ledger
│   │   │       ├── check-in/      # Camera QR code scanner
│   │   │       ├── users/         # Role management (STUDENT, COORDINATOR, ADMIN)
│   │   │       ├── content/       # CMS banner & announcements
│   │   │       ├── theme/         # Live accent color engine
│   │   │       └── audit-log/     # Security and activity tracking
│   │   ├── api/                   # Server endpoints
│   │   │   ├── auth/session/      # Session verification
│   │   │   ├── search/            # Global instant event search
│   │   │   ├── sync-events/       # Neon DB synchronization & sanitizer endpoint
│   │   │   └── webhooks/razorpay/ # Payment verification webhook
│   │   ├── layout.tsx             # Root layout with font definitions & global canvas
│   │   ├── globals.css            # Tailwind CSS v4, custom utility classes, animations
│   │   └── not-found.tsx          # Custom 404 page
│   ├── components/
│   │   ├── animations/            # Motion primitives (MaskedTextReveal, MagneticWrapper)
│   │   ├── events/                # EventPreviewCard with glassmorphism & tilt
│   │   ├── layout/                # Navbar, Footer, SmoothScrollProvider, GrainOverlay
│   │   ├── navigation/            # MobileMenu, MobileBottomNav
│   │   ├── sections/              # Homepage modular sections (HeroSection, EventsPreview, etc.)
│   │   ├── three/                 # Three.js canvas & performance adapters
│   │   └── ui/                    # Reusable primitives (Card, Button, Dialog, BeamsBackground)
│   ├── features/                  # Domain-driven feature slices
│   │   ├── admin/                 # Admin services and server actions
│   │   ├── auth/                  # Sessions, DAL, authentication logic
│   │   ├── events/                # Event repository, sanitization layer, service
│   │   ├── gallery/               # 3D canvas photography data & components
│   │   ├── payments/              # Razorpay checkout & payment actions
│   │   ├── registration/          # Registration service & guest registration
│   │   ├── schedule/              # Chronology roadmap component
│   │   ├── theme/                 # Dynamic theme engine
│   │   └── tickets/               # QR ticket pass rendering & verification
│   ├── hooks/                     # Custom React hooks (useWebGLSupport, useMediaQuery)
│   ├── lib/                       # Utility libraries (db.ts, session.ts, qr.ts, utils.ts)
│   └── types/                     # TypeScript definitions
```

---

## 3. Every Page & Component

### 3.1 Public Routes (`(public)`)

#### 1. Home Page (`src/app/(public)/page.tsx`)
- **`HeroSection.tsx`**: Cinematic full-viewport hero. Features the animated ray/beams background (`BeamsBackground`), metallic gradient MANZAR 21.0 typography, quick CTA links, desktop vertical category sidebar, and scroll indicator.
- **`EventsPreview.tsx`**:
  - **Spotlight Initiative**: Prominently spotlights the **Joy of Giving** drive with official flyer, donation categories (clothes, books, stationery, blankets), and TBA scheduling.
  - **MANZAR 21.0 Active Lineup**: Curated 3-card grid:
    1. *Mangrove Ecosystem Cleanup Drive (AWAAZ Initiative)*
    2. *Camp (Immersive creative retreat with `/images/camp-night.jpg`)*
    3. *Coastal Beach Cleanup Drive (AWAAZ Initiative)*
  - **Previous Years' Legacy Archive**: Past iconic concerts (Arijit Singh, Armaan Malik, Kailash Kher, Band Wars) with dates marked as `Concluded Edition Archive`.
- **`StatsSection.tsx`**: Live animated counters displaying 45,000+ Footfall, 80+ Events, 120+ Partner Colleges, and ₹5L+ Prize Pools.
- **`AboutPreview.tsx`**: Overview of ICT Mumbai's legacy and festival evolution.
- **`AwaazPreview.tsx`**: CSR initiative highlight emphasizing environmental stewardship and social drives.
- **`SponsorsSection.tsx`**: Auto-scrolling logo marquee showcasing past and current partners (Krafton, Hell Energy, Dublin Square, Phoenix Marketcity, Sohrai, Kreative Keeda).
- **`GeneralRegistrationForm.tsx`**: Interactive pre-registration card for students and visitors.
- **`CTASection.tsx`**: Final call-to-action encouraging campus delegates to participate.

#### 2. Complete Event Universe (`src/app/(public)/events/page.tsx`)
- Powered by `EventsPageClient.tsx`.
- Unified filter tabs: **All**, **MANZAR 21.0 (Active)**, and **Archive (Past Editions)**.
- Real-time client-side search input filtering by title, category, and description.
- Uses `EventPreviewCard.tsx` with 3D tilt, glassmorphism borders, and category badges.

#### 3. Event Detail Page (`src/app/(public)/events/[slug]/page.tsx`)
- Powered by `EventDetailPage.tsx`.
- Dynamic hero banner with backdrop blur and category tags.
- Detailed brochure narrative, schedule status (`Dates To Be Announced (TBA)` for 21.0; `Concluded Past Edition` for archive).
- Rules & guidelines accordion, eligibility standards, and venue information.
- Dedicated Secretariat Contact Card featuring **Shreeya Giripunje** and **Arnav Gupta** with direct `tel:` calling and `wa.me` WhatsApp links.
- Dynamic registration action button (Free walk-in for CSR vs. pre-registration for pronites).

#### 4. Festival Schedule & Chronology (`src/app/(public)/schedule/page.tsx`)
- Powered by `RevealingChronologyMap.tsx`.
- Interactive SVG roadmap linking stages across campus: Orientation, Joy of Giving, Mangrove Cleanup, Camp, Beach Cleanup, and Main Event.
- Responsive toggle between desktop 2D canvas map and mobile timeline cards.

#### 5. 3D Photography Gallery (`src/app/(public)/gallery/page.tsx`)
- Powered by `3d-gallery-photography.tsx` via `GalleryClient.tsx`.
- Clean full-screen 3D cylindrical mesh powered by Three.js and `@react-three/fiber`.
- Infinite drag-to-rotate and touch-drag navigation.
- Centered viewport placement on mobile screens (`position: [0, 0, 0]`, FOV 42 on mobile; FOV 34 on desktop).
- No clutter: all text pills, center headers, and search inputs were intentionally removed per user request for an unobstructed visual gallery experience.

#### 6. AWAAZ CSR Portal (`src/app/(public)/awaaz/page.tsx`)
- Dedicated CSR microsite detailing community and ecological drives:
  - Joy of Giving Drive (Godrej Canteen collection desk)
  - Mangrove Ecosystem Restoration (Sewri & Mahim wetlands)
  - Coastal Beach Cleanup (Dadar & Girgaon coastline)
  - Blood & Stem Cell Donation Drive (Future initiative, dates TBA)
- Impact statistics: 2+ tons waste collected, 1,200+ volunteer hours, 500+ lives touched.

#### 7. QR Pass Verification (`src/app/(public)/verify/[code]/page.tsx`)
- Instant verification screen for gate security.
- Validates HMAC signature, displays attendee photo/details, event name, and check-in status (VALID / ALREADY USED / INVALID).

---

## 4. UI/UX Design System

### 4.1 Typography
- **Heading Font:** `Space Grotesk` (`--font-space-grotesk`, applied via `font-heading`). Bold, geometric, modern.
- **Body Font:** `Inter` (`--font-inter`, applied via `font-body`). Clean, highly legible at small sizes.
- **Monospace Font:** `JetBrains Mono` (`--font-mono`). Used for technical tags, dates, timestamps, badge codes, and numbers.
- **Display Stencil:** Custom CSS `.font-stencil` class with letter-spacing for large hero typography.

### 4.2 Color Palette
| Token | Hex Value | Usage |
|---|---|---|
| **Background Dark** | `#000000` | Deep pitch black background for extreme contrast |
| **Surface Dark** | `#09090b` / `#030209` | Cards, modals, sidebars, and dropdown surfaces |
| **Border Glass** | `rgba(255, 255, 255, 0.1)` | Subtle perimeter lines on cards and navbars |
| **Amber (Signature)** | `#fbbf24` / `#f59e0b` | MANZAR 21.0 primary branding, glowing highlights, primary badges |
| **Indigo / Violet** | `#6366f1` / `#8b5cf6` | Ambient gradient glows, hero accents, music/drama categories |
| **Emerald (CSR)** | `#10b981` / `#059669` | AWAAZ initiatives, environmental drives, confirmed status |
| **Rose / Magenta** | `#ec4899` / `#f43f5e` | Pronites, star concerts, high-energy festival nights |
| **Cyan** | `#06b6d4` | Beach cleanups, literary events, open-mic competitions |

### 4.3 Glassmorphism & Visual Effects
- **Card Material:** `backdrop-blur-xl bg-slate-900/80 border border-white/10 shadow-2xl`
- **Beams Shader Background:** Multi-beam animated canvas (`BeamsBackground`) with subtle luminosity in dark mode.
- **3D Tilt Effect:** Smooth gyroscope/mouse-driven tilt on `EventPreviewCard` (`transform-style: preserve-3d`).
- **Smooth Scroll:** Powered by `Lenis` via `SmoothScrollProvider.tsx`.
- **Grain Overlay:** Micro-texture overlay (`GrainOverlay.tsx`) for organic filmic texture across the viewport.

---

## 5. Responsive Behavior

| Device | Breakpoint | Adaptations |
|---|---|---|
| **Mobile** | `< 640px` | Single-column stacked cards; mobile hamburger menu; elevated bottom navigation bar (`MobileBottomNav`); 3D gallery camera distance adjusted with mobile touch drag support. |
| **Tablet** | `640px – 1024px` | 2-column event grids; responsive roadmap diagram; collapsible admin drawer. |
| **Desktop** | `> 1024px` | Full multi-column grids (3-4 columns); mouse parallax radial gradients; interactive desktop roadmap with animated SVG curves; full admin sidebar with navigation icons. |

---

## 6. All Implemented Functionality

### 6.1 Event Management & Resilient Sanitization
- **Authoritative Event Layer (`src/features/events/repository.ts`):**
  - Defines `OFFICIAL_MANZAR_EVENTS` containing all official brochure copy, secretary contacts, images, and tenure classifications.
  - Implements `sanitizeEvents(rawEvents)` which guarantees:
    1. Active Lineup ordering: Spotlight (Joy of Giving) → Mangrove Cleanup → Camp (`/images/camp-night.jpg`) → Beach Cleanup.
    2. Blood Donation Camp is strictly non-active (`isCurrentTenure: false`).
    3. Legacy database records with outdated titles (`CAMP: Creative Arts & Masterclass Pavilion`) or paintbrush images are automatically normalized to the official `Camp` event.
    4. Past event cards display `Concluded Edition Archive` rather than outdated historical dates.
  - Implements `getPublishedEvents()` and `getEventBySlug()` with fail-safe fallback logic.

### 6.2 Database Synchronization (`src/app/api/sync-events/route.ts`)
- An API endpoint callable in production to synchronize the Neon PostgreSQL database:
  - Updates `blood-donation-camp` to `isCurrentTenure = false`.
  - Clears stale `camp` rows.
  - Upserts all official 21.0 categories and event records directly into PostgreSQL.

### 6.3 Photographic Archives & Interactive Gallery (`/gallery`)
- **Interactive Draggable Cards:** Powered by `motion/react` physics (`src/components/ui/draggable-card.tsx`), featuring authentic MANZAR moments that can be dragged, tossed, and flung across the screen with real-time inertia, spring damping, dynamic 3D tilt, and specular glare.
- **3D Infinite Cylinder Canvas:** Powered by `@react-three/fiber` (`src/components/ui/3d-gallery-photography.tsx`), accessible via a floating mode toggle.
- Optimized image bundle in `public/images/gallery/` compressed from 104MB down to 6.55MB (94% file size reduction).

### 6.4 Authentication & Access Control
- JWT cookie-based session management (`jose`) with role-based routing (`STUDENT`, `COORDINATOR`, `ADMIN`).
- Password hashing using `bcryptjs`.
- Security headers and middleware guarding `/admin/*` and `/dashboard/*`.

### 6.5 QR Passes & Verification
- Cryptographic ticket generation: `HMAC-SHA256(userId + eventId + ticketCode, QR_HMAC_SECRET)`.
- In-browser camera scanning via `@yudiel/react-qr-scanner` in `/admin/check-in`.
- Real-time gate validation and status toggling (`PENDING` → `CONFIRMED` / `CHECKED_IN`).

### 6.6 Payments (Razorpay Integration)
- Backend order creation service (`src/features/payments/service.ts`).
- Secure client-side Razorpay modal trigger.
- Verified HMAC webhook handler (`/api/webhooks/razorpay`) confirming transaction IDs and updating registration status.

---

## 7. Important Design Decisions & Rationale

1. **Repository-Level Sanitization vs. Raw DB Queries:**
   - *Problem:* Remote Neon PostgreSQL database contained stale rows from early prototyping migrations that could not be modified locally due to network port 5432 restrictions.
   - *Solution:* Implemented `sanitizeEvents()` in `repository.ts` so the application is completely resilient. Regardless of whether the remote DB returns stale data, empty data, or correct data, the frontend always renders the correct lineup and images.
2. **Infinite 3D Gallery Simplification:**
   - *Decision:* Removed category filter chips, search inputs, and center titles from `/gallery`.
   - *Rationale:* User requested an unobstructed, infinite-scroll photo viewing experience that focuses entirely on the visual memories without UI clutter.
3. **Date Abstraction on Past and Future Editions:**
   - *Decision:* Replaced hardcoded past event dates (e.g. 2025 dates) with `Concluded Edition Archive`, and set upcoming initiatives to `Dates To Be Announced (TBA)`.
   - *Rationale:* Eliminates confusion about whether past editions are upcoming and accounts for festival dates that are subject to institute scheduling approvals.
4. **Spotlight + 3-Card Active Lineup Structure:**
   - *Decision:* Joy of Giving is elevated as the marquee spotlight initiative, followed by a 3-card grid for Mangrove Cleanup, Camp, and Beach Cleanup.
   - *Rationale:* Aligns with the Technological Association's CSR focus and highlights the current active student initiatives.

---

## 8. Features Requested But NOT Yet Implemented

1. **Automated WhatsApp Notification Bot:** Automated dispatch of QR ticket passes directly to delegates' registered WhatsApp numbers post-registration.
2. **Live Pronite Stage Countdown:** Real-time ticking countdown to Star Night artist announcements.
3. **Campus Navigation Map (Interactive Mapbox/Leaflet):** Interactive GPS-based 2D map of the ICT Mumbai campus highlighting specific parking lots, entry gates, and auditoriums.
4. **Merchandise Pre-order Store:** E-commerce module for festival hoodies, t-shirts, and delegate merchandise kits.

---

## 9. Known Bugs & Issues

1. **Local Neon DB Port 5432 Timeout:**
   - Outbound connections on port 5432 to `ep-patient-rain-b37ji9e6-pooler.c-4.ap-southeast-1.aws.neon.tech` time out on certain restricted networks/ISPs on local machines.
   - *Resolution:* All database sync operations can be executed on production via `https://manzar21.me/api/sync-events`, which runs directly inside Vercel's AWS infrastructure where port 5432 is open.
2. **Three.js WebGL Context Loss on Mobile Tab Switching:**
   - On low-memory mobile browsers (older iOS devices), switching away from the `/gallery` tab and returning can rarely cause a WebGL context lost warning. The canvas currently reloads gracefully, but adding an explicit context recovery handler would further improve stability.

---

## 10. Dependencies & How to Run the Project

### Environment Prerequisites
- **Node.js:** `v20.x` or `v22.x`
- **npm:** `v10.x` or later

### Installation & Execution
```bash
# Clone the repository
git clone https://github.com/Ephi9/MANZAR-21.0.git
cd MANZAR-21.0

# Install dependencies
npm install

# Run database generation (Prisma Client)
npm run db:generate

# Start development server
npm run dev

# Run TypeScript build verification
npx tsc --noEmit

# Build production bundle
npm run build
```

---

## 11. Important Assets & File Locations

- **Camp Image:** `public/images/camp-night.jpg` (Tent forest night aesthetic)
- **Joy of Giving Flyer:** `public/images/joy-of-giving.jpg` (Official flyer graphic)
- **Concert Arena Image:** `public/images/ict-mumbai-concert.jpg` (Auditorium & stage crowd)
- **AWAAZ Emblem:** `public/images/awaaz-logo.png`
- **MANZAR Emblem:** `public/manzar-logo.png`
- **Gallery Photos (33 items):** `public/images/gallery/` (`gallery-1.webp` through `gallery-33.webp`)
- **Sponsor Marks:** `public/sponsors/` (`hell-energy-clean.png`, `krafton-clean.png`, `phoenix-marketcity-clean.png`, etc.)

---

## 12. Environment Variables & Integrations

The project requires the following environment keys in `.env` or Vercel Environment Variables:

```env
# Database Connections (Neon PostgreSQL)
DATABASE_URL="postgresql://<user>:<password>@<pooler-host>/neondb?sslmode=require&channel_binding=require"
DIRECT_URL="postgresql://<user>:<password>@<direct-host>/neondb?sslmode=require&channel_binding=require"

# Authentication Session Secret (Minimum 32 random characters)
SESSION_SECRET="your-32-character-session-secret"

# Razorpay Integration
RAZORPAY_KEY_ID="rzp_test_..."
RAZORPAY_KEY_SECRET="your_razorpay_secret"
RAZORPAY_WEBHOOK_SECRET="your_webhook_secret"
NEXT_PUBLIC_RAZORPAY_KEY_ID="rzp_test_..."

# Application URL
NEXT_PUBLIC_APP_URL="https://manzar21.me"

# Cryptographic QR HMAC Secret
QR_HMAC_SECRET="your-hmac-qr-signing-secret"
```

---

## 13. Constraints & Instructions for Future Agents

1. **Preserve the `sanitizeEvents` Logic:** Never remove or bypass `sanitizeEvents` in `src/features/events/repository.ts`. It protects the application against database desynchronization.
2. **Active Lineup Integrity:** The active lineup must consistently feature Mangrove Cleanup, Camp (with `/images/camp-night.jpg`), and Beach Cleanup. Blood Donation Camp must remain `isCurrentTenure: false`.
3. **Event Schedule Dates & Previous Events Section:** Joy of Giving is officially scheduled for `28 Sept – 2 Oct 2026` (`10:30 AM – 5:30 PM • Godrej Canteen`). The homepage (`src/components/sections/EventsPreview.tsx`) presents an active lineup alongside a dedicated Previous Events Archive section displaying 3 curated archive cards: Bollywood Night (`asees-kaur-live`), Camp (`/images/camp-night.jpg`), and Belladonna (`belladonna-pageant`). Archive cards omit concluded captions per user design requirements.
4. **Secretariat Contact Information:** Any changes to contact sections must preserve the official MANZAR Secretaries:
   - **Shreeya Giripunje:** `+91 96992 70554`
   - **Arnav Gupta:** `+91 60060 14704`
   - **Email:** `manzarsecretary.ta@ictmumbai.edu.in`
5. **Gallery Cleanliness:** Do not add badges, search inputs, or headers over the `/gallery` 3D canvas without explicit user consent.
6. **Footer Layout & Data Preservation:** The footer (`src/components/layout/Footer.tsx`) uses a decluttered, minimal luxury aesthetic (monochrome tones, subdued monospace typography, ambient gold top highlight, unobtrusive ghost social buttons) while strictly preserving all navigation links, secretariat phone numbers/emails, venue addresses, and copyright credits.

---

## 14. Prioritized List of Next Steps

1. **Trigger Production Database Sync:** Call `GET https://manzar21.me/api/sync-events` on production to ensure the Neon PostgreSQL rows are physically updated with the latest seed data.
2. **Add Mobile Gallery Touch Sensitivity Tuning:** Fine-tune touch drag damping on iOS Safari for even smoother rotation in the 3D gallery.
3. **Implement Merchandise Interest Registration:** Add a small interest capture modal for students wanting official MANZAR 21.0 hoodies and badges.
4. **Integrate Real-Time Schedule Calendar Export:** Provide an "Add to Google Calendar / iCal" button on active initiatives (Joy of Giving, Cleanups).
