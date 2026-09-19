# MANZAR 21.0 — Immersive Cultural Festival Platform
> **Institute of Chemical Technology, Mumbai**  
> *"Where moments become memories"*

MANZAR 21.0 is a full-stack, production-ready event management and interactive festival platform built with **Next.js 15 (App Router)**, **TypeScript**, **PostgreSQL**, **Prisma ORM**, **React Three Fiber (Three.js)**, **GSAP + Lenis**, **Framer Motion**, and **Razorpay**.

---

## 🌟 Key Highlights & Features

### 1. Cinematic 3D & Awwwards-Quality Visuals
- **Persistent Global Canvas**: Single WebGL `<Canvas>` in root layout with `<View.Port>` to prevent context loss during page navigation.
- **Mouse-Reactive 3D Hero**: Interactive floating festival sculptures rendered with metallic shaders and mouse parallax physics.
- **Adaptive Performance Modes**: Dynamic GPU tier detection scaling between **Cinematic** (120 FPS / full shadows), **Balanced**, and **Performance** (pure CSS fallbacks).
- **Smooth Scroll & Animation Pipeline**: Synchronized **Lenis** smooth scroll driven directly through **GSAP's Central RAF Ticker** (`lagSmoothing(0)`).
- **Zero-State Custom Cursor & Dynamic Film Grain**: Hardware-accelerated cursor with text context badges (`data-cursor="EXPLORE"`).

### 2. Comprehensive Event Management & Filtering
- **Event Universe (`/events`)**: Category tabs, search filtering, and 3D hover-tilt cards with specular glare highlights.
- **Rich Event Showcases (`/events/[slug]`)**: Dynamic banner art, team bounds, coordinator contact info, and countdowns.

### 3. Bulletproof Registration & Ticketing Flow
- **Individual & Team Registrations**: Lead participant invites, unique team codes (`MNZ-XXXX`), and 15-minute reservation TTLs.
- **Razorpay Integration**: Server-validated order calculation, HMAC-SHA256 signature verification, and raw webhook body (`req.text()`) idempotent verification.
- **Digital Holographic Tickets & QR Tokens**: High-security cryptographically generated nonces rendered with Level-H error-corrected QR codes.

### 4. Admin Command Center & Live Check-In
- **Live QR Scanner (`/admin/check-in`)**: Mobile-ready camera scanner using native BarcodeDetector with WebAssembly fallback and real-time attendance counter.
- **Visual Event Builder (`/admin/events/new`)**: Live side-by-side event card preview with instant color palette adjustments.
- **Live Visual Theme Engine (`/admin/theme`)**: 5 built-in theme presets (**MANZAR Dark**, **Neon**, **Minimal**, **Art**, **Light**) with 30+ adjustable controls injected as runtime CSS variables.
- **Audit Logging & CSV Exports**: Comprehensive activity logs for all financial and check-in mutations.

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 20+ installed
- PostgreSQL 15+ (local or Docker)

### 2. Setup Environment
```bash
# 1. Start PostgreSQL (optional via Docker)
docker-compose up -d

# 2. Push Schema & Seed Initial Flagship Events
npm run db:push
npm run db:seed

# 3. Start Development Server with Turbopack
npm run dev
```

Visit `http://localhost:3000` to experience MANZAR 21.0!

---

## 👥 Seed Accounts

| Role | Email | Password | Access Area |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@manzar.ictmumbai.edu.in` | `Manzar@2026` | Full Control (`/admin`) |
| **Coordinator** | `coord@manzar.ictmumbai.edu.in` | `Manzar@2026` | Scanner & Events |
| **Student** | `aarav@ictmumbai.edu.in` | `Manzar@2026` | Student Pass (`/dashboard`) |
