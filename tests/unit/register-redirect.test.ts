import assert from 'node:assert/strict';
import { test } from 'node:test';
import { NextRequest } from 'next/server';
import { proxy } from '../../src/proxy';
import { encrypt } from '../../src/lib/session';
import { SESSION_COOKIE_NAME } from '../../src/lib/constants';

test('signed-in admin Register opens event selection instead of admin', async () => {
  const token = await encrypt({ userId: 'test-admin', role: 'ADMIN', expiresAt: new Date(Date.now() + 60000) });
  const request = new NextRequest('http://localhost/register', { headers: { cookie: `${SESSION_COOKIE_NAME}=${token}` } });
  const response = await proxy(request);
  assert.equal(response.headers.get('location'), 'http://localhost/cart');
});
