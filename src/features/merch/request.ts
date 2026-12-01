import 'server-only';
import { randomBytes } from 'node:crypto';
import { merchOrderSchema } from './schemas';
import { quoteMerchOrder } from './pricing';
import { storeVerificationDocument } from '@/infrastructure/storage/documents';
import { assertDatabaseOperation } from '@/infrastructure/database/policy';

export async function readMerchOrderRequest(request: Request) {
  const multipart = request.headers.get('content-type')?.includes('multipart/form-data');
  const form = multipart ? await request.formData() : null;
  const input = merchOrderSchema.parse(form ? JSON.parse(String(form.get('orderData') || '{}')) : await request.json());
  quoteMerchOrder(input);
  assertDatabaseOperation('MerchOrder', 'create', process.env.DATABASE_URL, process.env.MANZAR_ALLOW_REMOTE_WRITES === 'true');
  const file = form?.get('paymentScreenshot');
  let buffer: Buffer;
  let mimeType: string;
  if (file instanceof File && file.size > 0) {
    if (file.size > 5 * 1024 * 1024) throw new Error('Payment proof must be at most 5 MB.');
    buffer = Buffer.from(await file.arrayBuffer());
    mimeType = file.type;
  } else {
    const match = /^data:(image\/(?:png|jpeg|webp)|application\/pdf);base64,([A-Za-z0-9+/=]+)$/.exec(input.paymentProofBase64 ?? '');
    if (!match) throw new Error('A valid payment screenshot is required.');
    mimeType = match[1];
    buffer = Buffer.from(match[2], 'base64');
  }
  const stored = await storeVerificationDocument({ buffer, mimeType, fileName: `merch-proof-${randomBytes(16).toString('hex')}` });
  return { input, paymentProofUrl: stored.url };
}
