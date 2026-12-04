import assert from 'node:assert/strict';
import { test } from 'node:test';
import { registrationEntryState } from '../../src/features/registration/dashboard-state';

test('dashboard only links issued passes on confirmed registrations', () => {
  const tickets = [{ ticketCode: 'PASS-1', status: 'VALID' as const }];
  for (const status of ['PENDING', 'CANCELLED', 'WAITLISTED'] as const) {
    assert.equal(registrationEntryState({ status, tickets }).pass, undefined);
  }
  assert.equal(registrationEntryState({ status: 'CONFIRMED', tickets }).pass?.ticketCode, 'PASS-1');
  assert.equal(registrationEntryState({ status: 'CONFIRMED', tickets: [{ ticketCode: 'PASS-1', status: 'REVOKED' }] }).pass, undefined);
  assert.equal(registrationEntryState({ status: 'CONFIRMED', tickets: [{ ticketCode: 'PASS-1', status: 'CHECKED_IN' }] }).label, 'Checked in');
  assert.equal(registrationEntryState({ status: 'PENDING', tickets: [] }).label, 'Pending confirmation');
});
