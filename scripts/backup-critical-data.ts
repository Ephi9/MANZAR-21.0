import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { loadEnvConfig } from '@next/env';
import { PrismaClient } from '@prisma/client';

// Load the app's configuration without printing credentials. Never migrate or seed.
loadEnvConfig(process.cwd());
const prisma = new PrismaClient();

async function main() {
  const snapshot = await prisma.$transaction(async (tx) => {
    await tx.$executeRawUnsafe('SET TRANSACTION READ ONLY');
    const names = await tx.$queryRaw<Array<{ table_name: string }>>`
      SELECT table_name FROM information_schema.tables
      WHERE table_schema = 'public' AND table_type = 'BASE TABLE' ORDER BY table_name
    `;
    assert(names.some((row) => row.table_name === 'Registration'), 'Registration table is missing; refusing an incomplete backup');
    assert(names.some((row) => row.table_name === 'MerchOrder'), 'MerchOrder table is missing; refusing an incomplete backup');
    const tables: Record<string, unknown[]> = {};
    for (const { table_name: name } of names) {
      // Identifiers come only from PostgreSQL's catalog and are SQL-quoted.
      const identifier = '"' + name.replaceAll('"', '""') + '"';
      const rows = await tx.$queryRawUnsafe<Array<{ row: unknown }>>(`SELECT row_to_json(t) AS row FROM public.${identifier} AS t`);
      tables[name] = rows.map((row) => row.row);
    }
    return { exportedAt: new Date().toISOString(), tables };
  }, { isolationLevel: 'RepeatableRead', timeout: 120000 });

  const outputDir = path.resolve('..', 'backups', `critical-data-${new Date().toISOString().replace(/[:.]/g, '-')}`);
  await mkdir(outputDir, { recursive: true, mode: 0o700 });
  const filename = path.join(outputDir, 'database-snapshot.json');
  const serialized = JSON.stringify(snapshot, null, 2);
  await writeFile(filename, serialized, { flag: 'wx', mode: 0o600 });
  const saved = await readFile(filename);
  assert.equal(createHash('sha256').update(saved).digest('hex'), createHash('sha256').update(serialized).digest('hex'));
  const readback = JSON.parse(saved.toString()) as typeof snapshot;
  const counts = Object.fromEntries(Object.entries(snapshot.tables).map(([name, rows]) => {
    assert.equal(readback.tables[name].length, rows.length);
    return [name, rows.length];
  }));
  await cp('prisma', path.join(outputDir, 'prisma'), { recursive: true, errorOnExist: true, force: false });
  await cp('public/uploads', path.join(outputDir, 'uploads'), { recursive: true, errorOnExist: true, force: false });
  await writeFile(path.join(outputDir, 'manifest.json'), JSON.stringify({ exportedAt: snapshot.exportedAt, counts, sha256: createHash('sha256').update(saved).digest('hex'), notes: 'Sensitive logical snapshot including password hashes, QR tokens and embedded proofs. Remote URL-referenced files are not downloaded. Not a pg_dump; validate restoration on a separate database.' }, null, 2), { flag: 'wx', mode: 0o600 });
  console.log(JSON.stringify({ outputDir, counts, verified: true }, null, 2));
}

main().catch(() => {
  console.error('Backup failed. No database records were changed. Check database connectivity and local disk access; no successful backup should be assumed.');
  process.exitCode = 1;
}).finally(() => prisma.$disconnect());
