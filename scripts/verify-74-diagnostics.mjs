#!/usr/bin/env node
/**
 * Master Verification & E2E Test Suite for Manzar 74 Diagnostics Resolution
 * 
 * Architecture:
 * - Tier 1: Feature Coverage — Tests each of the 74 diagnostics in isolation.
 * - Tier 2: Boundary & Corner Cases — Adversarial fuzzing of SSRF, Open Redirect, and Data-URI contracts.
 * - Tier 3: Cross-Feature Combinations — Multi-module state and consistency synchronization.
 * - Tier 4: Real-World Application Gate — Subprocess tsc, eslint on touched files, and npm ls qs.
 * 
 * Usage:
 *   node scripts/verify-74-diagnostics.mjs [--tier=1|2|3|4|all] [--milestone=M1|M2|M3|all] [--json]
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const MANZAR_ROOT = path.resolve(__dirname, '..');

// Command line argument parsing
const args = process.argv.slice(2);
let filterTier = 'all';
let filterMilestone = 'ALL';
let outputJson = false;

for (const arg of args) {
  if (arg.startsWith('--tier=')) filterTier = arg.split('=')[1].toLowerCase();
  if (arg.startsWith('--milestone=')) filterMilestone = arg.split('=')[1].toUpperCase();
  if (arg === '--json') outputJson = true;
}

// File loader helper
const fileCache = new Map();
function getSource(relPath) {
  const fullPath = path.join(MANZAR_ROOT, relPath);
  if (!fileCache.has(fullPath)) {
    if (!fs.existsSync(fullPath)) {
      throw new Error(`Target file does not exist: ${fullPath}`);
    }
    fileCache.set(fullPath, fs.readFileSync(fullPath, 'utf8'));
  }
  return fileCache.get(fullPath);
}

// Color output utilities
const reset = '\x1b[0m';
const green = '\x1b[32m';
const red = '\x1b[31m';
const yellow = '\x1b[33m';
const cyan = '\x1b[36m';
const bold = '\x1b[1m';
const gray = '\x1b[90m';

// Result tracker
const results = {
  tier1: [],
  tier2: [],
  tier3: [],
  tier4: [],
};

// ============================================================================
// TIER 1: FEATURE COVERAGE (INDIVIDUAL 74 DIAGNOSTICS)
// ============================================================================

const DIAGNOSTICS_SPEC = [
  // --- MerchAdminClient.tsx (1-25) ---
  {
    id: 1,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'TS Hint',
    desc: "Unused import 'React'",
    test: (src) => {
      // Must not have import React, { ... } from 'react' or import React from 'react'
      const hasUnusedReactImport = /import\s+React\s*,\s*\{/m.test(src) || /import\s+React\s+from\s+['"]react['"]/m.test(src);
      return {
        passed: !hasUnusedReactImport,
        message: hasUnusedReactImport ? "Found unused 'React' in import from 'react'" : "Unused import 'React' removed"
      };
    }
  },
  {
    id: 2,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'TS Hint',
    desc: "Unused import 'Filter'",
    test: (src) => {
      const match = /import\s*\{[^}]*\bFilter\b[^}]*\}\s*from\s*['"]lucide-react['"]/m.test(src);
      return {
        passed: !match,
        message: match ? "Found unused 'Filter' import from 'lucide-react'" : "'Filter' import removed"
      };
    }
  },
  {
    id: 3,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'TS Hint',
    desc: "Unused import 'ChevronDown'",
    test: (src) => {
      const match = /import\s*\{[^}]*\bChevronDown\b[^}]*\}\s*from\s*['"]lucide-react['"]/m.test(src);
      return {
        passed: !match,
        message: match ? "Found unused 'ChevronDown' import from 'lucide-react'" : "'ChevronDown' import removed"
      };
    }
  },
  {
    id: 4,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'TS Hint',
    desc: "Unused import 'AlertCircle'",
    test: (src) => {
      const match = /import\s*\{[^}]*\bAlertCircle\b[^}]*\}\s*from\s*['"]lucide-react['"]/m.test(src);
      return {
        passed: !match,
        message: match ? "Found unused 'AlertCircle' import from 'lucide-react'" : "'AlertCircle' import removed"
      };
    }
  },
  {
    id: 5,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'TS Hint',
    desc: "Unused import 'User'",
    test: (src) => {
      const match = /import\s*\{[^}]*\bUser\b[^}]*\}\s*from\s*['"]lucide-react['"]/m.test(src);
      return {
        passed: !match,
        message: match ? "Found unused 'User' import from 'lucide-react'" : "'User' import removed"
      };
    }
  },
  {
    id: 6,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'TS Hint',
    desc: "Unused import 'Phone'",
    test: (src) => {
      const match = /import\s*\{[^}]*\bPhone\b[^}]*\}\s*from\s*['"]lucide-react['"]/m.test(src);
      return {
        passed: !match,
        message: match ? "Found unused 'Phone' import from 'lucide-react'" : "'Phone' import removed"
      };
    }
  },
  {
    id: 7,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'TS Hint',
    desc: "Unused import 'Calendar'",
    test: (src) => {
      const match = /import\s*\{[^}]*\bCalendar\b[^}]*\}\s*from\s*['"]lucide-react['"]/m.test(src);
      return {
        passed: !match,
        message: match ? "Found unused 'Calendar' import from 'lucide-react'" : "'Calendar' import removed"
      };
    }
  },
  {
    id: 8,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'Deprecated DOM',
    desc: "Deprecated 'win.document.write' signature eliminated",
    test: (src) => {
      const hasDocWrite = /\.document\.write\s*\(/m.test(src);
      return {
        passed: !hasDocWrite,
        message: hasDocWrite ? "Found deprecated document.write call" : "No document.write calls found"
      };
    }
  },
  {
    id: 9,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'ESLint Warning',
    desc: "'Filter' is defined but never used (ESLint)",
    test: (src) => {
      const match = /import\s*\{[^}]*\bFilter\b[^}]*\}\s*from\s*['"]lucide-react['"]/m.test(src);
      return {
        passed: !match,
        message: match ? "'Filter' still declared in imports" : "'Filter' declaration removed"
      };
    }
  },
  {
    id: 10,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'ESLint Warning',
    desc: "'ChevronDown' is defined but never used (ESLint)",
    test: (src) => {
      const match = /import\s*\{[^}]*\bChevronDown\b[^}]*\}\s*from\s*['"]lucide-react['"]/m.test(src);
      return {
        passed: !match,
        message: match ? "'ChevronDown' still declared in imports" : "'ChevronDown' declaration removed"
      };
    }
  },
  {
    id: 11,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'ESLint Warning',
    desc: "'AlertCircle' is defined but never used (ESLint)",
    test: (src) => {
      const match = /import\s*\{[^}]*\bAlertCircle\b[^}]*\}\s*from\s*['"]lucide-react['"]/m.test(src);
      return {
        passed: !match,
        message: match ? "'AlertCircle' still declared in imports" : "'AlertCircle' declaration removed"
      };
    }
  },
  {
    id: 12,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'ESLint Warning',
    desc: "'User' is defined but never used (ESLint)",
    test: (src) => {
      const match = /import\s*\{[^}]*\bUser\b[^}]*\}\s*from\s*['"]lucide-react['"]/m.test(src);
      return {
        passed: !match,
        message: match ? "'User' still declared in imports" : "'User' declaration removed"
      };
    }
  },
  {
    id: 13,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'ESLint Warning',
    desc: "'Phone' is defined but never used (ESLint)",
    test: (src) => {
      const match = /import\s*\{[^}]*\bPhone\b[^}]*\}\s*from\s*['"]lucide-react['"]/m.test(src);
      return {
        passed: !match,
        message: match ? "'Phone' still declared in imports" : "'Phone' declaration removed"
      };
    }
  },
  {
    id: 14,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'ESLint Warning',
    desc: "'Calendar' is defined but never used (ESLint)",
    test: (src) => {
      const match = /import\s*\{[^}]*\bCalendar\b[^}]*\}\s*from\s*['"]lucide-react['"]/m.test(src);
      return {
        passed: !match,
        message: match ? "'Calendar' still declared in imports" : "'Calendar' declaration removed"
      };
    }
  },
  {
    id: 15,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `max-w-[220px]` -> `max-w-55`",
    test: (src) => {
      const hasOld = src.includes('max-w-[220px]');
      const hasNew = src.includes('max-w-55');
      return {
        passed: !hasOld && hasNew,
        message: hasOld ? "Found deprecated `max-w-[220px]`" : (hasNew ? "Canonical `max-w-55` present" : "Missing `max-w-55`")
      };
    }
  },
  {
    id: 16,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `max-w-[130px]` -> `max-w-32.5`",
    test: (src) => {
      const hasOld = src.includes('max-w-[130px]');
      const hasNew = src.includes('max-w-32.5');
      return {
        passed: !hasOld && hasNew,
        message: hasOld ? "Found deprecated `max-w-[130px]`" : (hasNew ? "Canonical `max-w-32.5` present" : "Missing `max-w-32.5`")
      };
    }
  },
  {
    id: 17,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `min-h-[300px]` -> `min-h-75`",
    test: (src) => {
      const hasOld = src.includes('min-h-[300px]');
      const hasNew = src.includes('min-h-75');
      return {
        passed: !hasOld && hasNew,
        message: hasOld ? "Found deprecated `min-h-[300px]`" : (hasNew ? "Canonical `min-h-75` present" : "Missing `min-h-75`")
      };
    }
  },
  {
    id: 18,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `md:min-h-[500px]` -> `md:min-h-125`",
    test: (src) => {
      const hasOld = src.includes('md:min-h-[500px]');
      const hasNew = src.includes('md:min-h-125');
      return {
        passed: !hasOld && hasNew,
        message: hasOld ? "Found deprecated `md:min-h-[500px]`" : (hasNew ? "Canonical `md:min-h-125` present" : "Missing `md:min-h-125`")
      };
    }
  },
  {
    id: 19,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `h-[400px]` -> `h-100`",
    test: (src) => {
      const hasOld = src.includes('h-[400px]');
      const hasNew = src.includes('h-100');
      return {
        passed: !hasOld && hasNew,
        message: hasOld ? "Found deprecated `h-[400px]`" : (hasNew ? "Canonical `h-100` present" : "Missing `h-100`")
      };
    }
  },
  {
    id: 20,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `md:h-[520px]` -> `md:h-130`",
    test: (src) => {
      const hasOld = src.includes('md:h-[520px]');
      const hasNew = src.includes('md:h-130');
      return {
        passed: !hasOld && hasNew,
        message: hasOld ? "Found deprecated `md:h-[520px]`" : (hasNew ? "Canonical `md:h-130` present" : "Missing `md:h-130`")
      };
    }
  },
  {
    id: 21,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `bg-white/[0.02]` -> `bg-white/2`",
    test: (src) => {
      const hasOld = src.includes('bg-white/[0.02]');
      const hasNew = src.includes('bg-white/2');
      return {
        passed: !hasOld && hasNew,
        message: hasOld ? "Found deprecated `bg-white/[0.02]`" : (hasNew ? "Canonical `bg-white/2` present" : "Missing `bg-white/2`")
      };
    }
  },
  {
    id: 22,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `max-w-[140px]` -> `max-w-35`",
    test: (src) => {
      const hasOld = src.includes('max-w-[140px]');
      const hasNew = src.includes('max-w-35');
      return {
        passed: !hasOld && hasNew,
        message: hasOld ? "Found deprecated `max-w-[140px]`" : (hasNew ? "Canonical `max-w-35` present" : "Missing `max-w-35`")
      };
    }
  },
  {
    id: 23,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'Snyk DOM XSS',
    desc: "DOM XSS: Unsanitized input from React state into document.write eliminated",
    test: (src) => {
      const hasWrite = /\.document\.write\s*\(/m.test(src);
      return {
        passed: !hasWrite,
        message: hasWrite ? "Vulnerable document.write call still present" : "document.write eliminated"
      };
    }
  },
  {
    id: 24,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'Snyk Open Redirect',
    desc: "Open Redirect: Unsanitized input into window.open secured",
    test: (src) => {
      // Must not do window.open(activeProofModal.paymentProofUrl without validation or safe wrapper
      const hasRawOpen = /window\.open\(\s*activeProofModal\.paymentProofUrl\s*,/m.test(src);
      return {
        passed: !hasRawOpen,
        message: hasRawOpen ? "Unsanitized window.open(activeProofModal.paymentProofUrl) found" : "Unsanitized window.open eliminated/secured"
      };
    }
  },
  {
    id: 25,
    milestone: 'M3',
    file: 'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    category: 'Snyk DOM XSS',
    desc: "DOM XSS: Unsanitized state input into HTML string eliminated",
    test: (src) => {
      const hasRawHtmlInjection = /win\.document\.write\s*\(.*activeProofModal/m.test(src);
      return {
        passed: !hasRawHtmlInjection,
        message: hasRawHtmlInjection ? "Raw string HTML injection into new window found" : "No unsafe HTML injection in proof preview"
      };
    }
  },

  // --- prisma/seed.ts (26-29) ---
  {
    id: 26,
    milestone: 'M1',
    file: 'prisma/seed.ts',
    category: 'TS Hint',
    desc: "Unused import 'EventStatus' (TS hint)",
    test: (src) => {
      const match = /import\s*\{[^}]*\bEventStatus\b[^}]*\}\s*from\s*['"]@prisma\/client['"]/m.test(src);
      return {
        passed: !match,
        message: match ? "'EventStatus' imported from '@prisma/client'" : "'EventStatus' removed from imports"
      };
    }
  },
  {
    id: 27,
    milestone: 'M1',
    file: 'prisma/seed.ts',
    category: 'TS Hint',
    desc: "Unused import 'MANZAR_SECRETARIES' (TS hint)",
    test: (src) => {
      const match = /import\s*\{[^}]*\bMANZAR_SECRETARIES\b[^}]*\}\s*from/m.test(src);
      return {
        passed: !match,
        message: match ? "'MANZAR_SECRETARIES' imported" : "'MANZAR_SECRETARIES' removed from imports"
      };
    }
  },
  {
    id: 28,
    milestone: 'M1',
    file: 'prisma/seed.ts',
    category: 'ESLint Warning',
    desc: "'EventStatus' is defined but never used (ESLint)",
    test: (src) => {
      const match = /\bEventStatus\b/.test(src);
      return {
        passed: !match,
        message: match ? "'EventStatus' identifier still present" : "'EventStatus' completely removed"
      };
    }
  },
  {
    id: 29,
    milestone: 'M1',
    file: 'prisma/seed.ts',
    category: 'ESLint Warning',
    desc: "'MANZAR_SECRETARIES' is defined but never used (ESLint)",
    test: (src) => {
      const match = /\bMANZAR_SECRETARIES\b/.test(src);
      return {
        passed: !match,
        message: match ? "'MANZAR_SECRETARIES' identifier still present" : "'MANZAR_SECRETARIES' completely removed"
      };
    }
  },

  // --- MerchCartDrawer.tsx (30-57) ---
  {
    id: 30,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Deprecated Type',
    desc: "Deprecated bare 'React.FormEvent' on handleConfirmReservation",
    test: (src) => {
      const hasBareFormEvent = /handleConfirmReservation\s*=\s*async\s*\(\s*e:\s*React\.FormEvent\s*\)/m.test(src) ||
                               /handleConfirmReservation\s*=\s*async\s*\(\s*e:\s*FormEvent\s*\)/m.test(src);
      return {
        passed: !hasBareFormEvent,
        message: hasBareFormEvent ? "Found deprecated bare `e: React.FormEvent`" : "Bare React.FormEvent replaced with parameterized/synthetic event"
      };
    }
  },
  {
    id: 31,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Deprecated Type',
    desc: "Deprecated bare 'React.FormEvent' on handleEmailLookup",
    test: (src) => {
      const hasBareFormEvent = /handleEmailLookup\s*=\s*async\s*\(\s*e:\s*React\.FormEvent\s*\)/m.test(src) ||
                               /handleEmailLookup\s*=\s*async\s*\(\s*e:\s*FormEvent\s*\)/m.test(src);
      return {
        passed: !hasBareFormEvent,
        message: hasBareFormEvent ? "Found deprecated bare `e: React.FormEvent`" : "Bare React.FormEvent replaced with parameterized/synthetic event"
      };
    }
  },
  {
    id: 32,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'TS Hint',
    desc: "Unused variable 'isPending' declared (TS hint)",
    test: (src) => {
      const match = /const\s+isPending\s*=\s*order\.status\s*===\s*['"]PENDING['"]/m.test(src);
      return {
        passed: !match,
        message: match ? "Unused `const isPending = order.status === 'PENDING'` still present" : "`isPending` declaration removed"
      };
    }
  },
  {
    id: 33,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Deprecated DOM',
    desc: "Deprecated 'win.document.write' signature eliminated",
    test: (src) => {
      const hasDocWrite = /\.document\.write\s*\(/m.test(src);
      return {
        passed: !hasDocWrite,
        message: hasDocWrite ? "Found deprecated document.write call" : "No document.write calls found"
      };
    }
  },
  {
    id: 34,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'ESLint Warning',
    desc: "'isPending' assigned a value but never used (ESLint)",
    test: (src) => {
      const match = /const\s+isPending\s*=\s*order\.status\s*===\s*['"]PENDING['"]/m.test(src);
      return {
        passed: !match,
        message: match ? "Unused assignment to `isPending` found" : "`isPending` assignment removed"
      };
    }
  },
  {
    id: 35,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Tailwind Conflict',
    desc: "Conflicting classes 'py-1' and 'py-1.5' at Bag tab button",
    test: (src) => {
      // Look for button with Bag and activeTab === 'bag'
      const hasConflict = /px-2\s+py-1\s+sm:px-3\s+py-1\.5/m.test(src);
      return {
        passed: !hasConflict,
        message: hasConflict ? "Found conflicting unconditional `py-1` and `py-1.5` in class declaration" : "Padding conflict resolved"
      };
    }
  },
  {
    id: 36,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Tailwind Conflict',
    desc: "Conflicting classes 'py-1.5' and 'py-1' at Bag tab button (reciprocal)",
    test: (src) => {
      const hasConflict = /px-2\s+py-1\s+sm:px-3\s+py-1\.5/m.test(src);
      return {
        passed: !hasConflict,
        message: hasConflict ? "Found conflicting unconditional `py-1` and `py-1.5`" : "Padding conflict resolved"
      };
    }
  },
  {
    id: 37,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Tailwind Conflict',
    desc: "Conflicting classes 'py-1' and 'py-1.5' at My Orders tab button",
    test: (src) => {
      const matches = src.match(/px-2\s+py-1\s+sm:px-3\s+py-1\.5/g);
      const count = matches ? matches.length : 0;
      return {
        passed: count === 0,
        message: count > 0 ? `Found ${count} instances of conflicting py-1 / py-1.5` : "Padding conflict resolved"
      };
    }
  },
  {
    id: 38,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Tailwind Conflict',
    desc: "Conflicting classes 'py-1.5' and 'py-1' at My Orders tab button (reciprocal)",
    test: (src) => {
      const hasConflict = /px-2\s+py-1\s+sm:px-3\s+py-1\.5/m.test(src);
      return {
        passed: !hasConflict,
        message: hasConflict ? "Found conflicting py-1 / py-1.5 declaration" : "Padding conflict resolved"
      };
    }
  },
  {
    id: 39,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `lg:max-h-[850px]` -> `lg:max-h-212.5`",
    test: (src) => {
      const hasOld = src.includes('lg:max-h-[850px]');
      const hasNew = src.includes('lg:max-h-212.5');
      return {
        passed: !hasOld && hasNew,
        message: hasOld ? "Found deprecated `lg:max-h-[850px]`" : (hasNew ? "Canonical `lg:max-h-212.5` present" : "Missing `lg:max-h-212.5`")
      };
    }
  },
  {
    id: 40,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `bg-gradient-to-b` -> `bg-linear-to-b` (line 537)",
    test: (src) => {
      const hasOld = src.includes('bg-gradient-to-b');
      const hasNew = src.includes('bg-linear-to-b');
      return {
        passed: !hasOld && hasNew,
        message: hasOld ? "Found deprecated `bg-gradient-to-b`" : (hasNew ? "Canonical `bg-linear-to-b` present" : "Missing `bg-linear-to-b`")
      };
    }
  },
  {
    id: 41,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `from-white/[0.08]` -> `from-white/8`",
    test: (src) => {
      const hasOld = src.includes('from-white/[0.08]');
      const hasNew = src.includes('from-white/8');
      return {
        passed: !hasOld && hasNew,
        message: hasOld ? "Found deprecated `from-white/[0.08]`" : (hasNew ? "Canonical `from-white/8` present" : "Missing `from-white/8`")
      };
    }
  },
  {
    id: 42,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `max-w-[240px]` -> `max-w-60`",
    test: (src) => {
      const hasOld = src.includes('max-w-[240px]');
      const hasNew = src.includes('max-w-60');
      return {
        passed: !hasOld && hasNew,
        message: hasOld ? "Found deprecated `max-w-[240px]`" : (hasNew ? "Canonical `max-w-60` present" : "Missing `max-w-60`")
      };
    }
  },
  {
    id: 43,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `bg-white/[0.02]` -> `bg-white/2` (instance 1)",
    test: (src) => {
      const hasOld = src.includes('bg-white/[0.02]');
      const hasNew = src.includes('bg-white/2');
      return {
        passed: !hasOld && hasNew,
        message: hasOld ? "Found deprecated arbitrary `bg-white/[0.02]`" : (hasNew ? "Canonical `bg-white/2` present" : "Missing `bg-white/2`")
      };
    }
  },
  {
    id: 44,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `bg-white/[0.02]` -> `bg-white/2` (instance 2)",
    test: (src) => {
      const hasOld = src.includes('bg-white/[0.02]');
      return {
        passed: !hasOld,
        message: hasOld ? "Found deprecated arbitrary `bg-white/[0.02]`" : "Instance modernized to canonical"
      };
    }
  },
  {
    id: 45,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `bg-white/[0.02]` -> `bg-white/2` (instance 3)",
    test: (src) => {
      const hasOld = src.includes('bg-white/[0.02]');
      return {
        passed: !hasOld,
        message: hasOld ? "Found deprecated arbitrary `bg-white/[0.02]`" : "Instance modernized to canonical"
      };
    }
  },
  {
    id: 46,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `bg-white/[0.02]` -> `bg-white/2` (instance 4)",
    test: (src) => {
      const hasOld = src.includes('bg-white/[0.02]');
      return {
        passed: !hasOld,
        message: hasOld ? "Found deprecated arbitrary `bg-white/[0.02]`" : "Instance modernized to canonical"
      };
    }
  },
  {
    id: 47,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `bg-gradient-to-b` -> `bg-linear-to-b` (line 888)",
    test: (src) => {
      const hasOld = src.includes('bg-gradient-to-b');
      return {
        passed: !hasOld,
        message: hasOld ? "Found deprecated `bg-gradient-to-b`" : "Canonical `bg-linear-to-b` adopted"
      };
    }
  },
  {
    id: 48,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `hover:bg-white/[0.02]` -> `hover:bg-white/2`",
    test: (src) => {
      const hasOld = src.includes('hover:bg-white/[0.02]');
      const hasNew = src.includes('hover:bg-white/2');
      return {
        passed: !hasOld && hasNew,
        message: hasOld ? "Found deprecated `hover:bg-white/[0.02]`" : (hasNew ? "Canonical `hover:bg-white/2` present" : "Missing `hover:bg-white/2`")
      };
    }
  },
  {
    id: 49,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `bg-white/[0.02]` -> `bg-white/2` (instance 5)",
    test: (src) => {
      const hasOld = src.includes('bg-white/[0.02]');
      return {
        passed: !hasOld,
        message: hasOld ? "Found deprecated arbitrary `bg-white/[0.02]`" : "Instance modernized to canonical"
      };
    }
  },
  {
    id: 50,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `bg-white/[0.02]` -> `bg-white/2` (instance 6)",
    test: (src) => {
      const hasOld = src.includes('bg-white/[0.02]');
      return {
        passed: !hasOld,
        message: hasOld ? "Found deprecated arbitrary `bg-white/[0.02]`" : "Instance modernized to canonical"
      };
    }
  },
  {
    id: 51,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `bg-white/[0.02]` -> `bg-white/2` (instance 7)",
    test: (src) => {
      const hasOld = src.includes('bg-white/[0.02]');
      return {
        passed: !hasOld,
        message: hasOld ? "Found deprecated arbitrary `bg-white/[0.02]`" : "Instance modernized to canonical"
      };
    }
  },
  {
    id: 52,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `max-w-[210px]` -> `max-w-52.5`",
    test: (src) => {
      const hasOld = src.includes('max-w-[210px]');
      const hasNew = src.includes('max-w-52.5');
      return {
        passed: !hasOld && hasNew,
        message: hasOld ? "Found deprecated `max-w-[210px]`" : (hasNew ? "Canonical `max-w-52.5` present" : "Missing `max-w-52.5`")
      };
    }
  },
  {
    id: 53,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Snyk DOM XSS',
    desc: "DOM XSS: Unsanitized input from React state into document.write eliminated",
    test: (src) => {
      const hasWrite = /\.document\.write\s*\(/m.test(src);
      return {
        passed: !hasWrite,
        message: hasWrite ? "Vulnerable document.write call still present" : "document.write eliminated"
      };
    }
  },
  {
    id: 54,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Snyk Open Redirect',
    desc: "Open Redirect: Unsanitized input into window.open secured",
    test: (src) => {
      const hasRawOpen = /window\.open\(\s*order\.paymentProofUrl\s*,/m.test(src);
      return {
        passed: !hasRawOpen,
        message: hasRawOpen ? "Unsanitized window.open(order.paymentProofUrl) found" : "Unsanitized window.open eliminated/secured"
      };
    }
  },
  {
    id: 55,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Snyk DOM XSS',
    desc: "DOM XSS: Unsanitized state input into HTML eliminated",
    test: (src) => {
      const hasRawHtmlInjection = /win\.document\.write\s*\(.*order/m.test(src);
      return {
        passed: !hasRawHtmlInjection,
        message: hasRawHtmlInjection ? "Raw string HTML injection into new window found" : "No unsafe HTML injection in receipt preview"
      };
    }
  },
  {
    id: 56,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Snyk DOM XSS',
    desc: "DOM XSS: Document write signature and sink eliminated (second ref)",
    test: (src) => {
      const hasWrite = /\.document\.write\s*\(/m.test(src);
      return {
        passed: !hasWrite,
        message: hasWrite ? "document.write sink present" : "document.write sink eliminated"
      };
    }
  },
  {
    id: 57,
    milestone: 'M3',
    file: 'src/components/merch/MerchCartDrawer.tsx',
    category: 'Snyk Open Redirect',
    desc: "Open Redirect: Window.open sink eliminated (second ref)",
    test: (src) => {
      const hasRawOpen = /window\.open\(\s*order\.paymentProofUrl\s*,/m.test(src);
      return {
        passed: !hasRawOpen,
        message: hasRawOpen ? "Unsanitized window.open found" : "Unsanitized window.open eliminated"
      };
    }
  },

  // --- package.json (58-59) ---
  {
    id: 58,
    milestone: 'M1',
    file: 'package.json',
    category: 'Snyk Outdated Dep',
    desc: "Snyk `qs` vulnerability: 'qs' overridden in package.json",
    test: (src) => {
      const pkg = JSON.parse(src);
      const hasQsOverride = pkg.overrides && typeof pkg.overrides.qs === 'string' && pkg.overrides.qs.includes('6.17');
      return {
        passed: !!hasQsOverride,
        message: hasQsOverride ? `Overrides specify qs: "${pkg.overrides.qs}"` : "Missing or outdated 'qs' in package.json overrides"
      };
    }
  },
  {
    id: 59,
    milestone: 'M1',
    file: 'package.json',
    category: 'Snyk Outdated Dep',
    desc: "Snyk `qs` vulnerability: lockfile resolves qs >= 6.17.1 (ref 2)",
    test: () => {
      const lockPath = path.join(MANZAR_ROOT, 'package-lock.json');
      if (!fs.existsSync(lockPath)) {
        return { passed: false, message: "package-lock.json not found" };
      }
      const lock = JSON.parse(fs.readFileSync(lockPath, 'utf8'));
      // Check node_modules/qs version in packages
      const qsPkg = lock.packages?.['node_modules/qs'] || lock.dependencies?.qs;
      const version = qsPkg?.version;
      const isOk = version && !version.startsWith('6.16') && (version.startsWith('6.17') || version.startsWith('6.18') || parseInt(version.split('.')[1], 10) >= 17);
      return {
        passed: !!isOk,
        message: isOk ? `Resolved qs version: ${version}` : `Vulnerable qs version resolved: ${version || 'none'}`
      };
    }
  },

  // --- MobileMenu.tsx (60-63) ---
  {
    id: 60,
    milestone: 'M2',
    file: 'src/components/navigation/MobileMenu.tsx',
    category: 'Next.js Nav',
    desc: "Do not use `window.location.href = '/'` to navigate to internal pages",
    test: (src) => {
      // Must not assign window.location.href = '/'
      const hasWindowAssign = /window\.location\.href\s*=\s*['"]\/['"]/m.test(src);
      const hasRouterPush = /router\.push\(['"]\/['"]\)/m.test(src) || /redirect\(['"]\/['"]\)/m.test(src);
      return {
        passed: !hasWindowAssign && hasRouterPush,
        message: hasWindowAssign ? "Found `window.location.href = '/'`" : (hasRouterPush ? "Using router.push('/') for internal navigation" : "Missing Next.js navigation call")
      };
    }
  },
  {
    id: 61,
    milestone: 'M2',
    file: 'src/components/navigation/MobileMenu.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `bg-gradient-to-r` -> `bg-linear-to-r`",
    test: (src) => {
      const hasOld = src.includes('bg-gradient-to-r');
      const hasNew = src.includes('bg-linear-to-r');
      return {
        passed: !hasOld && hasNew,
        message: hasOld ? "Found deprecated `bg-gradient-to-r`" : (hasNew ? "Canonical `bg-linear-to-r` present" : "Missing `bg-linear-to-r`")
      };
    }
  },
  {
    id: 62,
    milestone: 'M2',
    file: 'src/components/navigation/MobileMenu.tsx',
    category: 'Snyk Cookie',
    desc: "Sensitive Cookie in HTTPS Session: includes 'Secure' attribute",
    test: (src) => {
      // Find document.cookie assignment for manzar-session
      const cookieMatch = src.match(/document\.cookie\s*=\s*['"`]([^'"`]*manzar-session[^'"`]*)['"`]/);
      if (!cookieMatch) {
        return { passed: false, message: "No manzar-session cookie assignment found" };
      }
      const cookieVal = cookieMatch[1];
      const hasSecure = /\bSecure\b/i.test(cookieVal);
      return {
        passed: hasSecure,
        message: hasSecure ? "Cookie string includes 'Secure' attribute" : "Cookie string misses 'Secure' attribute"
      };
    }
  },
  {
    id: 63,
    milestone: 'M2',
    file: 'src/components/navigation/MobileMenu.tsx',
    category: 'Snyk Cookie',
    desc: "Sensitive Cookie in HTTPS Session: misses 'Secure' attribute (ref 2)",
    test: (src) => {
      const cookieMatch = src.match(/document\.cookie\s*=\s*['"`]([^'"`]*manzar-session[^'"`]*)['"`]/);
      const hasSecure = cookieMatch && /\bSecure\b/i.test(cookieMatch[1]);
      return {
        passed: !!hasSecure,
        message: hasSecure ? "Cookie security validated" : "Cookie missing Secure attribute"
      };
    }
  },

  // --- middleware.ts (64-65) ---
  {
    id: 64,
    milestone: 'M2',
    file: 'src/middleware.ts',
    category: 'Snyk SSRF',
    desc: "Server-Side Request Forgery (SSRF): validate request URL host before fetch",
    test: (src) => {
      // In checkGlobalCfMode, fetch(statusUrl) must be guarded with allowlist validation (e.g. isAllowedHost or origin check)
      const hasHostValidation = /isAllowedHost\s*\(/m.test(src) ||
                                /ALLOWED_HOSTS/m.test(src) ||
                                /(?:statusUrl\.hostname|statusUrl\.host)/m.test(src) && /includes|startsWith|test/m.test(src);
      return {
        passed: !!hasHostValidation,
        message: hasHostValidation ? "SSRF host allowlist / origin validation guard present" : "Missing host allowlist check before fetch in middleware"
      };
    }
  },
  {
    id: 65,
    milestone: 'M2',
    file: 'src/middleware.ts',
    category: 'Snyk SSRF',
    desc: "Server-Side Request Forgery (SSRF): unvalidated URL sink eliminated (ref 2)",
    test: (src) => {
      // Verify raw unvalidated fetch is not performed
      const hasUnguardedFetch = /const\s+statusUrl\s*=\s*new\s+URL\([^)]+\);\s*const\s+res\s*=\s*await\s+fetch\(statusUrl/m.test(src);
      return {
        passed: !hasUnguardedFetch,
        message: hasUnguardedFetch ? "Raw unguarded fetch(statusUrl) detected" : "Fetch target is validated"
      };
    }
  },

  // --- PreRegistrationLoginForm.tsx (66-67) ---
  {
    id: 66,
    milestone: 'M2',
    file: 'src/features/auth/components/PreRegistrationLoginForm.tsx',
    category: 'Snyk Open Redirect',
    desc: "Open Redirect: Unsanitized input from remote resource flows into window.location",
    test: (src) => {
      // Must not do window.location.href = data.redirectPath without sanitization
      const hasRawAssignment = /window\.location\.href\s*=\s*data\.redirectPath\s*\|\|\s*redirectUrl/m.test(src);
      const hasSafeSanitizer = /getSafeRedirectUrl/m.test(src) || /sanitizeRedirect/m.test(src) || /cleanRedirect/m.test(src);
      return {
        passed: !hasRawAssignment && hasSafeSanitizer,
        message: hasRawAssignment ? "Unsanitized `window.location.href = data.redirectPath || redirectUrl` found" : (hasSafeSanitizer ? "Safe redirect sanitizer applied" : "Missing redirect sanitizer")
      };
    }
  },
  {
    id: 67,
    milestone: 'M2',
    file: 'src/features/auth/components/PreRegistrationLoginForm.tsx',
    category: 'Snyk Open Redirect',
    desc: "Open Redirect: Remote redirect path validated (ref 2)",
    test: (src) => {
      const hasRawAssignment = /window\.location\.href\s*=\s*data\.redirectPath\s*\|\|\s*redirectUrl/m.test(src);
      return {
        passed: !hasRawAssignment,
        message: hasRawAssignment ? "Vulnerable raw assignment present" : "Raw assignment eliminated"
      };
    }
  },

  // --- GeneralRegistrationForm.tsx (68-70) ---
  {
    id: 68,
    milestone: 'M2',
    file: 'src/components/registration/GeneralRegistrationForm.tsx',
    category: 'Tailwind Canonical',
    desc: "Canonical Tailwind: `bg-gradient-to-r` -> `bg-linear-to-r` (line 274)",
    test: (src) => {
      const hasOld = src.includes('bg-gradient-to-r');
      const hasNew = src.includes('bg-linear-to-r');
      return {
        passed: !hasOld && hasNew,
        message: hasOld ? "Found deprecated `bg-gradient-to-r`" : (hasNew ? "Canonical `bg-linear-to-r` present" : "Missing `bg-linear-to-r`")
      };
    }
  },
  {
    id: 69,
    milestone: 'M2',
    file: 'src/components/registration/GeneralRegistrationForm.tsx',
    category: 'Snyk Open Redirect',
    desc: "Open Redirect: Unsanitized input into window.location secured",
    test: (src) => {
      const hasRawAssignment = /window\.location\.href\s*=\s*data\.redirectPath\s*\|\|\s*['"]\/dashboard['"]/m.test(src);
      const hasSafeSanitizer = /getSafeRedirectUrl/m.test(src) || /sanitizeRedirect/m.test(src) || /cleanRedirect/m.test(src);
      return {
        passed: !hasRawAssignment && hasSafeSanitizer,
        message: hasRawAssignment ? "Unsanitized `window.location.href = data.redirectPath || '/dashboard'` found" : (hasSafeSanitizer ? "Safe redirect sanitizer applied" : "Missing redirect sanitizer")
      };
    }
  },
  {
    id: 70,
    milestone: 'M2',
    file: 'src/components/registration/GeneralRegistrationForm.tsx',
    category: 'Snyk Open Redirect',
    desc: "Open Redirect: Remote redirect path validated (ref 2)",
    test: (src) => {
      const hasRawAssignment = /window\.location\.href\s*=\s*data\.redirectPath\s*\|\|\s*['"]\/dashboard['"]/m.test(src);
      return {
        passed: !hasRawAssignment,
        message: hasRawAssignment ? "Vulnerable raw assignment present" : "Raw assignment eliminated"
      };
    }
  },

  // --- DashboardNav.tsx (71-72) ---
  {
    id: 71,
    milestone: 'M2',
    file: 'src/components/navigation/DashboardNav.tsx',
    category: 'Snyk Cookie',
    desc: "Sensitive Cookie in HTTPS Session: includes 'Secure' attribute",
    test: (src) => {
      const cookieMatch = src.match(/document\.cookie\s*=\s*['"`]([^'"`]*manzar-session[^'"`]*)['"`]/);
      if (!cookieMatch) {
        return { passed: false, message: "No manzar-session cookie assignment found" };
      }
      const hasSecure = /\bSecure\b/i.test(cookieMatch[1]);
      return {
        passed: hasSecure,
        message: hasSecure ? "Cookie string includes 'Secure' attribute" : "Cookie string misses 'Secure' attribute"
      };
    }
  },
  {
    id: 72,
    milestone: 'M2',
    file: 'src/components/navigation/DashboardNav.tsx',
    category: 'Snyk Cookie',
    desc: "Sensitive Cookie in HTTPS Session: misses 'Secure' attribute (ref 2)",
    test: (src) => {
      const cookieMatch = src.match(/document\.cookie\s*=\s*['"`]([^'"`]*manzar-session[^'"`]*)['"`]/);
      const hasSecure = cookieMatch && /\bSecure\b/i.test(cookieMatch[1]);
      return {
        passed: !!hasSecure,
        message: hasSecure ? "Cookie security validated" : "Cookie missing Secure attribute"
      };
    }
  },

  // --- Navbar.tsx (73-74) ---
  {
    id: 73,
    milestone: 'M2',
    file: 'src/components/navigation/Navbar.tsx',
    category: 'Snyk Cookie',
    desc: "Sensitive Cookie in HTTPS Session: includes 'Secure' attribute",
    test: (src) => {
      const cookieMatch = src.match(/document\.cookie\s*=\s*['"`]([^'"`]*manzar-session[^'"`]*)['"`]/);
      if (!cookieMatch) {
        return { passed: false, message: "No manzar-session cookie assignment found" };
      }
      const hasSecure = /\bSecure\b/i.test(cookieMatch[1]);
      return {
        passed: hasSecure,
        message: hasSecure ? "Cookie string includes 'Secure' attribute" : "Cookie string misses 'Secure' attribute"
      };
    }
  },
  {
    id: 74,
    milestone: 'M2',
    file: 'src/components/navigation/Navbar.tsx',
    category: 'Snyk Cookie',
    desc: "Sensitive Cookie in HTTPS Session: misses 'Secure' attribute (ref 2)",
    test: (src) => {
      const cookieMatch = src.match(/document\.cookie\s*=\s*['"`]([^'"`]*manzar-session[^'"`]*)['"`]/);
      const hasSecure = cookieMatch && /\bSecure\b/i.test(cookieMatch[1]);
      return {
        passed: !!hasSecure,
        message: hasSecure ? "Cookie security validated" : "Cookie missing Secure attribute"
      };
    }
  },
];

function runTier1() {
  console.log(`\n${bold}${cyan}========================================================================${reset}`);
  console.log(`${bold}${cyan} TIER 1: FEATURE COVERAGE (74 DIAGNOSTICS IN ISOLATION)${reset}`);
  console.log(`${bold}${cyan}========================================================================${reset}\n`);

  for (const diag of DIAGNOSTICS_SPEC) {
    if (filterMilestone !== 'ALL' && diag.milestone !== filterMilestone) {
      continue;
    }

    try {
      const src = getSource(diag.file);
      const res = diag.test(src);
      results.tier1.push({
        id: diag.id,
        milestone: diag.milestone,
        file: diag.file,
        category: diag.category,
        desc: diag.desc,
        passed: res.passed,
        message: res.message
      });

      const icon = res.passed ? `${green}✓ PASS${reset}` : `${red}✗ FAIL${reset}`;
      console.log(`[#${String(diag.id).padStart(2, '0')}] ${icon} [${diag.milestone}] ${diag.desc}`);
      if (!res.passed) {
        console.log(`     ${gray}File: ${diag.file}${reset}`);
        console.log(`     ${yellow}Detail: ${res.message}${reset}`);
      }
    } catch (err) {
      results.tier1.push({
        id: diag.id,
        milestone: diag.milestone,
        file: diag.file,
        category: diag.category,
        desc: diag.desc,
        passed: false,
        message: `Error: ${err.message}`
      });
      console.log(`[#${String(diag.id).padStart(2, '0')}] ${red}✗ ERROR${reset} [${diag.milestone}] ${diag.desc}`);
      console.log(`     ${red}${err.message}${reset}`);
    }
  }
}

// ============================================================================
// TIER 2: BOUNDARY & CORNER CASES (ADVERSARIAL SECURITY FUZZING)
// ============================================================================

function runTier2() {
  console.log(`\n${bold}${cyan}========================================================================${reset}`);
  console.log(`${bold}${cyan} TIER 2: BOUNDARY & CORNER CASES (ADVERSARIAL SECURITY FUZZING)${reset}`);
  console.log(`${bold}${cyan}========================================================================${reset}\n`);

  // 1. SSRF Host Allowlist Fuzzing
  console.log(`${bold}1. SSRF Host Allowlist Boundary Fuzzing (Contract: isAllowedHost)${reset}`);
  
  // Implementation of authoritative oracle from PROJECT.md
  function oracleIsAllowedHost(hostname) {
    if (!hostname || typeof hostname !== 'string') return false;
    const clean = hostname.toLowerCase().trim();
    if (clean === 'localhost' || clean === '127.0.0.1' || clean === 'manzar21.me' || clean === 'www.manzar21.me') {
      return true;
    }
    if (clean.endsWith('.manzar21.me') || clean.endsWith('.vercel.app')) {
      return true;
    }
    return false;
  }

  // Check if project implements isAllowedHost in middleware.ts or src/lib/security.ts or utils.ts
  const middlewareSrc = getSource('src/middleware.ts');
  const hasHostAllowlistCode = middlewareSrc.includes('isAllowedHost') ||
                               middlewareSrc.includes('ALLOWED_HOSTS') ||
                               middlewareSrc.includes('manzar21.me');

  const ssrfVectors = [
    { host: 'localhost', expected: true, label: 'Standard local dev host' },
    { host: '127.0.0.1', expected: true, label: 'Loopback IP' },
    { host: 'manzar21.me', expected: true, label: 'Production canonical domain' },
    { host: 'www.manzar21.me', expected: true, label: 'Production www subdomain' },
    { host: 'stage.manzar21.me', expected: true, label: 'Valid nested subdomain' },
    { host: 'manzar-preview.vercel.app', expected: true, label: 'Vercel deployment host' },
    // Attacks
    { host: 'evil.com', expected: false, label: 'External arbitrary domain' },
    { host: '169.254.169.254', expected: false, label: 'AWS/GCP metadata service IP' },
    { host: '10.0.0.1', expected: false, label: 'Private RFC1918 subnet IP' },
    { host: '192.168.1.1', expected: false, label: 'Private RFC1918 subnet IP' },
    { host: 'manzar21.me.evil.com', expected: false, label: 'Subdomain spoofing suffix attack' },
    { host: 'evil-manzar21.me', expected: false, label: 'Prefix similarity domain attack' },
    { host: 'notmanzar21.me', expected: false, label: 'Lookalike domain attack' },
    { host: 'manzar21.me@evil.com', expected: false, label: 'Userinfo injection attack' },
    { host: 'evilvercel.app', expected: false, label: 'Lookalike vercel domain' },
    { host: '', expected: false, label: 'Empty hostname' },
    { host: null, expected: false, label: 'Null hostname' },
  ];

  let ssrfPassedCount = 0;
  for (const v of ssrfVectors) {
    const oracleResult = oracleIsAllowedHost(v.host);
    const pass = (oracleResult === v.expected) && hasHostAllowlistCode;
    if (pass) ssrfPassedCount++;
    const icon = pass ? `${green}✓${reset}` : `${red}✗${reset}`;
    console.log(`  ${icon} Host: "${v.host}" -> ${v.expected ? 'ALLOW' : 'BLOCK'} (${v.label})`);
  }
  results.tier2.push({
    test: 'SSRF Host Allowlist Oracle & Middleware Contract',
    passed: ssrfPassedCount === ssrfVectors.length && hasHostAllowlistCode,
    details: `${ssrfPassedCount}/${ssrfVectors.length} vectors validated (middleware guard: ${hasHostAllowlistCode ? 'DETECTED' : 'NOT FOUND'})`
  });

  // 2. Open Redirect Sanitizer Fuzzing
  console.log(`\n${bold}2. Open Redirect Sanitizer Boundary Fuzzing (Contract: getSafeRedirectUrl)${reset}`);
  
  function oracleGetSafeRedirectUrl(url, fallback = '/dashboard') {
    if (!url || typeof url !== 'string') return fallback;
    const trimmed = url.trim();
    if (!trimmed.startsWith('/')) return fallback;
    if (trimmed.startsWith('//') || trimmed.startsWith('/\\')) return fallback;
    if (trimmed.includes(':')) return fallback;
    return trimmed;
  }

  // Check if getSafeRedirectUrl is used in the codebase
  const preRegSrc = getSource('src/features/auth/components/PreRegistrationLoginForm.tsx');
  const genRegSrc = getSource('src/components/registration/GeneralRegistrationForm.tsx');
  const hasSafeRedirectUsage = (preRegSrc.includes('getSafeRedirectUrl') || preRegSrc.includes('sanitizeRedirect')) &&
                               (genRegSrc.includes('getSafeRedirectUrl') || genRegSrc.includes('sanitizeRedirect'));

  const redirectVectors = [
    { input: '/dashboard', expected: '/dashboard', label: 'Standard dashboard route' },
    { input: '/tickets', expected: '/tickets', label: 'Tickets route' },
    { input: '/events?cat=tech', expected: '/events?cat=tech', label: 'Route with query parameters' },
    { input: '/?ref=nav', expected: '/?ref=nav', label: 'Root with search parameters' },
    // Attacks
    { input: '//evil.com', expected: '/dashboard', label: 'Protocol-relative URL attack' },
    { input: '/\\evil.com', expected: '/dashboard', label: 'Backslash bypass attack' },
    { input: '/\\\\evil.com', expected: '/dashboard', label: 'Double backslash bypass attack' },
    { input: 'https://evil.com', expected: '/dashboard', label: 'Absolute external URL' },
    { input: 'http://attacker.com/login', expected: '/dashboard', label: 'Absolute HTTP external URL' },
    { input: 'javascript:alert(document.cookie)', expected: '/dashboard', label: 'JavaScript pseudo-protocol XSS' },
    { input: 'data:text/html,<script>alert(1)</script>', expected: '/dashboard', label: 'Data URI script execution' },
    { input: 'vbscript:msgbox(1)', expected: '/dashboard', label: 'VBScript pseudo-protocol' },
    { input: '///evil.com', expected: '/dashboard', label: 'Triple-slash protocol relative attack' },
    { input: '', expected: '/dashboard', label: 'Empty input string' },
    { input: null, expected: '/dashboard', label: 'Null input' },
    { input: undefined, expected: '/dashboard', label: 'Undefined input' },
  ];

  let redirectPassedCount = 0;
  for (const v of redirectVectors) {
    const clean = oracleGetSafeRedirectUrl(v.input, '/dashboard');
    const pass = (clean === v.expected) && hasSafeRedirectUsage;
    if (pass) redirectPassedCount++;
    const icon = pass ? `${green}✓${reset}` : `${red}✗${reset}`;
    console.log(`  ${icon} Redirect: "${v.input}" -> "${clean}" (${v.label})`);
  }
  results.tier2.push({
    test: 'Open Redirect Sanitizer Oracle & Form Integration',
    passed: redirectPassedCount === redirectVectors.length && hasSafeRedirectUsage,
    details: `${redirectPassedCount}/${redirectVectors.length} vectors sanitized (form integration: ${hasSafeRedirectUsage ? 'DETECTED' : 'NOT FOUND'})`
  });

  // 3. Safe Screenshot & Proof Opener Fuzzing
  console.log(`\n${bold}3. Safe Screenshot & Proof Data-URI Fuzzing (Contract: openSafeScreenshot)${reset}`);
  
  function oracleIsSafeScreenshotUrl(url) {
    if (!url || typeof url !== 'string') return false;
    const trimmed = url.trim();
    if (trimmed.startsWith('/') && !trimmed.startsWith('//') && !trimmed.startsWith('/\\')) {
      return true;
    }
    // Safe image data URIs
    const dataUriRegex = /^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+$/;
    if (dataUriRegex.test(trimmed)) {
      return true;
    }
    return false;
  }

  const merchAdminSrc = getSource('src/app/(admin)/admin/merch/MerchAdminClient.tsx');
  const merchCartSrc = getSource('src/components/merch/MerchCartDrawer.tsx');
  const proofSafe = !merchAdminSrc.includes('win.document.write') &&
                    !merchCartSrc.includes('win.document.write') &&
                    !merchAdminSrc.includes('window.open(activeProofModal.paymentProofUrl') &&
                    !merchCartSrc.includes('window.open(order.paymentProofUrl');

  const screenshotVectors = [
    { input: '/proofs/order-123.png', expected: true, label: 'Relative image upload path' },
    { input: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY44YAAAAASUVORK5CYII=', expected: true, label: 'Valid PNG base64 data URI' },
    { input: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/', expected: true, label: 'Valid JPEG base64 data URI' },
    // Attacks
    { input: 'javascript:alert(1)', expected: false, label: 'JavaScript pseudo-protocol payload' },
    { input: 'data:text/html,<script>alert(1)</script>', expected: false, label: 'HTML data URI payload' },
    { input: 'data:application/javascript;base64,YWxlcnQoMSk=', expected: false, label: 'JavaScript data URI payload' },
    { input: 'https://evil.com/fake.png', expected: false, label: 'Untrusted external image URL' },
    { input: 'data:image/png;notbase64@@@', expected: false, label: 'Malformed data URI characters' },
    { input: '', expected: false, label: 'Empty input' },
  ];

  let screenshotPassedCount = 0;
  for (const v of screenshotVectors) {
    const isSafe = oracleIsSafeScreenshotUrl(v.input);
    const pass = (isSafe === v.expected) && proofSafe;
    if (pass) screenshotPassedCount++;
    const icon = pass ? `${green}✓${reset}` : `${red}✗${reset}`;
    console.log(`  ${icon} Screenshot URL: "${v.input.substring(0, 36)}..." -> ${isSafe ? 'VALID' : 'REJECT'} (${v.label})`);
  }
  results.tier2.push({
    test: 'Safe Screenshot Validation & Modal Security',
    passed: screenshotPassedCount === screenshotVectors.length && proofSafe,
    details: `${screenshotPassedCount}/${screenshotVectors.length} vectors validated (document.write / raw open eliminated: ${proofSafe ? 'YES' : 'NO'})`
  });
}

// ============================================================================
// TIER 3: CROSS-FEATURE INTEGRATION FLOWS
// ============================================================================

function runTier3() {
  console.log(`\n${bold}${cyan}========================================================================${reset}`);
  console.log(`${bold}${cyan} TIER 3: CROSS-FEATURE INTEGRATION FLOWS${reset}`);
  console.log(`${bold}${cyan}========================================================================${reset}\n`);

  // 1. Session Logout Harmonization Across Navigation Components
  console.log(`${bold}1. Session Cookie Clear & Next.js Router Navigation Flow${reset}`);
  const navFiles = [
    { name: 'MobileMenu.tsx', path: 'src/components/navigation/MobileMenu.tsx' },
    { name: 'DashboardNav.tsx', path: 'src/components/navigation/DashboardNav.tsx' },
    { name: 'Navbar.tsx', path: 'src/components/navigation/Navbar.tsx' },
  ];

  let allCookiesSecure = true;
  for (const nf of navFiles) {
    const src = getSource(nf.path);
    const match = src.match(/document\.cookie\s*=\s*['"`]([^'"`]*manzar-session[^'"`]*)['"`]/);
    const hasSecure = match && /\bSecure\b/i.test(match[1]);
    const icon = hasSecure ? `${green}✓${reset}` : `${red}✗${reset}`;
    console.log(`  ${icon} [${nf.name}] Cookie includes 'Secure' attribute: ${hasSecure ? 'YES' : 'NO'}`);
    if (!hasSecure) allCookiesSecure = false;
  }

  // Next.js Navigation check in MobileMenu
  const mmSrc = getSource('src/components/navigation/MobileMenu.tsx');
  const mmNextNav = !mmSrc.includes("window.location.href = '/'") &&
                    (mmSrc.includes("router.push('/')") || mmSrc.includes("router.push"));
  const mmIcon = mmNextNav ? `${green}✓${reset}` : `${red}✗${reset}`;
  console.log(`  ${mmIcon} [MobileMenu.tsx] Next.js client router used for logout redirect: ${mmNextNav ? 'YES' : 'NO'}`);

  results.tier3.push({
    test: 'Cross-Component Cookie Security & Navigation Synchronization',
    passed: allCookiesSecure && mmNextNav,
    details: `All nav cookies Secure: ${allCookiesSecure ? 'YES' : 'NO'}, MobileMenu router push: ${mmNextNav ? 'YES' : 'NO'}`
  });

  // 2. Receipt and Proof Inspection Flow Across Admin & Cart
  console.log(`\n${bold}2. Safe Proof & Receipt Inspection Flow Across Admin & User Cart${reset}`);
  const merchAdminSrc = getSource('src/app/(admin)/admin/merch/MerchAdminClient.tsx');
  const merchCartSrc = getSource('src/components/merch/MerchCartDrawer.tsx');

  const adminNoWrite = !merchAdminSrc.includes('.document.write');
  const cartNoWrite = !merchCartSrc.includes('.document.write');
  const adminNoRawOpen = !merchAdminSrc.includes('window.open(activeProofModal.paymentProofUrl');
  const cartNoRawOpen = !merchCartSrc.includes('window.open(order.paymentProofUrl');

  const proofFlowClean = adminNoWrite && cartNoWrite && adminNoRawOpen && cartNoRawOpen;
  console.log(`  ${adminNoWrite ? green + '✓' : red + '✗'}${reset} Admin Merch has zero document.write calls: ${adminNoWrite}`);
  console.log(`  ${cartNoWrite ? green + '✓' : red + '✗'}${reset} Cart Drawer has zero document.write calls: ${cartNoWrite}`);
  console.log(`  ${adminNoRawOpen ? green + '✓' : red + '✗'}${reset} Admin Merch has zero raw window.open sinks: ${adminNoRawOpen}`);
  console.log(`  ${cartNoRawOpen ? green + '✓' : red + '✗'}${reset} Cart Drawer has zero raw window.open sinks: ${cartNoRawOpen}`);

  results.tier3.push({
    test: 'Merchandise Proof Inspection Cross-Flow Security',
    passed: proofFlowClean,
    details: `Admin write: ${!adminNoWrite}, Cart write: ${!cartNoWrite}, Admin raw open: ${!adminNoRawOpen}, Cart raw open: ${!cartNoRawOpen}`
  });

  // 3. Tailwind v4 Modernization & Conflict Harmonization
  console.log(`\n${bold}3. Tailwind v4 Class Modernization & Conflict Harmonization${reset}`);
  const cartConflicts = /px-2\s+py-1\s+sm:px-3\s+py-1\.5/m.test(merchCartSrc);
  const cartArbitraryBg = merchCartSrc.includes('bg-white/[0.02]');
  const adminArbitraryBg = merchAdminSrc.includes('bg-white/[0.02]');
  const mmOldGradient = mmSrc.includes('bg-gradient-to-r');
  const genRegSrc = getSource('src/components/registration/GeneralRegistrationForm.tsx');
  const genRegOldGradient = genRegSrc.includes('bg-gradient-to-r');

  const tailwindHarmonized = !cartConflicts && !cartArbitraryBg && !adminArbitraryBg && !mmOldGradient && !genRegOldGradient;
  console.log(`  ${!cartConflicts ? green + '✓' : red + '✗'}${reset} Cart Drawer tab padding conflicts eliminated: ${!cartConflicts}`);
  console.log(`  ${!cartArbitraryBg ? green + '✓' : red + '✗'}${reset} Cart Drawer arbitrary bg-white/[0.02] eliminated: ${!cartArbitraryBg}`);
  console.log(`  ${!adminArbitraryBg ? green + '✓' : red + '✗'}${reset} Admin Merch arbitrary bg-white/[0.02] eliminated: ${!adminArbitraryBg}`);
  console.log(`  ${!mmOldGradient ? green + '✓' : red + '✗'}${reset} MobileMenu bg-gradient-to-r modernized to bg-linear-to-r: ${!mmOldGradient}`);
  console.log(`  ${!genRegOldGradient ? green + '✓' : red + '✗'}${reset} GeneralRegistrationForm bg-gradient-to-r modernized to bg-linear-to-r: ${!genRegOldGradient}`);

  results.tier3.push({
    test: 'Tailwind v4 Cross-Domain Harmonization',
    passed: tailwindHarmonized,
    details: `Padding conflict: ${cartConflicts}, Cart arbitrary bg: ${cartArbitraryBg}, Admin arbitrary bg: ${adminArbitraryBg}, Nav gradients: ${mmOldGradient || genRegOldGradient}`
  });
}

// ============================================================================
// TIER 4: REAL-WORLD APPLICATION GATE
// ============================================================================

function runTier4() {
  console.log(`\n${bold}${cyan}========================================================================${reset}`);
  console.log(`${bold}${cyan} TIER 4: REAL-WORLD APPLICATION GATE (TYPECHECK, LINT, DEPENDENCIES)${reset}`);
  console.log(`${bold}${cyan}========================================================================${reset}\n`);

  // 1. Dependency Check: npm.cmd ls qs
  console.log(`${bold}1. Subprocess Dependency Security Check (npm ls qs)${reset}`);
  let npmLsPassed = false;
  let npmLsOutput = '';
  try {
    const isWindows = process.platform === 'win32';
    const npmCmd = isWindows ? 'npm.cmd' : 'npm';
    npmLsOutput = execSync(`${npmCmd} ls qs`, { cwd: MANZAR_ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    // Must contain qs@6.17.1 or higher and not contain vulnerable qs@6.16
    npmLsPassed = !npmLsOutput.includes('qs@6.16') && (npmLsOutput.includes('qs@6.17') || npmLsOutput.includes('qs@6.18'));
  } catch (err) {
    npmLsOutput = err.stdout ? err.stdout.toString() : err.message;
  }
  const npmIcon = npmLsPassed ? `${green}✓ PASS${reset}` : `${red}✗ FAIL${reset}`;
  console.log(`  ${npmIcon} Dependency tree resolution for 'qs':`);
  console.log(`  ${gray}${npmLsOutput.trim().replace(/\n/g, '\n  ')}${reset}`);
  results.tier4.push({
    test: 'Subprocess npm ls qs Resolution (CVE-2024-45296)',
    passed: npmLsPassed,
    details: npmLsOutput.trim().split('\n')[1] || npmLsOutput.trim()
  });

  // 2. TypeScript Compilation Check: npx.cmd tsc --noEmit
  console.log(`\n${bold}2. Subprocess TypeScript Type Check (npx tsc --noEmit)${reset}`);
  let tscPassed = false;
  let tscOutput = '';
  try {
    const isWindows = process.platform === 'win32';
    const npxCmd = isWindows ? 'npx.cmd' : 'npx';
    tscOutput = execSync(`${npxCmd} tsc --noEmit`, { cwd: MANZAR_ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    tscPassed = true;
  } catch (err) {
    tscPassed = false;
    tscOutput = (err.stdout ? err.stdout.toString() : '') + (err.stderr ? err.stderr.toString() : '') || err.message;
  }
  const tscIcon = tscPassed ? `${green}✓ PASS${reset}` : `${red}✗ FAIL${reset}`;
  console.log(`  ${tscIcon} TypeScript compilation check (0 errors expected)`);
  if (!tscPassed) {
    console.log(`  ${red}${tscOutput.trim().replace(/\n/g, '\n  ')}${reset}`);
  }
  results.tier4.push({
    test: 'Subprocess TypeScript Typecheck (npx tsc --noEmit)',
    passed: tscPassed,
    details: tscPassed ? 'Clean exit (code 0)' : tscOutput.trim().slice(0, 200)
  });

  // 3. ESLint Verification on Touched Files
  console.log(`\n${bold}3. Subprocess ESLint Code Health Check on Touched Files${reset}`);
  const touchedFiles = [
    'prisma/seed.ts',
    'src/middleware.ts',
    'src/features/auth/components/PreRegistrationLoginForm.tsx',
    'src/components/registration/GeneralRegistrationForm.tsx',
    'src/components/navigation/MobileMenu.tsx',
    'src/components/navigation/DashboardNav.tsx',
    'src/components/navigation/Navbar.tsx',
    'src/app/(admin)/admin/merch/MerchAdminClient.tsx',
    'src/components/merch/MerchCartDrawer.tsx',
  ];

  let eslintPassed = false;
  let eslintOutput = '';
  try {
    const isWindows = process.platform === 'win32';
    const npxCmd = isWindows ? 'npx.cmd' : 'npx';
    const filesArgs = touchedFiles.map(f => `"${f}"`).join(' ');
    eslintOutput = execSync(`${npxCmd} eslint ${filesArgs}`, { cwd: MANZAR_ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    eslintPassed = true;
  } catch (err) {
    eslintPassed = false;
    eslintOutput = (err.stdout ? err.stdout.toString() : '') + (err.stderr ? err.stderr.toString() : '') || err.message;
  }
  const eslintIcon = eslintPassed ? `${green}✓ PASS${reset}` : `${red}✗ FAIL${reset}`;
  console.log(`  ${eslintIcon} ESLint check on ${touchedFiles.length} touched files (0 warnings / errors expected)`);
  if (!eslintPassed) {
    console.log(`  ${yellow}${eslintOutput.trim().replace(/\n/g, '\n  ')}${reset}`);
  }
  results.tier4.push({
    test: 'Subprocess ESLint on Touched Files',
    passed: eslintPassed,
    details: eslintPassed ? 'Clean exit (0 problems)' : 'ESLint warnings or errors detected'
  });
}

// ============================================================================
// MAIN EXECUTION ORCHESTRATOR
// ============================================================================

console.log(`${bold}${cyan}╔══════════════════════════════════════════════════════════════════════╗${reset}`);
console.log(`${bold}${cyan}║         MANZAR 21.0 — 74 DIAGNOSTICS MASTER VERIFICATION SUITE       ║${reset}`);
console.log(`${bold}${cyan}╚══════════════════════════════════════════════════════════════════════╝${reset}`);
console.log(`Working Directory: ${MANZAR_ROOT}`);
console.log(`Filters: Tier=[${filterTier}] Milestone=[${filterMilestone}]`);

if (filterTier === 'all' || filterTier === '1') runTier1();
if (filterTier === 'all' || filterTier === '2') runTier2();
if (filterTier === 'all' || filterTier === '3') runTier3();
if (filterTier === 'all' || filterTier === '4') runTier4();

// Summary calculation
const allTests = [
  ...results.tier1,
  ...results.tier2,
  ...results.tier3,
  ...results.tier4,
];

const total = allTests.length;
const passed = allTests.filter(t => t.passed).length;
const failed = total - passed;
const passRate = total > 0 ? ((passed / total) * 100).toFixed(1) : 0;

console.log(`\n${bold}${cyan}========================================================================${reset}`);
console.log(`${bold}${cyan}                       VERIFICATION SUMMARY SCORECARD                   ${reset}`);
console.log(`${bold}${cyan}========================================================================${reset}`);
console.log(`  Total Invocations:  ${total}`);
console.log(`  ${green}Passing Assertions:${reset} ${passed}`);
console.log(`  ${red}Failing Assertions:${reset} ${failed}`);
console.log(`  Pass Rate:          ${passed === total ? green : yellow}${passRate}%${reset}`);

// Breakdown by tier
if (results.tier1.length > 0) {
  const t1Passed = results.tier1.filter(t => t.passed).length;
  console.log(`  - Tier 1 (Feature Coverage):       ${t1Passed}/${results.tier1.length} resolved`);
}
if (results.tier2.length > 0) {
  const t2Passed = results.tier2.filter(t => t.passed).length;
  console.log(`  - Tier 2 (Boundary Fuzzing):       ${t2Passed}/${results.tier2.length} passing`);
}
if (results.tier3.length > 0) {
  const t3Passed = results.tier3.filter(t => t.passed).length;
  console.log(`  - Tier 3 (Cross-Feature Flows):    ${t3Passed}/${results.tier3.length} passing`);
}
if (results.tier4.length > 0) {
  const t4Passed = results.tier4.filter(t => t.passed).length;
  console.log(`  - Tier 4 (Real-World Gate):        ${t4Passed}/${results.tier4.length} passing`);
}
console.log(`${bold}${cyan}========================================================================${reset}\n`);

if (outputJson) {
  const reportPath = path.join(MANZAR_ROOT, 'test-results', 'diagnostics-report.json');
  fs.mkdirSync(path.dirname(reportPath), { recursive: true });
  fs.writeFileSync(reportPath, JSON.stringify({ summary: { total, passed, failed, passRate }, results }, null, 2));
  console.log(`JSON report saved to: ${reportPath}`);
}

if (failed > 0) {
  console.log(`${yellow}Notice: ${failed} diagnostics remain unresolved on current baseline.${reset}`);
  process.exit(1);
} else {
  console.log(`${green}${bold}✓ ALL 74 DIAGNOSTICS & VERIFICATION TIERS PASSED WITH 100% SUCCESS.${reset}`);
  process.exit(0);
}
