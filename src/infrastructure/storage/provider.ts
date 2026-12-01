import 'server-only';

/**
 * Storage Provider Interface & Adapters
 *
 * Pluggable abstraction layer for file and blob storage (e.g. merchandise payment proofs).
 *
 * Supported Backends:
 * - DatabaseInlineStorageAdapter (Current fallback: stores base64 inline in database)
 * - VercelBlobStorageAdapter (When BLOB_READ_WRITE_TOKEN is provided)
 *
 * STATUS / BLOCKER NOTICE:
 * Production migration to dedicated object storage is currently BLOCKED pending project owner
 * approval for infrastructure provider choice (AWS S3 vs Cloudflare R2 vs Vercel Blob) and budget.
 *
 * In accordance with Phase 6 / Section 8.2 of the Performance Brief:
 * - S3-compatible storage remains a future provisioning/migration task.
 * - The system defaults to DatabaseInlineStorageAdapter until credentials are provided.
 * - Zero breaking changes or unapproved paid services are introduced.
 */

export interface StorageUploadResult {
  url: string;
  key: string;
  provider: 'inline-db' | 's3' | 'vercel-blob';
  sizeBytes: number;
  mimeType: string;
}

export interface StorageProvider {
  name: string;
  upload(
    buffer: Buffer,
    fileName: string,
    mimeType: string
  ): Promise<StorageUploadResult>;
  getDownloadUrl(key: string): Promise<string>;
  delete(key: string): Promise<void>;
}

/**
 * Fallback Adapter: Stores file data as a Base64 data URI string.
 * Retains 100% backward compatibility with existing schema and database columns.
 */
export class DatabaseInlineStorageAdapter implements StorageProvider {
  name = 'inline-db';

  async upload(
    buffer: Buffer,
    fileName: string,
    mimeType: string
  ): Promise<StorageUploadResult> {
    const base64Data = buffer.toString('base64');
    const dataUri = `data:${mimeType};base64,${base64Data}`;
    const key = `inline_${Date.now()}_${fileName.replace(/[^a-zA-Z0-9.-]/g, '_')}`;

    return {
      url: dataUri,
      key,
      provider: 'inline-db',
      sizeBytes: buffer.byteLength,
      mimeType,
    };
  }

  async getDownloadUrl(key: string): Promise<string> {
    return key;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async delete(_key: string): Promise<void> {
    // In-memory/database inline data is removed via database row deletion.
  }
}

/**
 * Vercel Blob Adapter: Used when BLOB_READ_WRITE_TOKEN is configured.
 */
export class VercelBlobStorageAdapter implements StorageProvider {
  name = 'vercel-blob';
  private token: string;

  constructor(token: string) {
    this.token = token;
  }

  async upload(
    buffer: Buffer,
    fileName: string,
    mimeType: string
  ): Promise<StorageUploadResult> {
    // Uses standard fetch to Vercel Blob API without requiring heavy npm dependency
    const response = await fetch(`https://blob.vercel-storage.com/upload/${encodeURIComponent(fileName)}`, {
      method: 'POST',
      headers: {
        authorization: `Bearer ${this.token}`,
        'x-content-type': mimeType,
      },
      body: new Uint8Array(buffer),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Vercel Blob upload failed (${response.status}): ${errText}`);
    }

    const data = (await response.json()) as { url: string; pathname: string };
    return {
      url: data.url,
      key: data.pathname,
      provider: 'vercel-blob',
      sizeBytes: buffer.byteLength,
      mimeType,
    };
  }

  async getDownloadUrl(key: string): Promise<string> {
    return key;
  }

  async delete(key: string): Promise<void> {
    await fetch(`https://blob.vercel-storage.com/delete`, {
      method: 'POST',
      headers: {
        authorization: `Bearer ${this.token}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({ urls: [key] }),
    });
  }
}

/**
 * Storage Provider Factory
 * Automatically selects the appropriate storage provider based on environment variables.
 */
let cachedProvider: StorageProvider | null = null;

export function getStorageProvider(): StorageProvider {
  if (cachedProvider) return cachedProvider;

  if (process.env.NODE_ENV === 'production' && process.env.MANZAR_ALLOW_REMOTE_WRITES === 'true' && process.env.BLOB_READ_WRITE_TOKEN) {
    cachedProvider = new VercelBlobStorageAdapter(process.env.BLOB_READ_WRITE_TOKEN);
    return cachedProvider;
  }

  // Default to zero-cost inline adapter until owner selects and provisions external bucket
  cachedProvider = new DatabaseInlineStorageAdapter();
  return cachedProvider;
}
