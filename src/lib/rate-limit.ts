/**
 * Rate Limiting Subsystem with Serverless Distributed Adapter Support
 *
 * Provides rate limiting for public endpoints (order creation, search, auth).
 *
 * Supported Adapters:
 * 1. InMemoryRateLimiter (Default / Dev fallback):
 *    In-memory Map with interval cleanup. Suitable for single-instance Node servers and local dev.
 * 2. UpstashRedisRateLimiter (Production Distributed):
 *    Uses Upstash Redis REST API for atomic multi-instance synchronization across serverless functions.
 *    Activated automatically when UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN are set.
 */

export interface RateLimitOptions {
  interval: number; // in milliseconds
  uniqueTokenPerInterval: number;
}

export interface RateLimiterAdapter {
  check(limit: number, token: string): Promise<void>;
}

/**
 * In-Memory Rate Limiter (Default Fallback)
 */
export class InMemoryRateLimiter implements RateLimiterAdapter {
  private tokenCache = new Map<string, { count: number; timestamp: number }>();
  private options: RateLimitOptions;

  constructor(options: RateLimitOptions) {
    this.options = options;
  }

  check(limit: number, token: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const now = Date.now();
      const record = this.tokenCache.get(token);

      if (!record || now - record.timestamp > this.options.interval) {
        this.tokenCache.set(token, { count: 1, timestamp: now });
        resolve();
        return;
      }

      if (record.count >= limit) {
        reject(new Error('Rate limit exceeded'));
        return;
      }

      record.count += 1;
      this.tokenCache.set(token, record);

      if (this.tokenCache.size > this.options.uniqueTokenPerInterval) {
        const oldest = now - this.options.interval;
        for (const [key, value] of this.tokenCache.entries()) {
          if (value.timestamp < oldest) {
            this.tokenCache.delete(key);
          }
        }
      }

      resolve();
    });
  }
}

/**
 * Upstash Redis Distributed Rate Limiter
 * Uses HTTP REST calls so it works across edge, node, and serverless runtimes
 * without requiring heavy native Redis driver dependencies.
 */
export class UpstashRedisRateLimiter implements RateLimiterAdapter {
  private url: string;
  private token: string;
  private intervalSeconds: number;

  constructor(url: string, token: string, intervalMs: number) {
    this.url = url.replace(/\/$/, '');
    this.token = token;
    this.intervalSeconds = Math.max(1, Math.ceil(intervalMs / 1000));
  }

  async check(limit: number, token: string): Promise<void> {
    const key = `ratelimit:${token}`;

    try {
      // Pipeline: INCR + EXPIRE (with NX to set expiry only if key has no ttl)
      const res = await fetch(`${this.url}/pipeline`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify([
          ['INCR', key],
          ['EXPIRE', key, this.intervalSeconds, 'NX'],
        ]),
      });

      if (!res.ok) {
        // Fallback gracefully to allow traffic if Redis HTTP request fails
        console.warn('Upstash rate limit request failed; allowing request through.');
        return;
      }

      const results = (await res.json()) as Array<{ result: number }>;
      const currentCount = results[0]?.result ?? 1;

      if (currentCount > limit) {
        throw new Error('Rate limit exceeded');
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.message === 'Rate limit exceeded') {
        throw err;
      }
      console.warn('Rate limit error, failing open to prevent outage:', err);
    }
  }
}

/**
 * Rate Limiter Factory
 */
export function rateLimit(options: RateLimitOptions): RateLimiterAdapter {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (process.env.NODE_ENV === 'production' && process.env.MANZAR_ALLOW_REMOTE_WRITES === 'true' && upstashUrl && upstashToken) {
    return new UpstashRedisRateLimiter(upstashUrl, upstashToken, options.interval);
  }

  return new InMemoryRateLimiter(options);
}

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = req.headers.get('x-real-ip');
  if (realIp) {
    return realIp.trim();
  }
  const cfIp = req.headers.get('cf-connecting-ip');
  if (cfIp) {
    return cfIp.trim();
  }
  return '127.0.0.1';
}

export const searchRateLimiter = rateLimit({
  interval: 60 * 1000,
  uniqueTokenPerInterval: 1000,
});

export const orderRateLimiter = rateLimit({
  interval: 60 * 1000,
  uniqueTokenPerInterval: 1000,
});

export const authRateLimiter = rateLimit({
  interval: 60 * 1000,
  uniqueTokenPerInterval: 1000,
});
