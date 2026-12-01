import 'server-only';
import { PrismaClient } from '@prisma/client';
import { assertDatabaseOperation } from './policy';

function createClient() {
  return new PrismaClient({ log: ['error'] }).$extends({
    name: 'data-retention-and-local-development',
    query: {
      async $allOperations({ model, operation, args, query }) {
        assertDatabaseOperation(model, operation, process.env.DATABASE_URL, process.env.MANZAR_ALLOW_REMOTE_WRITES === 'true');
        return query(args);
      },
    },
  });
}

const globalForPrisma = globalThis as unknown as { manzarPrisma?: ReturnType<typeof createClient> };
export const prisma = globalForPrisma.manzarPrisma ?? createClient();
if (process.env.NODE_ENV !== 'production') globalForPrisma.manzarPrisma = prisma;
export default prisma;
