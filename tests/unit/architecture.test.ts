import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assertDatabaseOperation } from '../../src/infrastructure/database/policy';
import { merchOrderSchema } from '../../src/features/merch/schemas';
import { quoteMerchOrder } from '../../src/features/merch/pricing';
import { assertReviewablePayment, manualReviewSchema } from '../../src/features/payments/manual-policy';
import { computeManzarNightPrice } from '../../src/features/registration/night-pricing';

test('local development can read remote data but cannot write to it', () => {
  assert.doesNotThrow(() => assertDatabaseOperation('Registration', 'findMany', 'postgresql://example.invalid/app', false));
  for (const operation of ['create', 'createMany', 'update', 'updateMany', 'upsert', '$executeRaw', '$queryRaw']) {
    assert.throws(() => assertDatabaseOperation(operation.startsWith('$') ? undefined : 'Registration', operation, 'postgresql://example.invalid/app', false));
  }
  for (const address of [undefined, 'invalid', 'postgresql://localhost.attacker.invalid/app']) {
    assert.throws(() => assertDatabaseOperation('MerchOrder', 'create', address, false));
  }
  assert.doesNotThrow(() => assertDatabaseOperation('Registration', 'create', 'postgresql://127.0.0.1/app', false));
});

test('important records cannot be deleted, including when remote writes are enabled', () => {
  for (const model of ['User', 'Event', 'Registration', 'MerchOrder', 'Payment', 'Ticket', 'Team', 'TeamMember', 'CheckoutOrder', 'AuditLog']) {
    for (const operation of ['delete', 'deleteMany']) assert.throws(() => assertDatabaseOperation(model, operation, 'postgresql://localhost/app', true), /retained/);
  }
});

test('merchandise totals are checked on the server while retaining custom artwork', () => {
  const order = merchOrderSchema.parse({ items: [{ product: { id: 'bone-tee', name: 'Tee', price: 280, category: 'tees', images: { back: '/design.png' } }, size: 'M', quantity: 3 }], name: 'Delegate', roll: '123', phone: '9876543210', email: 'test@example.com', subtotal: 840, comboDiscount: 84, total: 756 });
  assert.deepEqual(quoteMerchOrder(order), { subtotal: 840, discount: 84, total: 756 });
  assert.deepEqual(order.items[0].product.images, { back: '/design.png' });
  assert.throws(() => quoteMerchOrder({ ...order, total: 1 }), /total/);
  assert.throws(() => quoteMerchOrder({ ...order, items: [{ ...order.items[0], product: { ...order.items[0].product, price: 1 } }] }), /pricing/);
  assert.equal(merchOrderSchema.safeParse({ ...order, items: [] }).success, false);
});

test('custom white and black tees retain their existing 300 rupee pricing', () => {
  for (const color of ['white', 'black']) {
    const input = merchOrderSchema.parse({ items: [{ product: { id: `custom-a4-${color}-abc123`, name: 'Custom Tee', price: 300, category: 'tees' }, size: 'XL', quantity: 1 }], name: 'Delegate', roll: '1', email: 'test@example.com', phone: '9876543210', subtotal: 300, total: 300 });
    assert.equal(quoteMerchOrder(input).total, 300);
  }
});

test('screenshots are not payment confirmation; only submitted pending proofs can be reviewed', () => {
  const payment = { provider: 'MANUAL_UPI', status: 'PENDING', metadata: { reviewState: 'PROOF_SUBMITTED', proofUrl: 'data:image/png;base64,AAAA', transactionRef: 'TEST123456' } };
  assert.doesNotThrow(() => assertReviewablePayment(payment));
  for (const changed of [{ ...payment, status: 'SUCCEEDED' }, { ...payment, provider: 'RAZORPAY' }, { ...payment, metadata: {} }]) assert.throws(() => assertReviewablePayment(changed));
  assert.equal(manualReviewSchema.safeParse({ paymentId: '38979f2a-731d-4987-b62a-b2d8301b4582', approved: false }).success, false);
});

test('client-safe night pricing preserves existing ICT and bundle rules', () => {
  assert.equal(computeManzarNightPrice('ICT_STUDENT', 0).finalPrice, 0);
  assert.equal(computeManzarNightPrice('OTHER_COLLEGE', 4).finalPrice, 750);
  assert.equal(computeManzarNightPrice('OTHER_COLLEGE', 5).finalPrice, 500);
  assert.equal(computeManzarNightPrice('ICT_ALUMNI', 10).finalPrice, 400);
});
