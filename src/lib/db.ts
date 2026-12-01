// Preserve existing imports while infrastructure owns the database connection.
export { prisma, default } from '@/infrastructure/database/client';
