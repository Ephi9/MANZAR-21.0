type RateLimitOptions = {
  interval: number;
  uniqueTokenPerInterval: number;
};

export function rateLimit(options: RateLimitOptions) {
  const tokenCache = new Map<string, { count: number; timestamp: number }>();
  
  return {
    check: (limit: number, token: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        const now = Date.now();
        const record = tokenCache.get(token);
        
        if (!record || now - record.timestamp > options.interval) {
          tokenCache.set(token, { count: 1, timestamp: now });
          resolve();
          return;
        }
        
        if (record.count >= limit) {
          reject(new Error('Rate limit exceeded'));
          return;
        }
        
        record.count += 1;
        tokenCache.set(token, record);
        
        if (tokenCache.size > options.uniqueTokenPerInterval) {
          const oldest = now - options.interval;
          for (const [key, value] of tokenCache.entries()) {
            if (value.timestamp < oldest) {
              tokenCache.delete(key);
            }
          }
        }
        
        resolve();
      });
    }
  };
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
