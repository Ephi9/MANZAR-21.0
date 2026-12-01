import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Prisma } from '@prisma/client';
import { prisma } from '../../src/lib/db';
import { reviewManualPayment } from '../../src/features/payments/manual-service';
import { cancelRegistrationAdmin } from '../../src/features/registration/service';

const paymentId = '38979f2a-731d-4987-b62a-b2d8301b4582';

function fixture() {
  const payment = { id: paymentId, provider: 'MANUAL_UPI', status: 'PENDING', amount: new Prisma.Decimal(59), checkoutOrder: { id: 'order', status: 'PENDING_PAYMENT', totalAmount: new Prisma.Decimal(59) }, metadata: { reviewState: 'PROOF_SUBMITTED', proofUrl: 'data:image/png;base64,AAAA', transactionRef: 'TEST-123456' } };
  const tickets: unknown[] = [];
  let sold = 0;
  const tx = {
    user: { findFirst: async () => ({ id: 'admin' }) },
    payment: { findUniqueOrThrow: async () => payment, update: async ({ data }: { data: { status: string } }) => { payment.status = data.status; return payment; } },
    registration: { findMany: async () => [{ id: 'leader', eventId: 'event', status: 'PENDING', deletedAt: null }, { id: 'teammate', eventId: 'event', status: 'PENDING', deletedAt: null }], updateMany: async () => ({ count: 2 }) },
    checkoutOrder: { update: async () => ({}) },
    event: { findUniqueOrThrow: async () => ({ id: 'event', capacity: 100 }), updateMany: async ({ data }: { data: { soldCount: { increment: number } } }) => { sold += data.soldCount.increment; return { count: 1 }; } },
    ticket: { findFirst: async () => null, create: async ({ data }: { data: unknown }) => { tickets.push(data); return data; } },
    auditLog: { create: async () => ({}) },
  };
  return { tx, payment, tickets, get sold() { return sold; } };
}

async function runWithTransaction(tx: unknown, work: () => Promise<void>) {
  const original = prisma.$transaction;
  prisma.$transaction = (async (callback: unknown) => (callback as (tx: unknown) => Promise<unknown>)(tx)) as typeof prisma.$transaction;
  try { await work(); } finally { prisma.$transaction = original; }
}

test('UPI approval issues every participant ticket and duplicate approval does not issue more', async () => {
  const state = fixture();
  await runWithTransaction(state.tx, async () => {
    assert.equal((await reviewManualPayment('admin', { paymentId, approved: true })).status, 'VERIFIED');
    assert.equal(state.sold, 2);
    assert.equal(state.tickets.length, 2);
    assert.equal((await reviewManualPayment('admin', { paymentId, approved: true })).status, 'ALREADY_VERIFIED');
    assert.equal(state.tickets.length, 2);
    assert.equal(state.sold, 2);
  });
});

test('rejected proof never issues tickets or consumes event capacity', async () => {
  const state = fixture();
  await runWithTransaction(state.tx, async () => {
    assert.equal((await reviewManualPayment('admin', { paymentId, approved: false, reason: 'UTR not found in bank statement' })).status, 'REJECTED');
    assert.equal(state.tickets.length, 0);
    assert.equal(state.sold, 0);
    assert.equal(state.payment.status, 'FAILED');
  });
});

test('non-admin and mismatched payment amounts are rejected before confirmation', async () => {
  const state = fixture();
  state.payment.amount = new Prisma.Decimal(1);
  await runWithTransaction(state.tx, async () => {
    await assert.rejects(() => reviewManualPayment('admin', { paymentId, approved: true }), /amount/);
    assert.equal(state.tickets.length, 0);
    assert.equal(state.payment.status, 'PENDING');
  });
  const unauthorized = { ...state.tx, user: { findFirst: async () => null } };
  await runWithTransaction(unauthorized, async () => {
    await assert.rejects(() => reviewManualPayment('not-admin', { paymentId, approved: true }), /Admin/);
  });
});

test('capacity exhaustion cannot issue tickets', async () => {
  const state = fixture();
  const full = { ...state.tx, event: { ...state.tx.event, updateMany: async () => ({ count: 0 }) } };
  await runWithTransaction(full, async () => {
    await assert.rejects(() => reviewManualPayment('admin', { paymentId, approved: true }), /capacity/);
    assert.equal(state.tickets.length, 0);
  });
});

test('the real Prisma extension blocks remote writes and retained-record deletion before querying', async () => {
  const oldUrl = process.env.DATABASE_URL;
  const oldPermission = process.env.MANZAR_ALLOW_REMOTE_WRITES;
  process.env.DATABASE_URL = 'postgresql://test:test@unreachable.invalid/test';
  process.env.MANZAR_ALLOW_REMOTE_WRITES = 'false';
  try {
    await assert.rejects(() => prisma.registration.create({ data: { userId: 'none', eventId: 'none' } }), /Remote database writes are disabled/);
    await assert.rejects(() => prisma.merchOrder.delete({ where: { id: 'none' } }), /records are retained/);
  } finally {
    if (oldUrl === undefined) delete process.env.DATABASE_URL; else process.env.DATABASE_URL = oldUrl;
    if (oldPermission === undefined) delete process.env.MANZAR_ALLOW_REMOTE_WRITES; else process.env.MANZAR_ALLOW_REMOTE_WRITES = oldPermission;
  }
});

test('registration cancellation retains original participant/payment fields and ticket rows', async () => {
  const original = { id: 'registration', status: 'CONFIRMED', userId: 'participant', eventId: 'event', feeAmount: 59, customFormData: { important: 'keep me' } };
  let row = { ...original };
  let ticketStatus = 'VALID';
  const history: unknown[] = [];
  const tx = {
    registration: { findUniqueOrThrow: async () => row, update: async ({ data }: { data: Partial<typeof row> }) => { row = { ...row, ...data }; return row; } },
    ticket: { updateMany: async () => { ticketStatus = 'REVOKED'; return { count: 1 }; } },
    auditLog: { create: async ({ data }: { data: { oldValues: unknown } }) => { history.push(data.oldValues); } },
  };
  await runWithTransaction(tx, async () => {
    const result = await cancelRegistrationAdmin('registration');
    assert.equal(result.status, 'CANCELLED');
    assert.equal(row.userId, original.userId);
    assert.deepEqual(row.customFormData, original.customFormData);
    assert.equal(row.feeAmount, original.feeAmount);
    assert.equal(ticketStatus, 'REVOKED');
    assert.deepEqual(history, [original]);
  });
});
