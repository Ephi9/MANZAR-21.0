# MANZAR architecture

## Decisions

Keep the existing Next.js App Router, React, TypeScript, Tailwind, Zod, PostgreSQL and Prisma stack. Prisma stays: changing ORM would add migration risk without helping this redesign. This is a modular monolith, not microservices. Existing URLs, database tables, IDs, catalog assets, proofs and stored records are retained.

```text
src/app/                  Server-rendered pages and HTTP/auth boundaries
src/components/           Shared UI and existing interactive components
src/features/
  auth/                   Delegate and administrator authentication
  events/                 Event queries and existing presentation fallbacks
  registration/           Eligibility, pricing, team and checkout workflows
  payments/               Manual UPI proof submission and admin review
  merch/                  Order validation, server pricing, status and backup pool
  tickets/                Ticket display, inspection and atomic gate check-in
  verification/           Participant identity-verification rules
  admin/                  Back-office orchestration and views
src/infrastructure/
  database/               Server-only Prisma connection and retention policy
  storage/                File validation and existing storage providers
src/lib/                  Existing shared utilities and compatibility exports
```

Routes authenticate and validate requests, then call domain services. Services own transactional workflows; infrastructure owns database/storage access. Existing `lib/db`, `lib/storage` and `lib/merch-backup-pool` imports remain compatible. Client pricing is isolated from server/database modules; database-backed modules are server-only. Guest event registration is server-rendered. Dashboard/ticket GET requests no longer create registrations.

## Data retention and local-only work

- No database schema change, migration, reset, seed, deployment or GitHub push is part of this redesign.
- The application Prisma client rejects `delete`/`deleteMany` for users, events, registrations, merchandise, payments, checkouts, tickets, teams, team memberships and audit history. Cancellation changes status and retains the original rows. Registration cancellation retains a pre-cancellation audit snapshot; merchandise changes retain status audit history and the existing redundant backup pool.
- The former permanent-delete endpoints now cancel. Event synchronization is POST-only and archives obsolete events rather than deleting their registrations/tickets.
- Remote database writes are disabled by default, including localhost builds using hosted credentials. Local PostgreSQL writes are allowed only for `localhost`, `127.0.0.1` or `::1` URLs. Never enable `MANZAR_ALLOW_REMOTE_WRITES=true` for this local-only work. Enabling hosted writes later is a separate deliberate configuration decision.
- Application safeguards do not protect against a separate SQL client, schema-reset CLI, database administrator, or manually constructed Prisma client. Do not run database-changing CLI commands against a hosted database.
- Development does not use hosted Blob uploads, Google Sheets synchronization or Upstash writes. The existing inline proof storage remains compatible; no existing proof is converted or removed.
- Local backup folders are excluded from Git and TypeScript compilation. No secrets belong in source control.

Before-edit source/receipt snapshot: `../backups/architecture-before-20261201-155048/`. This is **not** a production database backup.

The improved `scripts/backup-critical-data.ts` can create a consistent logical PostgreSQL snapshot using a repeatable-read, explicitly read-only transaction. It includes every public table (including legacy columns, metadata, backup-pool rows and embedded proofs), the Prisma schema/migrations, local uploads, row counts and a SHA-256 readback check. Outputs go outside the repository to `../backups/critical-data-*`. A failed export never reports success. Remote URL-referenced attachments are not downloaded. It is not a `pg_dump`; restoration must be tested separately. A live-data export has not been verified in this environment.

## Manual UPI registration payments

```text
Authenticated checkout -> server prices/eligibility -> order + pending registrations + pending payment
UPI transfer externally -> proof upload + UTR -> admin matches receiving bank record
Approval -> paid order + confirmed registrations + one QR ticket per participant/event
Rejection -> failed payment with reason; previous proof/history retained; participant can resubmit
```

- New paid registration checkouts do not create Razorpay orders or load its browser checkout script. Legacy verification code/records remain for compatibility; new gateway order creation is disabled.
- Payment and registration creation share one serializable transaction. Existing active registrations cannot be reassigned to new checkouts. Pending manual-payment registrations have no automatic 30-minute expiry.
- Review is administrator-only and serializable. Approval checks payment amount and registration state, atomically checks event capacity, issues every participant's ticket, and records the decision. Duplicate approval does not issue more tickets. An approved UTR is stored in the existing unique payment-reference column to block its reuse across registration payments.
- Upload is not confirmation. Tickets are not issued merely because proof was submitted. Free eligible checkouts continue their existing direct-confirmation workflow.
- Payment proofs are size/type/signature checked. Admin proof viewing is authenticated and responses are not cached. New filenames are unique; prior proof metadata is retained in audit history.
- The cart retrieves a participant's pending payments after refresh. `/admin/payments` contains the proof-review controls. Generic registration status changes cannot confirm an unpaid checkout.

### Registration payment instructions

On a **separate local database**, configure the existing `SiteContent` key `manual_upi_payment` with the event organizer's confirmed `upiId` and a local `qrPath`, e.g. an image under `public/`. The API validates their formats. No receiving account is guessed or copied from merchandise. If not configured, the cart explicitly tells participants to contact the team before paying.

No environment file or hosted content setting was edited to configure a recipient.

## Merchandise

Existing merchandise UI, guest lookup, receipts, orders and custom artwork payloads remain. The order route delegates validation/upload and persistence to the merchandise domain. The server checks catalog/custom-tee prices, quantities and existing bundle discounts instead of trusting submitted totals. Existing orders are never repriced. Status changes and cancellation retain the order and proof. The existing backup-only recovery path is preserved.

## Storage and optional services

Dedicated private S3-compatible storage is the intended production target, but no bucket, credentials, dependency, paid service or media migration was introduced. The existing inline and Vercel Blob adapters remain. Private bucket provisioning, signed downloads, a separate development database and an actual restore drill are follow-up infrastructure work, not completed claims. Google OAuth, sessions and existing QR formats remain compatible.

## Local checks

```powershell
npm run test:unit
npx tsc --noEmit
npm run lint
npm run build
npx playwright test tests/architecture-smoke.spec.ts
```

Unit/domain tests need no live database. The smoke tests exercise authentication boundaries and cart rendering without submitting real registrations. Database integration scripts are for an isolated local PostgreSQL database only; they never purge registration/merchandise history. Do not run the legacy broad suites against production.
