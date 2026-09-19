import { createSafeActionClient } from 'next-safe-action';
import { verifySession } from '@/features/auth/dal';

export const actionClient = createSafeActionClient({
  handleServerError: (e: Error) => {
    return e.message || 'An unexpected error occurred';
  },
});

export const authActionClient = actionClient
  .use(async ({ next }) => {
    const session = await verifySession();
    if (!session.isAuth || !session.userId) {
      throw new Error('Unauthorized');
    }
    return next({ ctx: { session } });
  });

export const adminActionClient = authActionClient
  .use(async ({ ctx, next }) => {
    if (ctx.session.role !== 'ADMIN') {
      throw new Error('Forbidden: Admin access required');
    }
    return next({ ctx });
  });

export const staffActionClient = authActionClient
  .use(async ({ ctx, next }) => {
    if (ctx.session.role !== 'ADMIN' && ctx.session.role !== 'COORDINATOR') {
      throw new Error('Forbidden: Staff access required');
    }
    return next({ ctx });
  });
