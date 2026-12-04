import assert from 'node:assert/strict';
import { test } from 'node:test';
import { existsSync } from 'node:fs';
import { OFFICIAL_MANZAR_EVENTS } from '../../src/features/events/constants';
import { getOfficialCompetitionPrice } from '../../src/features/registration/pricing';
import { REGISTRATION_UPI_INSTRUCTIONS } from '../../src/features/payments/manual-policy';

test('Bandwars checkout uses the announced team fee even with an old database fee', () => {
  assert.equal(getOfficialCompetitionPrice('bandwars', 0), 699);
  const bandwars = OFFICIAL_MANZAR_EVENTS.find(event => event.slug === 'bandwars')!;
  assert.equal(bandwars.isFeeTba, false);
  assert.equal(bandwars.prizeLabel, '₹15,000');
  assert.match(OFFICIAL_MANZAR_EVENTS.find(event => event.slug === 'dance-competition')!.prizeLabel!, /25,000 combined/);
});

test('all announced dates and registration QR are consistent', () => {
  const days = { bandwars: 9, 'e-clash': 9, 'cine-maa': 10, 'belladonna-pageant': 10, 'fashion-show': 10, 'open-mic': 11, 'dance-competition': 11, 'street-dance-battle': 12, 'mingle-matrix': 12, instrumentals: 12, 'manzar-main-event': 16 };
  for (const [slug, day] of Object.entries(days)) {
    const event = OFFICIAL_MANZAR_EVENTS.find(event => event.slug === slug)!;
    assert.equal(event.dateLabel, `${day} January 2027`);
    assert.equal(Number(new Intl.DateTimeFormat('en', { day: 'numeric', timeZone: 'Asia/Kolkata' }).format(event.startDate)), day);
  }
  assert.equal(REGISTRATION_UPI_INSTRUCTIONS.upiId, 'instituteofchemicaltechnology@sbi');
  assert.ok(existsSync(`public${REGISTRATION_UPI_INSTRUCTIONS.qrPath}`));
  assert.equal(OFFICIAL_MANZAR_EVENTS.find(event => event.slug === 'e-clash')!.isFeeTba, true);
});
