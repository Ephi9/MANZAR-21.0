// Mock server-only for standalone verification script
require.cache[require.resolve('server-only')] = {
  id: require.resolve('server-only'),
  filename: require.resolve('server-only'),
  loaded: true,
  exports: {},
} as any;

process.env.ALLOW_DEV_OAUTH_MOCK = 'true';

async function runDeepVerification() {
  console.log('======================================================');
  console.log('STARTING DEEP INTEGRATION VERIFICATION SUITE');
  console.log('======================================================\n');

  const { prisma } = await import('../src/lib/db');
  const {
    ensureFestivalRegistration,
    createRegistrationAdmin,
    deleteRegistrationAdmin,
  } = await import('../src/features/registration/service');
  const { verifyGoogleToken } = await import('../src/lib/google-auth');
  const { POST: googleAuthPost } = await import('../src/app/api/auth/google/route');
  const { NextRequest } = await import('next/server');

  // Test 1: Concurrency and Idempotency in ensureFestivalRegistration
  console.log('--- TEST 1: Concurrency & Idempotency in ensureFestivalRegistration ---');
  const uniqueEmail = `concurrency-test-${Date.now()}@example.com`;
  const user = await prisma.user.create({
    data: {
      email: uniqueEmail,
      name: 'Concurrent Delegate',
      passwordHash: 'testhash123',
      role: 'STUDENT',
      college: 'ICT Mumbai',
    },
  });

  const concurrentResults = await Promise.all([
    ensureFestivalRegistration(user.id, 'other_college'),
    ensureFestivalRegistration(user.id, 'other_college'),
    ensureFestivalRegistration(user.id, 'other_college'),
    ensureFestivalRegistration(user.id, 'other_college'),
  ]);

  const regIds = new Set(concurrentResults.map(r => r.registration.id));
  if (regIds.size !== 1) {
    throw new Error(`Expected exactly 1 registration ID across concurrent calls, got ${regIds.size}`);
  }
  const ticketCode = concurrentResults[0].ticket.ticketCode;
  if (!ticketCode.startsWith('MNZ21-')) {
    throw new Error(`Invalid ticket code format: ${ticketCode}`);
  }
  console.log(`✓ 4 concurrent calls succeeded idempotently. Reg ID: ${[...regIds][0]}, Ticket: ${ticketCode}`);

  // Test 2: Token Verification & Security Guard in POST /api/auth/google
  console.log('\n--- TEST 2: Security & Token Verification in /api/auth/google ---');

  // 2a: Unauthenticated attempt without idToken must be REJECTED with 401
  const reqNoToken = new NextRequest('http://localhost:3000/api/auth/google', {
    method: 'POST',
    body: JSON.stringify({ email: 'admin@manzar.ictmumbai.edu.in' }),
    headers: { 'Content-Type': 'application/json' },
  });
  const resNoToken = await googleAuthPost(reqNoToken);
  if (resNoToken.status !== 401) {
    throw new Error(`Expected 401 for request without idToken, got ${resNoToken.status}`);
  }
  console.log('✓ Rejected unauthorized POST without token with HTTP 401 (Vulnerability FIXED)');

  // 2b: Invalid/forged token must be REJECTED with 401
  const reqFakeToken = new NextRequest('http://localhost:3000/api/auth/google', {
    method: 'POST',
    body: JSON.stringify({ idToken: 'forged_fake_token_xyz' }),
    headers: { 'Content-Type': 'application/json' },
  });
  const resFakeToken = await googleAuthPost(reqFakeToken);
  if (resFakeToken.status !== 401) {
    throw new Error(`Expected 401 for forged idToken, got ${resFakeToken.status}`);
  }
  console.log('✓ Rejected forged idToken with HTTP 401');

  // 2c: Admin privilege escalation attempt via mock token must be BLOCKED with 403
  // Ensure an admin user exists
  let adminUser = await prisma.user.findFirst({ where: { role: 'ADMIN' } });
  if (!adminUser) {
    adminUser = await prisma.user.create({
      data: {
        email: 'test-admin@manzar.ictmumbai.edu.in',
        name: 'Fest Admin',
        passwordHash: 'adminhash123',
        role: 'ADMIN',
      },
    });
  }

  const reqAdminMock = new NextRequest('http://localhost:3000/api/auth/google', {
    method: 'POST',
    body: JSON.stringify({ idToken: `mock_dev_token_${adminUser.email}` }),
    headers: { 'Content-Type': 'application/json' },
  });
  const resAdminMock = await googleAuthPost(reqAdminMock);
  if (resAdminMock.status !== 403) {
    throw new Error(`Expected 403 for admin elevation attempt via mock token, got ${resAdminMock.status}`);
  }
  console.log('✓ Blocked admin privilege escalation via dev token with HTTP 403');

  // 2d: Valid student token succeeds, auto-provisions user and pass
  const studentEmail = `student-oauth-${Date.now()}@gmail.com`;
  const reqStudent = new NextRequest('http://localhost:3000/api/auth/google', {
    method: 'POST',
    body: JSON.stringify({
      idToken: `mock_dev_token_${studentEmail}`,
      attendeeType: 'other_college',
    }),
    headers: { 'Content-Type': 'application/json' },
  });
  const resStudent = await googleAuthPost(reqStudent);
  if (resStudent.status !== 200) {
    const errBody = await resStudent.json();
    throw new Error(`Expected 200 for valid student token, got ${resStudent.status}: ${JSON.stringify(errBody)}`);
  }
  const studentData = await resStudent.json();
  if (!studentData.success || studentData.redirectPath !== '/dashboard') {
    throw new Error(`Unexpected student auth response: ${JSON.stringify(studentData)}`);
  }
  console.log(`✓ Student auto-provisioned and granted session cookie: ${studentData.user.email}`);

  // Test 3: Admin Manual Registration and Ticket Pass Creation
  console.log('\n--- TEST 3: Admin createRegistrationAdmin and deleteRegistrationAdmin ---');
  const manualAttendeeEmail = `manual-attendee-${Date.now()}@example.com`;
  const createdAttendee = await createRegistrationAdmin({
    name: 'Manual Attendee',
    email: manualAttendeeEmail,
    phone: '9876543210',
    college: 'VJTI Mumbai',
    status: 'CONFIRMED',
  });

  if (!createdAttendee.ticket.code.startsWith('MNZ21-') || createdAttendee.ticket.status !== 'VALID') {
    throw new Error(`Invalid created attendee ticket: ${JSON.stringify(createdAttendee.ticket)}`);
  }
  console.log(`✓ Created manual attendee with pass: ${createdAttendee.ticket.code} (Status: ${createdAttendee.status})`);

  // Test 4: Reinstating tickets on status toggle
  console.log('\n--- TEST 4: Ticket status update on cancellation and confirmation ---');
  // Cancel
  const cancelledAttendee = await createRegistrationAdmin({
    name: 'Manual Attendee',
    email: manualAttendeeEmail,
    status: 'CANCELLED',
  });
  if (cancelledAttendee.ticket.status !== 'REVOKED') {
    throw new Error(`Expected ticket REVOKED on cancellation, got ${cancelledAttendee.ticket.status}`);
  }
  console.log('✓ Ticket revoked on CANCELLED status');

  // Re-confirm
  const confirmedAttendee = await createRegistrationAdmin({
    name: 'Manual Attendee',
    email: manualAttendeeEmail,
    status: 'CONFIRMED',
  });
  if (confirmedAttendee.ticket.status !== 'VALID') {
    throw new Error(`Expected ticket reinstated to VALID on confirmation, got ${confirmedAttendee.ticket.status}`);
  }
  console.log('✓ Ticket reinstated to VALID on CONFIRMED status');

  // Test 5: Transaction-safe deletion of registration and tickets
  console.log('\n--- TEST 5: Transaction-safe deletion ---');
  await deleteRegistrationAdmin(createdAttendee.id);
  const deletedCheck = await prisma.registration.findUnique({ where: { id: createdAttendee.id } });
  const ticketCheck = await prisma.ticket.findFirst({ where: { registrationId: createdAttendee.id } });
  if (deletedCheck !== null || ticketCheck !== null) {
    throw new Error('Registration or tickets were not completely purged on deletion');
  }
  console.log('✓ Registration and tickets purged cleanly with zero foreign key violations');

  // Cleanup test users
  await deleteRegistrationAdmin(concurrentResults[0].registration.id).catch(() => null);
  await prisma.user.delete({ where: { id: user.id } }).catch(() => null);
  const studentReg = await prisma.registration.findFirst({ where: { userId: studentData.user.id } });
  if (studentReg) await deleteRegistrationAdmin(studentReg.id).catch(() => null);
  await prisma.user.delete({ where: { id: studentData.user.id } }).catch(() => null);

  console.log('\n======================================================');
  console.log('ALL DEEP INTEGRATION VERIFICATION TESTS PASSED (100%)');
  console.log('======================================================');
}

runDeepVerification()
  .catch((err) => {
    console.error('\n❌ DEEP VERIFICATION FAILED:', err);
    process.exit(1);
  })
  .finally(() => process.exit(0));
