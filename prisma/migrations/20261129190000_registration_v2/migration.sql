-- CreateEnum
CREATE TYPE "ParticipantCategory" AS ENUM ('ICT_STUDENT', 'OTHER_COLLEGE', 'ICT_ALUMNI');

-- CreateEnum
CREATE TYPE "VerificationStatus" AS ENUM ('NOT_REQUIRED', 'PENDING_VERIFICATION', 'VERIFIED', 'REJECTED');

-- CreateEnum
CREATE TYPE "CheckoutStatus" AS ENUM ('DRAFT', 'PENDING_PAYMENT', 'PAID', 'FAILED', 'CANCELLED', 'PARTIAL_FAILED');

-- CreateEnum
CREATE TYPE "CheckInOutcome" AS ENUM ('SUCCESS', 'DUPLICATE_BLOCKED', 'INVALID_TOKEN', 'UNPAID_OR_UNCONFIRMED', 'UNAUTHORIZED_EVENT');

-- DropForeignKey
ALTER TABLE "Payment" DROP CONSTRAINT "Payment_registrationId_fkey";

-- AlterTable
ALTER TABLE "Payment" ADD COLUMN     "checkoutOrderId" TEXT,
ALTER COLUMN "registrationId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Registration" ADD COLUMN     "checkoutOrderId" TEXT,
ADD COLUMN     "collegeIdProofSnapshot" TEXT,
ADD COLUMN     "customFormData" JSONB,
ADD COLUMN     "feeAmount" DECIMAL(10,2) NOT NULL DEFAULT 0,
ADD COLUMN     "instituteName" TEXT,
ADD COLUMN     "isManzarNight" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "leaderUserId" TEXT,
ADD COLUMN     "participantCategory" "ParticipantCategory",
ADD COLUMN     "subCategory" TEXT,
ADD COLUMN     "verificationStatus" "VerificationStatus" NOT NULL DEFAULT 'NOT_REQUIRED';

-- AlterTable
ALTER TABLE "Team" ADD COLUMN     "checkoutOrderId" TEXT,
ADD COLUMN     "college" TEXT,
ADD COLUMN     "extraDetails" JSONB,
ADD COLUMN     "subCategory" TEXT;

-- AlterTable
ALTER TABLE "TeamMember" ADD COLUMN     "college" TEXT,
ADD COLUMN     "email" TEXT,
ADD COLUMN     "extraDetails" JSONB,
ADD COLUMN     "name" TEXT,
ADD COLUMN     "participantCategory" "ParticipantCategory",
ADD COLUMN     "phone" TEXT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "alumniDegree" TEXT,
ADD COLUMN     "alumniDepartment" TEXT,
ADD COLUMN     "alumniGraduationYear" INTEGER,
ADD COLUMN     "alumniProofMime" TEXT,
ADD COLUMN     "alumniProofName" TEXT,
ADD COLUMN     "alumniProofUrl" TEXT,
ADD COLUMN     "alumniRollOrRef" TEXT,
ADD COLUMN     "alumniVerifiedAt" TIMESTAMP(3),
ADD COLUMN     "collegeIdProofMime" TEXT,
ADD COLUMN     "collegeIdProofName" TEXT,
ADD COLUMN     "collegeIdProofUrl" TEXT,
ADD COLUMN     "collegeIdUploadedAt" TIMESTAMP(3),
ADD COLUMN     "participantCategory" "ParticipantCategory",
ADD COLUMN     "verificationNotes" TEXT,
ADD COLUMN     "verificationStatus" "VerificationStatus" NOT NULL DEFAULT 'NOT_REQUIRED',
ADD COLUMN     "verifiedAt" TIMESTAMP(3),
ADD COLUMN     "verifiedById" TEXT;

-- CreateTable
CREATE TABLE "CheckoutOrder" (
    "id" TEXT NOT NULL,
    "orderNumber" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "participantCategory" "ParticipantCategory" NOT NULL,
    "status" "CheckoutStatus" NOT NULL DEFAULT 'PENDING_PAYMENT',
    "priorPaidCompetitions" INTEGER NOT NULL DEFAULT 0,
    "cartCompetitionsCount" INTEGER NOT NULL DEFAULT 0,
    "competitionsSubtotal" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "manzarNightIncluded" BOOLEAN NOT NULL DEFAULT false,
    "manzarNightBasePrice" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "manzarNightDiscount" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "manzarNightFinalPrice" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "totalAmount" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "cartPayload" JSONB NOT NULL,
    "paidAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CheckoutOrder_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CheckInAttempt" (
    "id" TEXT NOT NULL,
    "ticketId" TEXT,
    "ticketCode" TEXT,
    "eventId" TEXT,
    "scannerId" TEXT,
    "outcome" "CheckInOutcome" NOT NULL,
    "reason" TEXT,
    "scannedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CheckInAttempt_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CoordinatorEventAssignment" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "eventId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CoordinatorEventAssignment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "CheckoutOrder_orderNumber_key" ON "CheckoutOrder"("orderNumber");

-- CreateIndex
CREATE INDEX "CheckoutOrder_userId_status_idx" ON "CheckoutOrder"("userId", "status");

-- CreateIndex
CREATE INDEX "CheckoutOrder_createdAt_idx" ON "CheckoutOrder"("createdAt");

-- CreateIndex
CREATE INDEX "CheckInAttempt_eventId_outcome_idx" ON "CheckInAttempt"("eventId", "outcome");

-- CreateIndex
CREATE INDEX "CheckInAttempt_ticketId_idx" ON "CheckInAttempt"("ticketId");

-- CreateIndex
CREATE INDEX "CheckInAttempt_scannedAt_idx" ON "CheckInAttempt"("scannedAt");

-- CreateIndex
CREATE INDEX "CoordinatorEventAssignment_eventId_idx" ON "CoordinatorEventAssignment"("eventId");

-- CreateIndex
CREATE UNIQUE INDEX "CoordinatorEventAssignment_userId_eventId_key" ON "CoordinatorEventAssignment"("userId", "eventId");

-- CreateIndex
CREATE INDEX "Payment_checkoutOrderId_idx" ON "Payment"("checkoutOrderId");

-- CreateIndex
CREATE INDEX "Registration_checkoutOrderId_idx" ON "Registration"("checkoutOrderId");

-- CreateIndex
CREATE INDEX "Team_checkoutOrderId_idx" ON "Team"("checkoutOrderId");

-- AddForeignKey
ALTER TABLE "Registration" ADD CONSTRAINT "Registration_checkoutOrderId_fkey" FOREIGN KEY ("checkoutOrderId") REFERENCES "CheckoutOrder"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Team" ADD CONSTRAINT "Team_checkoutOrderId_fkey" FOREIGN KEY ("checkoutOrderId") REFERENCES "CheckoutOrder"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CheckoutOrder" ADD CONSTRAINT "CheckoutOrder_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Payment" ADD CONSTRAINT "Payment_registrationId_fkey" FOREIGN KEY ("registrationId") REFERENCES "Registration"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Payment" ADD CONSTRAINT "Payment_checkoutOrderId_fkey" FOREIGN KEY ("checkoutOrderId") REFERENCES "CheckoutOrder"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CheckInAttempt" ADD CONSTRAINT "CheckInAttempt_ticketId_fkey" FOREIGN KEY ("ticketId") REFERENCES "Ticket"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CheckInAttempt" ADD CONSTRAINT "CheckInAttempt_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CheckInAttempt" ADD CONSTRAINT "CheckInAttempt_scannerId_fkey" FOREIGN KEY ("scannerId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CoordinatorEventAssignment" ADD CONSTRAINT "CoordinatorEventAssignment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CoordinatorEventAssignment" ADD CONSTRAINT "CoordinatorEventAssignment_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;

