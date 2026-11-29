import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/admin-auth';
import {
  getMerchBackupPoolSnapshot,
  restoreMissingMerchOrdersFromBackup,
} from '@/lib/merch-backup-pool';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const session = await verifyAdminSession(request);
  if (!session) {
    return NextResponse.json(
      { error: 'Unauthorized: Admin privileges required.' },
      { status: 401 }
    );
  }

  try {
    const snapshot = await getMerchBackupPoolSnapshot();
    const shouldDownload = request.nextUrl.searchParams.get('download') === '1';

    if (shouldDownload) {
      const filename = `manzar-merch-backup-pool-${new Date().toISOString().slice(0, 10)}.json`;
      return new NextResponse(JSON.stringify(snapshot, null, 2), {
        status: 200,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Content-Disposition': `attachment; filename="${filename}"`,
          'Cache-Control': 'no-store',
        },
      });
    }

    return NextResponse.json(snapshot);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to load backup pool.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = await verifyAdminSession(request);
  if (!session) {
    return NextResponse.json(
      { error: 'Unauthorized: Admin privileges required.' },
      { status: 401 }
    );
  }

  try {
    const result = await restoreMissingMerchOrdersFromBackup();
    return NextResponse.json({ success: true, ...result });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to restore from backup pool.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
