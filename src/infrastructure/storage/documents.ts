import 'server-only';
import { getStorageProvider } from './provider';

export const ALLOWED_ID_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
]);

export const MAX_VERIFICATION_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateMagicBytes(buffer: Buffer, mimeType: string): boolean {
  if (buffer.byteLength < 4) return false;

  if (mimeType === 'image/jpeg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === 'image/png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (mimeType === 'image/webp') {
    return (
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  if (mimeType === 'application/pdf') {
    return buffer.subarray(0, 4).toString('ascii') === '%PDF';
  }
  return false;
}

export async function storeVerificationDocument(params: {
  buffer: Buffer;
  fileName: string;
  mimeType: string;
}) {
  const mimeType = params.mimeType.trim().toLowerCase();
  if (!ALLOWED_ID_MIME_TYPES.has(mimeType)) {
    throw new Error(
      'Unsupported document format. Please upload a valid JPEG, PNG, WEBP, or PDF file.'
    );
  }

  if (params.buffer.byteLength === 0) {
    throw new Error('Uploaded file is empty.');
  }
  if (params.buffer.byteLength > MAX_VERIFICATION_FILE_BYTES) {
    throw new Error('Uploaded document exceeds the 5 MB size limit.');
  }

  if (!validateMagicBytes(params.buffer, mimeType)) {
    throw new Error(
      'Document file signature does not match its declared format (JPEG, PNG, WEBP, or PDF).'
    );
  }

  const provider = getStorageProvider();
  const safeName = (params.fileName || 'verification-proof')
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .slice(0, 80);

  return provider.upload(params.buffer, safeName, mimeType);
}
