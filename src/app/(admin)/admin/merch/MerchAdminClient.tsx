"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShoppingBag,
  CreditCard,
  Search,
  CheckCircle2,
  Clock,
  IndianRupee,
  Check,
  Download,
  X,
  ExternalLink,
  PackageCheck,
  Ban,
} from 'lucide-react';
import { updateMerchOrderStatusAction } from '@/features/admin/actions';
import { openSafeScreenshot } from '@/lib/safe-screenshot';
import type { MerchOrderItem, MerchOrderRecord } from '@/types/merch';
import styles from '@/features/admin/components/admin-workspace.module.css';

export type { MerchOrderItem, MerchOrderRecord };

function getImageExtension(rawUrl: string): string {
  const mimeMatch = rawUrl.match(/^data:image\/([a-zA-Z0-9+.-]+);/i);
  if (mimeMatch?.[1]) {
    const ext = mimeMatch[1].toLowerCase().replace('jpeg', 'jpg').replace('svg+xml', 'svg');
    return ext;
  }
  if (rawUrl.toLowerCase().includes('.webp')) return 'webp';
  if (rawUrl.toLowerCase().includes('.jpg') || rawUrl.toLowerCase().includes('.jpeg')) return 'jpg';
  return 'png';
}

function triggerArtworkDownload(rawUrl: string | undefined, filename: string) {
  if (!rawUrl || typeof rawUrl !== 'string') return;
  const clean = rawUrl.trim();
  const safeFilename = filename.replace(/[^a-zA-Z0-9._-]/g, '_');

  if (clean.startsWith('data:image/')) {
    try {
      const parts = clean.split(',');
      if (parts.length < 2) return;
      const mimeMatch = parts[0].match(/:(.*?);/);
      const mime = mimeMatch ? mimeMatch[1] : 'image/png';
      const binary = atob(parts[1]);
      const array = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        array[i] = binary.charCodeAt(i);
      }
      const blob = new Blob([array], { type: mime });
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = safeFilename;
      a.rel = 'noopener noreferrer';
      a.click();
      URL.revokeObjectURL(blobUrl);
    } catch {
      // Ignore decoding failure
    }
    return;
  }

  try {
    const urlObj = new URL(clean, window.location.origin);
    if (urlObj.protocol === 'http:' || urlObj.protocol === 'https:') {
      fetch(urlObj.href)
        .then((res) => res.blob())
        .then((blob) => {
          const blobUrl = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = blobUrl;
          a.download = safeFilename;
          a.rel = 'noopener noreferrer';
          a.click();
          URL.revokeObjectURL(blobUrl);
        })
        .catch(() => {});
    }
  } catch {
    // Ignore invalid URLs
  }
}

interface MerchAdminClientProps {
  initialOrders: MerchOrderRecord[];
}

function customArtwork(item: MerchOrderItem) {
  const back = item.product?.images?.back;
  return item.product?.customBackArtwork || (back?.startsWith('data:image/') ? back : undefined);
}

export function MerchAdminClient({ initialOrders }: MerchAdminClientProps) {
  const [orders, setOrders] = useState<MerchOrderRecord[]>(initialOrders);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PENDING' | 'VERIFIED' | 'COLLECTED' | 'CANCELLED'>('ALL');
  const [pickupDayFilter, setPickupDayFilter] = useState<string>('ALL');
  const [artworkOnly, setArtworkOnly] = useState(false);
  const [activeProofModal, setActiveProofModal] = useState<MerchOrderRecord | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingOrderId, setDeletingOrderId] = useState<string | null>(null);

  // Stats calculation
  const totalOrders = orders.length;
  const totalRevenue = orders
    .filter((o) => o.status !== 'CANCELLED')
    .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
  const pendingCount = orders.filter((o) => o.status === 'PENDING').length;
  const verifiedCount = orders.filter((o) => o.status === 'VERIFIED').length;
  const collectedCount = orders.filter((o) => o.status === 'COLLECTED').length;

  // Filtered orders
  const filteredOrders = orders.filter((order) => {
    if (artworkOnly && (!Array.isArray(order.items) || !order.items.some(customArtwork))) return false;
    // Status filter
    if (statusFilter !== 'ALL' && order.status !== statusFilter) return false;

    // Pickup day filter
    if (pickupDayFilter !== 'ALL' && !order.pickupDay.includes(pickupDayFilter)) return false;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchNumber = order.orderNumber.toLowerCase().includes(q);
      const matchName = order.customerName.toLowerCase().includes(q);
      const matchEmail = order.customerEmail.toLowerCase().includes(q);
      const matchPhone = order.customerPhone.toLowerCase().includes(q);
      const matchRoll = order.customerRoll.toLowerCase().includes(q);
      const matchTxn = (order.transactionRef || '').toLowerCase().includes(q);
      return matchNumber || matchName || matchEmail || matchPhone || matchRoll || matchTxn;
    }

    return true;
  });

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

    const handleDeleteOrder = async (orderId: string, orderNumber: string) => {
    const pin = window.prompt(`Enter Admin PIN to cancel order "${orderNumber}". Its details and payment proof will be retained:`);
    if (!pin) return;
    if (pin.trim() !== '2126') {
      alert('Access Denied: Incorrect Admin PIN.');
      return;
    }

    setDeletingOrderId(orderId);
    try {
      const res = await fetch(`/api/admin/merch/${orderId}?pin=${encodeURIComponent(pin.trim())}`, {
        method: 'DELETE',
        headers: {
          'x-admin-pin': pin.trim(),
        },
      });

      if (res.ok) {
        setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status: 'CANCELLED' } : o));
        if (activeProofModal?.id === orderId) {
          setActiveProofModal(null);
        }
      } else {
        const data = await res.json().catch(() => null);
        alert(data?.error || 'Failed to cancel merchandise order.');
      }
    } catch (err) {
      console.error('Delete error:', err);
      alert('Error cancelling merchandise order.');
    } finally {
      setDeletingOrderId(null);
    }
  };

  const handleUpdateStatus = async (orderId: string, newStatus: 'PENDING' | 'VERIFIED' | 'COLLECTED' | 'CANCELLED') => {
    setUpdatingId(orderId);
    // Optimistic UI update
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    if (activeProofModal && activeProofModal.id === orderId) {
      setActiveProofModal((prev) => (prev ? { ...prev, status: newStatus } : null));
    }

    try {
      await updateMerchOrderStatusAction({ id: orderId, status: newStatus });
    } catch (err) {
      console.error('Failed to update merch order status:', err);
    } finally {
      setUpdatingId(null);
    }
  };

  const exportCSV = () => {
    const headers = [
      'Order Number',
      'Customer Name',
      'Roll / College',
      'Email',
      'WhatsApp Phone',
      'Pickup Day',
      'Items Reserved',
      'Total Amount (INR)',
      'Status',
      'UPI UTR / Transaction Ref',
      'Payment Screenshot URL',
      'Date Created',
    ];

    const rows = filteredOrders.map((o) => {
      const itemsList = Array.isArray(o.items) ? o.items : [];
      const itemsStr = itemsList
        .map((it: any) => `${it.product?.name || 'Tee'} (${it.size}) × ${it.quantity}`)
        .join('; ');

      return [
        `"${o.orderNumber}"`,
        `"${o.customerName}"`,
        `"${o.customerRoll}"`,
        `"${o.customerEmail}"`,
        `"${o.customerPhone}"`,
        `"${o.pickupDay}"`,
        `"${itemsStr}"`,
        Number(o.totalAmount || 0),
        `"${o.status}"`,
        `"${o.transactionRef || ''}"`,
        `"${o.paymentProofUrl || ''}"`,
        `"${new Date(o.createdAt).toLocaleString()}"`,
      ].join(',');
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `MANZAR_21_Merch_Orders_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusBadge = (status: string) => {
    if (status === 'VERIFIED') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
          <CheckCircle2 className="w-3 h-3" />
          <span>Verified</span>
        </span>
      );
    }
    if (status === 'COLLECTED') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-blue-500/15 text-blue-400 border border-blue-500/30">
          <PackageCheck className="w-3 h-3" />
          <span>Collected</span>
        </span>
      );
    }
    if (status === 'CANCELLED') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30">
          <Ban className="w-3 h-3" />
          <span>Cancelled</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
        <Clock className="w-3 h-3" />
        <span>Pending Review</span>
      </span>
    );
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className={styles.recordHeader}>
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500/20 text-orange-400 border border-orange-500/30">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white font-heading">
              Merchandise Orders &amp; Payment Proofs
            </h1>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60 font-medium">
              {totalOrders} Orders
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Review pre-orders, inspect UPI payment proofs, and download submitted custom tee artwork.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={() => {
              fetch('/api/admin/merch/backup?download=1')
                .then((r) => {
                  if (!r.ok) throw new Error('Backup download failed');
                  return r.blob();
                })
                .then((blob) => {
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `manzar-merch-backup-pool-${new Date().toISOString().slice(0, 10)}.json`;
                  a.click();
                  URL.revokeObjectURL(url);
                })
                .catch(() => alert('Failed to export backup pool.'));
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Backup Pool JSON</span>
          </button>
          <button
            type="button"
            onClick={exportCSV}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 text-xs font-mono font-bold transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-orange-400" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Switcher Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <Link
          href="/admin/payments"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors border border-transparent"
        >
          <CreditCard className="w-3.5 h-3.5 text-blue-400" />
          <span>Ticket Payments</span>
        </Link>
        <Link
          href="/admin/merch"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-white border border-slate-700"
        >
          <ShoppingBag className="w-3.5 h-3.5 text-orange-400" />
          <span>Merchandise Orders & Proofs</span>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-[#0C0F17] border border-slate-800/80 p-4 rounded-xl flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400">Total Merch Revenue</p>
            <p className="text-xl font-bold text-white tracking-tight mt-1 font-mono">
              ₹{totalRevenue.toLocaleString()}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">Active pre-orders</p>
          </div>
          <div className="p-2 rounded-lg bg-slate-800/60 text-orange-400 border border-slate-700/50">
            <IndianRupee size={16} />
          </div>
        </div>

        <div className="bg-[#0C0F17] border border-slate-800/80 p-4 rounded-xl flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400">Pending Review</p>
            <p className="text-xl font-bold text-amber-400 tracking-tight mt-1 font-mono">
              {pendingCount}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">Need screenshot check</p>
          </div>
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Clock size={16} />
          </div>
        </div>

        <div className="bg-[#0C0F17] border border-slate-800/80 p-4 rounded-xl flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400">Verified &amp; Reserved</p>
            <p className="text-xl font-bold text-emerald-400 tracking-tight mt-1 font-mono">
              {verifiedCount}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">Ready for festival day</p>
          </div>
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 size={16} />
          </div>
        </div>

        <div className="bg-[#0C0F17] border border-slate-800/80 p-4 rounded-xl flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400">Collected at Counter</p>
            <p className="text-xl font-bold text-blue-400 tracking-tight mt-1 font-mono">
              {collectedCount}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">Delivered to students</p>
          </div>
          <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <PackageCheck size={16} />
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#0C0F17] border border-slate-800/80 p-3 rounded-xl">
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Tabs */}
          {(['ALL', 'PENDING', 'VERIFIED', 'COLLECTED', 'CANCELLED'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                statusFilter === st
                  ? 'bg-orange-500 text-black shadow-sm'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {st === 'ALL' ? 'All Orders' : st.charAt(0) + st.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        <div className="flex items-center flex-wrap gap-2">
          <label className="inline-flex min-h-8 items-center gap-2 px-2 text-xs text-slate-200">
            <input type="checkbox" checked={artworkOnly} onChange={(event) => setArtworkOnly(event.target.checked)} />
            Custom artwork only
          </label>
          {/* Fulfillment Mode Filter */}
          <select
            value={pickupDayFilter}
            onChange={(e) => setPickupDayFilter(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-xs text-slate-300 rounded-lg px-2.5 py-1.5 font-mono focus:outline-none focus:border-orange-500"
          >
            <option value="ALL">All Fulfillment Modes</option>
            <option value="ICT">Pickup at ICT</option>
            <option value="Porter">Porter</option>
          </select>

          {/* Search Input */}
          <div className="relative w-48 sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pass, name, email..."
              className="w-full pl-9 pr-3 py-1.5 bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 rounded-lg focus:outline-none focus:border-orange-500 font-mono"
            />
          </div>
        </div>
      </div>

      <section className={styles.activity}>
        <header><h2>Order fulfillment</h2><span>{filteredOrders.length} of {totalOrders} shown</span></header>
        <dl className={styles.orderChart}>
          {[
            ['Pending', pendingCount], ['Verified', verifiedCount], ['Collected', collectedCount],
            ['Cancelled', totalOrders - pendingCount - verifiedCount - collectedCount],
          ].map(([label, count]) => (
            <div key={label}><dt>{label}</dt><dd>{count}</dd><div aria-hidden="true"><span style={{ width: `${Number(count) / Math.max(totalOrders, 1) * 100}%` }} /></div></div>
          ))}
        </dl>
      </section>

      <section className={styles.activity} aria-label="Merchandise orders">
        <header><h2>Merchandise orders</h2></header>
        {!filteredOrders.length && <p className={styles.empty}>No matching orders.</p>}
        {filteredOrders.map(order => (
          <details key={order.id} className={styles.order}>
            <summary>
              <div><strong>{order.customerName}</strong><small>{order.orderNumber}</small></div>
              <span>{getStatusBadge(order.status)}</span>
              <strong>₹{Number(order.totalAmount).toLocaleString('en-IN')}</strong>
            </summary>
            <div className={styles.orderBody}>
              <div><h3>Customer</h3><p>{order.customerEmail}</p><p>{order.customerPhone} · {order.customerRoll}</p><p>{order.pickupDay}</p><p>{new Date(order.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</p></div>
              <div><h3>Items</h3>{Array.isArray(order.items) && order.items.map((item: MerchOrderItem, index: number) => <div key={index}><p>{item.product?.name} · {item.size} × {item.quantity}</p>{customArtwork(item) && <button type="button" className={styles.secondary} onClick={() => triggerArtworkDownload(customArtwork(item), `${order.orderNumber}-item-${index + 1}-artwork.png`)}>Download custom artwork</button>}</div>)}</div>
              <div><h3>Payment & actions</h3><p>{order.transactionRef ? `UTR: ${order.transactionRef}` : 'No UTR logged'}</p>
                {order.paymentProofUrl && <button type="button" className={styles.secondary} onClick={() => setActiveProofModal(order)}>Inspect payment proof</button>}
                <button type="button" className={styles.secondary} onClick={() => handleCopy(order.orderNumber, order.id)}>{copiedId === order.id ? 'Copied' : 'Copy order ID'}</button>
                <select aria-label="Order status" value={order.status} disabled={updatingId === order.id || deletingOrderId === order.id} onChange={event => handleUpdateStatus(order.id, event.target.value as MerchOrderRecord['status'])}>
                  <option value="PENDING">Pending</option><option value="VERIFIED">Verify & reserve</option><option value="COLLECTED">Mark collected</option><option value="CANCELLED">Cancel order</option>
                </select>
                <button type="button" className={styles.secondary} disabled={deletingOrderId === order.id} onClick={() => handleDeleteOrder(order.id, order.orderNumber)}>Cancel order</button>
              </div>
            </div>
          </details>
        ))}
      </section>

      {/* Screenshot Fullscreen Lightbox Modal */}
      {activeProofModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Payment Screenshot Proof Inspection"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
        >
          <div
            className="relative flex flex-col md:flex-row w-full max-w-4xl max-h-[90vh] bg-[#0c0e14] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Left: Full image preview container */}
            <div className="relative flex-1 bg-black/80 flex items-center justify-center min-h-75 md:min-h-125 p-4">
              {activeProofModal.paymentProofUrl ? (
                <div className="relative w-full h-100 md:h-130">
                  <Image
                    src={activeProofModal.paymentProofUrl}
                    alt={`Proof for ${activeProofModal.orderNumber}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    unoptimized
                    className="object-contain"
                  />
                </div>
              ) : (
                <div className="text-slate-500 font-mono text-xs">No screenshot available</div>
              )}
            </div>

            {/* Right: Verification Details & Decision Panel */}
            <div className="w-full md:w-80 border-t md:border-t-0 md:border-l border-white/10 p-5 flex flex-col justify-between bg-[#0e1017] space-y-4 font-mono text-xs">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div>
                    <span className="text-[10px] text-slate-400 block">INSPECTING PASS ID</span>
                    <span className="font-bold text-base text-orange-400">
                      {activeProofModal.orderNumber}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveProofModal(null)}
                    aria-label="Close proof preview"
                    className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/2 p-3 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Customer:</span>
                    <span className="text-white font-bold">{activeProofModal.customerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">WhatsApp:</span>
                    <span className="text-slate-200">{activeProofModal.customerPhone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">College:</span>
                    <span className="text-slate-200 truncate max-w-35">{activeProofModal.customerRoll}</span>
                  </div>
                  <div className="border-t border-white/10 pt-2 flex justify-between items-baseline">
                    <span className="text-slate-400 font-bold">Payable Amount:</span>
                    {/* Custom A4 Artwork Downloads for this order */}
                  {Array.isArray(activeProofModal.items) && activeProofModal.items.some(customArtwork) && (
                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3 space-y-2">
                      <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block">
                        Custom A4 Prints Attached
                      </span>
                      {activeProofModal.items.map((it: any, idx: number) => {
                        const artUrl = customArtwork(it);
                        if (!artUrl || !artUrl.startsWith('data:image')) return null;
                        return (
                          <div key={idx} className="flex items-center justify-between gap-2 pt-1">
                            <span className="text-slate-300 text-[10px] truncate max-w-37.5">
                              {it.product?.name} ({it.size})
                            </span>
                            <button
                              type="button"
                              onClick={() => triggerArtworkDownload(artUrl, `${activeProofModal.orderNumber}-item-${idx + 1}-artwork.png`)}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold transition-colors cursor-pointer"
                            >
                              <Download className="w-3 h-3" />
                              <span>Download PNG</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <span className="text-base font-extrabold text-orange-400">
                      ₹{activeProofModal.totalAmount}
                    </span>
                  </div>
                  {activeProofModal.transactionRef && (
                    <div className="pt-1 text-[11px] text-slate-300">
                      UTR: <span className="text-emerald-400">{activeProofModal.transactionRef}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] text-slate-400 block font-bold">RESERVED ALLOCATION:</span>
                  {(Array.isArray(activeProofModal.items) ? activeProofModal.items : []).map((it: any, idx: number) => (
                    <div key={idx} className="flex justify-between text-slate-300 text-[11px]">
                      <span className="truncate pr-1">{it.product?.name || 'Tee'}</span>
                      <span className="text-orange-400 font-bold">
                        {it.size} × {it.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <span className="text-[10px] text-slate-400 block mb-1">CHANGE STATUS:</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleUpdateStatus(activeProofModal.id, 'VERIFIED')}
                      className={`py-2 px-3 rounded-lg font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                        activeProofModal.status === 'VERIFIED'
                          ? 'bg-emerald-500 text-black'
                          : 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 border border-emerald-500/30'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Verify</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateStatus(activeProofModal.id, 'COLLECTED')}
                      className={`py-2 px-3 rounded-lg font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                        activeProofModal.status === 'COLLECTED'
                          ? 'bg-blue-500 text-black'
                          : 'bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 border border-blue-500/30'
                      }`}
                    >
                      <PackageCheck className="w-3.5 h-3.5" />
                      <span>Collected</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openSafeScreenshot(activeProofModal.paymentProofUrl, `Payment Screenshot - ${activeProofModal.orderNumber}`)}
                    className="inline-flex items-center gap-1 text-xs text-orange-400 hover:underline cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Full</span>
                  </button>
                  {activeProofModal.paymentProofUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        triggerArtworkDownload(
                          activeProofModal.paymentProofUrl,
                          `${activeProofModal.orderNumber}-payment-proof.${getImageExtension(activeProofModal.paymentProofUrl)}`
                        )
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-400/15 hover:bg-sky-400/25 text-sky-300 border border-sky-400/30 text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Proof</span>
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProofModal(null)}
                  className="text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MerchAdminClient;
