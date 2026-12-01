const reads = new Set(['findUnique', 'findUniqueOrThrow', 'findFirst', 'findFirstOrThrow', 'findMany', 'count', 'aggregate', 'groupBy']);
const retainedModels = new Set(['User', 'Event', 'Registration', 'MerchOrder', 'Payment', 'CheckoutOrder', 'Ticket', 'Team', 'TeamMember', 'AuditLog']);

export function assertDatabaseOperation(model: string | undefined, operation: string, databaseUrl: string | undefined, allowRemoteWrites: boolean) {
  if (retainedModels.has(model ?? '') && (operation === 'delete' || operation === 'deleteMany')) {
    throw new Error(`${model} records are retained. Cancel or archive them instead of deleting.`);
  }
  if (model && reads.has(operation)) return;
  let local = false;
  try {
    const url = new URL(databaseUrl ?? '');
    local = ['postgres:', 'postgresql:'].includes(url.protocol) && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  } catch { /* Missing/invalid configuration must not enable remote writes. */ }
  if (!local && !allowRemoteWrites) {
    throw new Error('Remote database writes are disabled. Use a local PostgreSQL database for development.');
  }
}
