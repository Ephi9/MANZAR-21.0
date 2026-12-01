import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getOfficialCompetitionPrice } from '../../src/features/registration/pricing';
import { cartCheckoutInputSchema } from '../../src/features/registration/checkout-service';

test('official event fees override stale database values and respect Dance tracks', () => {
  assert.equal(getOfficialCompetitionPrice('dance-competition', 0, 'SOLO'), 199);
  assert.equal(getOfficialCompetitionPrice('dance-competition', 0, 'GROUP'), 499);
  assert.equal(getOfficialCompetitionPrice('open-mic', 59), 49);
});

test('checkout rejects multiple events in a single registration', () => {
  assert.equal(cartCheckoutInputSchema.safeParse({ participantCategory: 'ICT_STUDENT', leaderContact: { name: 'Delegate', phone: '9876543210' }, items: [{ slug: 'open-mic' }, { slug: 'dance-competition' }] }).success, false);
});
