/**
 * Empirical Adversarial Fuzzing & Stress Test Suite
 * Challenger 1 — M4 Adversarial Review
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

console.log('========================================================================');
console.log('       CHALLENGER 1: EMPIRICAL ADVERSARIAL SANITIZER FUZZING HARNESS    ');
console.log('========================================================================\n');

// ---------------------------------------------------------------------------
// 1. EXTRACT EXACT CODE IMPLEMENTATIONS FROM SOURCE FILES
// ---------------------------------------------------------------------------

const preRegSrc = fs.readFileSync(path.join(ROOT, 'src/features/auth/components/PreRegistrationLoginForm.tsx'), 'utf8');
const genRegSrc = fs.readFileSync(path.join(ROOT, 'src/components/registration/GeneralRegistrationForm.tsx'), 'utf8');
const middlewareSrc = fs.readFileSync(path.join(ROOT, 'src/middleware.ts'), 'utf8');
const merchAdminSrc = fs.readFileSync(path.join(ROOT, 'src/app/(admin)/admin/merch/MerchAdminClient.tsx'), 'utf8');
const merchCartSrc = fs.readFileSync(path.join(ROOT, 'src/components/merch/MerchCartDrawer.tsx'), 'utf8');

// Extract getSafeRedirectUrl
function extractFunction(src, name) {
  const match = src.match(new RegExp(`function ${name}\\s*\\([\\s\\S]*?\\n\\}`, 'm'));
  if (!match) throw new Error(`Could not find function ${name}`);
  // Strip TypeScript types to run in pure node
  const jsCode = match[0]
    .replace(/: string \| null \| undefined/g, '')
    .replace(/: string/g, '')
    .replace(/: boolean/g, '')
    .replace(/: any/g, '');
  return new Function(`${jsCode}; return ${name};`)();
}

const getSafeRedirectUrlPreReg = extractFunction(preRegSrc, 'getSafeRedirectUrl');
const getSafeRedirectUrlGenReg = extractFunction(genRegSrc, 'getSafeRedirectUrl');

// Extract isAllowedHost from middleware
const matchAllowedHosts = middlewareSrc.match(/const ALLOWED_INTERNAL_HOSTS = new Set\(\[[\s\S]*?\]\);/m);
const matchIsAllowedHost = middlewareSrc.match(/function isAllowedHost\s*\([\s\S]*?\n\}/m);
if (!matchAllowedHosts || !matchIsAllowedHost) throw new Error('Could not extract isAllowedHost or ALLOWED_INTERNAL_HOSTS');

const isAllowedHostJs = new Function(`
  ${matchAllowedHosts[0]};
  ${matchIsAllowedHost[0].replace(/: string/g, '').replace(/: boolean/g, '')};
  return isAllowedHost;
`)();

// Extract openSafeScreenshot logic
function extractOpenSafeScreenshot(src) {
  const match = src.match(/function openSafeScreenshot\s*\([\s\S]*?\n\}/m);
  if (!match) throw new Error('Could not extract openSafeScreenshot');
  const jsCode = match[0]
    .replace(/\btitle\?\s*:\s*string/g, 'title')
    .replace(/: string \| null \| undefined/g, '')
    .replace(/: string/g, '')
    .replace(/: void/g, '');
  return jsCode;
}

const openSafeScreenshotAdminCode = extractOpenSafeScreenshot(merchAdminSrc);
const openSafeScreenshotCartCode = extractOpenSafeScreenshot(merchCartSrc);

// ---------------------------------------------------------------------------
// 2. FUZZ TEST: getSafeRedirectUrl
// ---------------------------------------------------------------------------
console.log('--- TEST SUITE 1: Fuzzing getSafeRedirectUrl ---');

const redirectFuzzCases = [
  // Benign relative paths (must be preserved)
  { input: '/dashboard', expectedSafe: true, label: 'Standard path' },
  { input: '/dashboard?foo=bar', expectedSafe: true, label: 'Query params' },
  { input: '/dashboard?foo=bar&baz=1#section', expectedSafe: true, label: 'Query + hash' },
  { input: '/events/hackathon-2026', expectedSafe: true, label: 'Nested path' },
  { input: '/', expectedSafe: true, label: 'Root slash' },
  { input: '/?redirect=1', expectedSafe: true, label: 'Root with query' },
  { input: ' /dashboard ', expectedSafe: true, label: 'Whitespace padded relative path' },

  // Adversarial external protocols & schemes
  { input: 'https://evil.com', expectedSafe: false, label: 'HTTPS external scheme' },
  { input: 'http://evil.com', expectedSafe: false, label: 'HTTP external scheme' },
  { input: 'javascript:alert(1)', expectedSafe: false, label: 'javascript scheme' },
  { input: 'JAVASCRIPT:alert(1)', expectedSafe: false, label: 'Uppercase javascript scheme' },
  { input: 'data:text/html,<script>alert(1)</script>', expectedSafe: false, label: 'data: text/html scheme' },
  { input: 'data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==', expectedSafe: false, label: 'data: base64 html scheme' },
  { input: 'vbscript:msgbox(1)', expectedSafe: false, label: 'vbscript scheme' },
  { input: 'file:///etc/passwd', expectedSafe: false, label: 'file scheme' },
  { input: 'blob:https://evil.com/uuid', expectedSafe: false, label: 'blob scheme' },

  // Protocol-relative & Backslash bypasses
  { input: '//evil.com', expectedSafe: false, label: 'Protocol relative //' },
  { input: '//attacker.com/path', expectedSafe: false, label: 'Protocol relative with path' },
  { input: '///evil.com', expectedSafe: false, label: 'Triple slash' },
  { input: '////evil.com', expectedSafe: false, label: 'Quadruple slash' },
  { input: '/\\attacker.com', expectedSafe: false, label: 'Backslash bypass /\\' },
  { input: '/\\\\attacker.com', expectedSafe: false, label: 'Double backslash bypass /\\\\' },
  { input: '/\\/\\evil.com', expectedSafe: false, label: 'Alternating slash backslash' },
  { input: '\\attacker.com', expectedSafe: false, label: 'Leading backslash' },
  { input: '\\\\attacker.com', expectedSafe: false, label: 'Leading double backslash' },

  // Protocol smuggling via colon in query
  { input: '/path?url=https://evil.com', expectedSafe: false, label: 'Colon in query (strict safety)' },
  { input: '/path:evil', expectedSafe: false, label: 'Colon in path' },

  // Falsy and type edge cases
  { input: '', expectedSafe: false, label: 'Empty string' },
  { input: '   ', expectedSafe: false, label: 'Whitespace-only string' },
  { input: null, expectedSafe: false, label: 'null input' },
  { input: undefined, expectedSafe: false, label: 'undefined input' },
];

let redirectFailures = 0;
for (const tc of redirectFuzzCases) {
  for (const [name, fn] of [['PreReg', getSafeRedirectUrlPreReg], ['GenReg', getSafeRedirectUrlGenReg]]) {
    const fallback = '/dashboard';
    const actual = fn(tc.input, fallback);
    
    // An output is safe if it is fallback OR it begins with '/' and does not start with '//' or '/\' and has no ':'
    const isSafeOutput = actual === fallback || (
      actual.startsWith('/') && !actual.startsWith('//') && !actual.startsWith('/\\') && !actual.includes(':')
    );

    let passed = false;
    if (tc.expectedSafe) {
      // Must NOT be fallback (unless input was /dashboard), must equal trimmed input
      const expected = tc.input.trim();
      passed = actual === expected;
    } else {
      // Must be safely sanitized to fallback
      passed = actual === fallback;
    }

    if (!passed) {
      console.error(`  FAIL [${name}]: "${tc.input}" (${tc.label}) -> Got: "${actual}"`);
      redirectFailures++;
    } else {
      console.log(`  PASS [${name}]: "${String(tc.input).substring(0, 30)}" -> "${actual}" (${tc.label})`);
    }
  }
}

// ---------------------------------------------------------------------------
// 2. FUZZ TEST: isAllowedHost
// ---------------------------------------------------------------------------
console.log('\n--- TEST SUITE 2: Fuzzing isAllowedHost ---');

const hostFuzzCases = [
  // Permitted hosts
  { host: 'localhost', expected: true, label: 'localhost' },
  { host: 'LOCALHOST', expected: true, label: 'Case insensitivity: LOCALHOST' },
  { host: '127.0.0.1', expected: true, label: '127.0.0.1 loopback' },
  { host: 'manzar21.me', expected: true, label: 'Apex domain' },
  { host: 'www.manzar21.me', expected: true, label: 'www subdomain' },
  { host: 'api.manzar21.me', expected: true, label: 'api subdomain' },
  { host: 'staging.manzar21.me', expected: true, label: 'staging subdomain' },
  { host: 'deep.sub.manzar21.me', expected: true, label: 'nested subdomain' },
  { host: 'preview-pr-42.vercel.app', expected: true, label: 'Vercel preview' },
  { host: 'manzar.vercel.app', expected: true, label: 'Vercel production' },

  // Attacker bypass attempts
  { host: 'evil.com', expected: false, label: 'Arbitrary external domain' },
  { host: 'notmanzar21.me', expected: false, label: 'Lookalike domain without dot' },
  { host: 'manzar21.me.evil.com', expected: false, label: 'Suffix spoofing (manzar21.me as prefix)' },
  { host: 'attacker.vercel.app.fake', expected: false, label: 'Suffix spoofing (.vercel.app as prefix)' },
  { host: 'evilvercel.app', expected: false, label: 'Missing dot vercel spoof' },
  { host: '169.254.169.254', expected: false, label: 'Cloud IMDS link-local IP' },
  { host: '[::1]', expected: false, label: 'IPv6 loopback literal' },
  { host: '@evil.com', expected: false, label: 'Userinfo character in host' },
  { host: 'manzar21.me@evil.com', expected: false, label: 'Userinfo spoofing host' },
  { host: '10.0.0.1', expected: false, label: 'RFC1918 10.x private IP' },
  { host: '192.168.1.1', expected: false, label: 'RFC1918 192.168.x private IP' },
  { host: '172.16.0.1', expected: false, label: 'RFC1918 172.16.x private IP' },
  { host: '0.0.0.0', expected: false, label: 'All interfaces' },
  { host: '', expected: false, label: 'Empty host' },
];

let hostFailures = 0;
for (const tc of hostFuzzCases) {
  let actual;
  try {
    actual = isAllowedHostJs(tc.host);
  } catch (err) {
    actual = `ERROR: ${err.message}`;
  }

  const passed = actual === tc.expected;
  if (!passed) {
    console.error(`  FAIL isAllowedHost: "${tc.host}" (${tc.label}) -> Expected: ${tc.expected}, Got: ${actual}`);
    hostFailures++;
  } else {
    console.log(`  PASS isAllowedHost: "${tc.host}" -> ${actual ? 'ALLOWED' : 'BLOCKED'} (${tc.label})`);
  }
}

// ---------------------------------------------------------------------------
// 3. FUZZ TEST: openSafeScreenshot In Simulated Browser Environment
// ---------------------------------------------------------------------------
console.log('\n--- TEST SUITE 3: Fuzzing openSafeScreenshot & DOM Safety ---');

function createBrowserEnv() {
  const calls = [];
  const warnings = [];
  const errors = [];
  const createdBlobs = [];
  const revokedUrls = [];

  const mockWindow = {
    open: (url, target, features) => {
      calls.push({ type: 'window.open', url, target, features });
      return {
        document: {
          write: () => { throw new Error('VIOLATION: win.document.write called!'); },
          close: () => {},
        }
      };
    }
  };

  class MockBlob {
    constructor(parts, options) {
      this.parts = parts;
      this.options = options;
      createdBlobs.push(this);
    }
  }

  let objectUrlCounter = 0;
  const mockURL = {
    createObjectURL: (blob) => {
      const url = `blob:http://localhost:3000/mock-uuid-${++objectUrlCounter}`;
      return url;
    },
    revokeObjectURL: (url) => {
      revokedUrls.push(url);
    }
  };

  const mockAtob = (b64) => Buffer.from(b64, 'base64').toString('binary');

  return {
    window: mockWindow,
    Blob: MockBlob,
    URL: mockURL,
    atob: mockAtob,
    console: {
      warn: (...args) => warnings.push(args.join(' ')),
      error: (...args) => errors.push(args.join(' ')),
    },
    calls,
    warnings,
    errors,
    createdBlobs,
    revokedUrls,
  };
}

function runOpenSafeScreenshotInEnv(code, url, title) {
  const env = createBrowserEnv();
  const fn = new Function('window', 'Blob', 'URL', 'atob', 'console', `
    ${code};
    return openSafeScreenshot;
  `)(env.window, env.Blob, env.URL, env.atob, env.console);

  fn(url, title);
  return env;
}

const screenshotFuzzCases = [
  // Valid safe inputs
  {
    input: '/uploads/receipt-123.png',
    shouldOpen: true,
    mustNotBeExternal: true,
    label: 'Relative uploads path'
  },
  {
    input: '/images/proof.jpg',
    shouldOpen: true,
    mustNotBeExternal: true,
    label: 'Relative images path'
  },
  {
    input: '/proofs/user-order-456.webp',
    shouldOpen: true,
    mustNotBeExternal: true,
    label: 'Relative proofs path'
  },
  {
    input: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY44YAAAAASUVORK5CYII=',
    shouldOpen: true,
    expectedBlobType: 'image/png',
    label: 'Valid PNG data URI'
  },
  {
    input: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/',
    shouldOpen: true,
    expectedBlobType: 'image/jpeg',
    label: 'Valid JPEG data URI'
  },
  {
    input: 'data:image/webp;base64,UklGRh4AAABXRUJQVlA4TBEAAAAvAAAAAAfQ//73v/+BiOh/AAA=',
    shouldOpen: true,
    expectedBlobType: 'image/webp',
    label: 'Valid WebP data URI'
  },
  {
    input: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
    shouldOpen: true,
    expectedBlobType: 'image/gif',
    label: 'Valid GIF data URI'
  },

  // Malicious / Disallowed inputs: MUST NEVER OPEN
  { input: 'javascript:alert(1)', shouldOpen: false, label: 'JavaScript pseudo-protocol' },
  { input: 'data:text/html,<script>alert(1)</script>', shouldOpen: false, label: 'Raw HTML data URI' },
  { input: 'data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==', shouldOpen: false, label: 'Base64 HTML data URI' },
  { input: 'data:image/svg+xml;base64,PHN2ZyBvbmxvYWQ9YWxlcnQoMSk+PC9zdmc+', shouldOpen: false, label: 'SVG with embedded JS' },
  { input: 'data:application/javascript;base64,YWxlcnQoMSk=', shouldOpen: false, label: 'JavaScript data URI' },
  { input: 'https://evil.com/fake.png', shouldOpen: false, label: 'External HTTPS URL' },
  { input: 'http://evil.com/fake.png', shouldOpen: false, label: 'External HTTP URL' },
  { input: '//attacker.com/proof.png', shouldOpen: false, label: 'Protocol-relative URL' },
  { input: '/\\attacker.com/proof.png', shouldOpen: false, label: 'Backslash bypass' },
  { input: '/\\\\attacker.com', shouldOpen: false, label: 'Double backslash' },
  { input: 'data:image/png;notbase64@@@', shouldOpen: false, label: 'Malformed data URI' },
  { input: '', shouldOpen: false, label: 'Empty string' },
  { input: null, shouldOpen: false, label: 'null' },
  { input: undefined, shouldOpen: false, label: 'undefined' },
];

let screenshotFailures = 0;
for (const tc of screenshotFuzzCases) {
  for (const [componentName, code] of [['MerchAdminClient', openSafeScreenshotAdminCode], ['MerchCartDrawer', openSafeScreenshotCartCode]]) {
    const env = runOpenSafeScreenshotInEnv(code, tc.input, 'Test Proof');

    if (tc.shouldOpen) {
      if (env.calls.length !== 1) {
        console.error(`  FAIL [${componentName}] "${tc.label}": Expected window.open called once, got ${env.calls.length}`);
        screenshotFailures++;
        continue;
      }
      const call = env.calls[0];
      if (call.features !== 'noopener,noreferrer') {
        console.error(`  FAIL [${componentName}] "${tc.label}": Missing noopener,noreferrer features! Got: ${call.features}`);
        screenshotFailures++;
        continue;
      }
      if (tc.expectedBlobType) {
        if (!call.url.startsWith('blob:')) {
          console.error(`  FAIL [${componentName}] "${tc.label}": Expected blob URL, got: ${call.url}`);
          screenshotFailures++;
          continue;
        }
        if (env.createdBlobs.length !== 1 || env.createdBlobs[0].options.type !== tc.expectedBlobType) {
          console.error(`  FAIL [${componentName}] "${tc.label}": Incorrect blob MIME type: ${env.createdBlobs[0]?.options.type}`);
          screenshotFailures++;
          continue;
        }
      }
      console.log(`  PASS [${componentName}] "${tc.label}": Opened securely (${call.url.substring(0, 35)}...) with features "${call.features}"`);
    } else {
      if (env.calls.length > 0) {
        console.error(`  SECURITY VIOLATION [${componentName}] "${tc.label}": Expected REJECTION but window.open was called with: ${env.calls[0].url}`);
        screenshotFailures++;
      } else {
        console.log(`  PASS [${componentName}] "${tc.label}": Correctly REJECTED, no window opened`);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// 4. VERIFY ABSENCE OF win.document.write AND RAW window.open SINKS
// ---------------------------------------------------------------------------
console.log('\n--- TEST SUITE 4: Static Sink Verification (AST / Search) ---');

let sinkFailures = 0;
const filesToCheck = [
  'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
  'src/components/merch/MerchCartDrawer.tsx',
  'src/features/auth/components/PreRegistrationLoginForm.tsx',
  'src/components/registration/GeneralRegistrationForm.tsx',
  'src/components/navigation/MobileMenu.tsx',
  'src/components/navigation/DashboardNav.tsx',
  'src/components/navigation/Navbar.tsx',
  'src/middleware.ts'
];

for (const rel of filesToCheck) {
  const content = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  if (content.includes('document.write')) {
    console.error(`  FAIL: Found document.write in ${rel}`);
    sinkFailures++;
  } else {
    console.log(`  PASS: Zero document.write in ${rel}`);
  }

  // Check for unsanitized window.location assignments
  if (rel.includes('MobileMenu')) {
    if (content.includes("window.location.href = '/'")) {
      console.error(`  FAIL: Found window.location.href = '/' in ${rel}`);
      sinkFailures++;
    } else {
      console.log(`  PASS: No window.location.href in ${rel}`);
    }
  }
}

// ---------------------------------------------------------------------------
// SUMMARY
// ---------------------------------------------------------------------------
console.log('\n========================================================================');
console.log('                 EMPIRICAL CHALLENGER SCORECARD                         ');
console.log('========================================================================');
const totalFailures = redirectFailures + hostFailures + screenshotFailures + sinkFailures;
console.log(`  Redirect Sanitizer Failures:    ${redirectFailures}`);
console.log(`  Host Allowlist Failures:        ${hostFailures}`);
console.log(`  Screenshot Opener Failures:     ${screenshotFailures}`);
console.log(`  Dangerous Sink Failures:        ${sinkFailures}`);
console.log(`  Total Adversarial Violations:   ${totalFailures}`);
console.log('========================================================================\n');

if (totalFailures > 0) {
  console.error(`❌ EMPIRICAL CHALLENGE FAILED: ${totalFailures} vulnerabilities/flaws found.`);
  process.exit(1);
} else {
  console.log('✅ EMPIRICAL CHALLENGE PASSED: All sanitizers, contracts, and sinks are resilient.');
  process.exit(0);
}
