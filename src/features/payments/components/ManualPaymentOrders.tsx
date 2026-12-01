'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

interface PendingOrder { checkoutOrderId: string; orderNumber: string; amount: string; reviewState: string; reason?: string }

export function ManualPaymentOrders({ refreshKey }: { refreshKey: number }) {
  const [orders, setOrders] = useState<PendingOrder[]>([]);
  const [instructions, setInstructions] = useState<{ qrPath: string; upiId: string } | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/payments/manual', { signal: controller.signal }).then(async (res) => {
      if (!res.ok) throw new Error('Unable to load pending payments.');
      const data = await res.json();
      setOrders(data.orders);
      setInstructions(data.instructions);
    }).catch((err) => { if (err.name !== 'AbortError') setError('Unable to load pending payments. Refresh to retry.'); });
    return () => controller.abort();
  }, [refreshKey, reload]);

  async function submit(form: HTMLFormElement, order: PendingOrder) {
    setBusy(true);
    setError('');
    try {
      const data = new FormData(form);
      data.set('checkoutOrderId', order.checkoutOrderId);
      const res = await fetch('/api/payments/manual', { method: 'POST', body: data });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || 'Upload failed.');
      setReload((value) => value + 1);
    } catch (err) { setError(err instanceof Error ? err.message : 'Upload failed.'); }
    finally { setBusy(false); }
  }

  return <section aria-label="Pending UPI payments" className="space-y-4">
    {error && <p role="alert">{error}</p>}
    {orders.map((order) => <div key={order.checkoutOrderId} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-3">
      <h2 className="font-bold">{order.orderNumber} · ₹{order.amount}</h2>
      {order.reviewState === 'PROOF_SUBMITTED' ? <p role="status">Payment proof submitted. An administrator will verify the bank transaction before issuing your tickets.</p> : <>
        {order.reason && <p role="alert">Previous proof rejected: {order.reason}</p>}
        {instructions ? <div className="space-y-2">
          <Image src={instructions.qrPath} alt="Registration UPI payment QR code" width={200} height={200} unoptimized />
          <p>Pay ₹{order.amount} to {instructions.upiId}. Include your order number in the payment note.</p>
        </div> : <p>Registration UPI payment details are not configured. Contact the festival team before paying. Do not use an unconfirmed payment address.</p>}
        <form onSubmit={(event) => { event.preventDefault(); void submit(event.currentTarget, order); }} className="space-y-3">
          <label className="block">UPI transaction reference (UTR)
            <input name="transactionRef" required minLength={6} maxLength={80} className="block rounded border p-2 bg-transparent" />
          </label>
          <label className="block">Payment screenshot (JPEG, PNG, WebP or PDF, up to 5 MB)
            <input name="proof" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" required className="block mt-2" />
          </label>
          <button type="submit" disabled={busy} className="rounded-full px-4 py-2 bg-[var(--cta-bg)] text-[var(--cta-text)] disabled:opacity-50">{busy ? 'Submitting…' : 'Submit proof for review'}</button>
        </form>
      </>}
    </div>)}
  </section>;
}
