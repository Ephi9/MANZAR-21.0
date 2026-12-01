'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { CheckCircle2, Copy, ExternalLink, Loader2, Upload } from 'lucide-react';
import styles from './manual-payment.module.css';

interface PendingOrder { checkoutOrderId: string; orderNumber: string; amount: string; reviewState: string; reason?: string }

export function ManualPaymentOrders({ refreshKey }: { refreshKey: number }) {
  const [orders, setOrders] = useState<PendingOrder[]>([]);
  const [instructions, setInstructions] = useState<{ qrPath: string; upiId: string } | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState<string | null>(null);
  const [reload, setReload] = useState(0);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setError('');
    fetch('/api/payments/manual', { signal: controller.signal }).then(async (res) => {
      if (!res.ok) throw new Error('Unable to load pending payments.');
      const data = await res.json();
      setOrders(data.orders);
      setInstructions(data.instructions);
    }).catch((err) => { if (err.name !== 'AbortError') setError('Unable to load pending payments. Try again.'); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [refreshKey, reload]);

  async function submit(form: HTMLFormElement, order: PendingOrder) {
    setBusy(order.checkoutOrderId);
    setError('');
    try {
      const data = new FormData(form);
      data.set('checkoutOrderId', order.checkoutOrderId);
      const res = await fetch('/api/payments/manual', { method: 'POST', body: data });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || 'Upload failed.');
      setReload((value) => value + 1);
    } catch (err) { setError(err instanceof Error ? err.message : 'Upload failed.'); }
    finally { setBusy(null); }
  }

  async function copyUpi() {
    if (!instructions) return;
    try {
      await navigator.clipboard.writeText(instructions.upiId);
      setCopied(true);
    } catch { setError('Copy is unavailable. Select and copy the UPI ID shown below.'); }
  }

  return <section id="registration-payments" aria-label="Pending UPI payments" className={styles.payments}>
    {loading && <p role="status" className={styles.loading}><Loader2 size={16} className="animate-spin" /> Loading your payments…</p>}
    {error && <div role="alert" className={styles.error}>{error} <button type="button" onClick={() => setReload(value => value + 1)}>Retry</button></div>}
    {orders.map((order) => <article key={order.checkoutOrderId} className={styles.order}>
      <header className={styles.heading}>
        <div><h2>{order.reviewState === 'PROOF_SUBMITTED' ? 'Your payment is under review' : 'Complete your registration'}</h2><p>Order {order.orderNumber}</p></div>
        <div className={styles.amount}><span>Order amount</span><strong>₹{order.amount}</strong></div>
      </header>
      {order.reviewState === 'PROOF_SUBMITTED' ? <div role="status" className={styles.submitted}>
        <CheckCircle2 size={26} aria-hidden="true" /><div><h3>Proof submitted. You’re all set for now.</h3><p>The team will match your UTR and amount against the bank transaction. Your passes will appear in My passes after approval. Please don’t pay again.</p></div>
      </div> : <>
        {order.reason && <p role="alert" className={styles.error}>Previous proof rejected: {order.reason}. If you already paid, upload corrected proof below; don’t pay again.</p>}
        {instructions ? <div className={styles.paymentGrid}>
          <div className={styles.scan}>
            <h3>1. Pay the exact amount</h3>
            <div className={styles.qr}><Image src={instructions.qrPath} alt="Registration UPI payment QR code" width={208} height={208} unoptimized /></div>
            <div className={styles.upi}><span>{instructions.upiId}</span><button type="button" onClick={copyUpi} aria-label="Copy UPI ID"><Copy size={16} /></button></div>
            {copied && <p role="status">UPI ID copied.</p>}
            <a className={styles.appLink} href={`upi://pay?${new URLSearchParams({ pa: instructions.upiId, am: order.amount, cu: 'INR', tn: order.orderNumber })}`}>Open UPI app <ExternalLink size={15} /></a>
            <p>Pay ₹{order.amount}. Add <strong>{order.orderNumber}</strong> in the payment note. Already paid? Only upload your proof.</p>
          </div>
          <PaymentProofForm order={order} busy={busy !== null} submitting={busy === order.checkoutOrderId} onSubmit={submit} />
        </div> : <p className={styles.error}>Registration UPI details aren’t available. Contact the festival team before paying. Do not use an unconfirmed payment address.</p>}
      </>}
    </article>)}
  </section>;
}

function PaymentProofForm({ order, busy, submitting, onSubmit }: {
  order: PendingOrder;
  busy: boolean;
  submitting: boolean;
  onSubmit: (form: HTMLFormElement, order: PendingOrder) => Promise<void>;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  useEffect(() => {
    if (!file?.type.startsWith('image/')) { setPreview(null); return; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  return <form onSubmit={(event) => { event.preventDefault(); void onSubmit(event.currentTarget, order); }} className={styles.proof}>
    <h3>2. Share your payment proof</h3>
    <p>Use the transaction details from your UPI app.</p>
    <label>UPI transaction reference (UTR)
      <input name="transactionRef" required minLength={6} maxLength={80} placeholder="Enter the UTR / reference number" autoComplete="off" />
    </label>
    <label className={styles.upload}>
      <Upload size={22} aria-hidden="true" /><span>Payment screenshot</span><small>JPEG, PNG, WebP or PDF · up to 5 MB</small>
      <input name="proof" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" required onChange={event => {
        const selected = event.target.files?.[0] ?? null;
        event.target.setCustomValidity(selected && selected.size > 5 * 1024 * 1024 ? 'Choose a file up to 5 MB.' : '');
        setFile(selected);
      }} />
    </label>
    {preview && <Image className={styles.preview} src={preview} alt="Selected payment screenshot preview" width={320} height={180} unoptimized />}
    {file && <p className={styles.fileName}>{file.name}</p>}
    <button type="submit" disabled={busy} className={styles.submit}>{submitting ? <><Loader2 size={16} className="animate-spin" /> Submitting…</> : 'Submit proof for review'}</button>
    <p>Uploading proof does not confirm payment. Passes are issued only after verification.</p>
  </form>;
}
