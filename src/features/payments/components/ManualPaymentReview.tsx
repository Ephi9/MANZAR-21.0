'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function ManualPaymentReview({ paymentId }: { paymentId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function review(approved: boolean) {
    const reason = approved ? undefined : window.prompt('Reason for rejecting this proof:');
    if (!approved && !reason?.trim()) return;
    if (approved && !window.confirm('Have you matched the amount and UTR against the receiving bank transaction? A screenshot alone is not confirmation.')) return;
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/admin/payments/review', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ paymentId, approved, reason }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Review failed.');
      router.refresh();
    } catch (err) { setError(err instanceof Error ? err.message : 'Review failed.'); }
    finally { setBusy(false); }
  }
  return <div className="space-y-2">
    <button disabled={busy} onClick={() => void review(true)} className="mr-3 text-emerald-400 disabled:opacity-50">Verify bank payment</button>
    <button disabled={busy} onClick={() => void review(false)} className="text-rose-400 disabled:opacity-50">Reject proof</button>
    {error && <p role="alert">{error}</p>}
  </div>;
}
