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
