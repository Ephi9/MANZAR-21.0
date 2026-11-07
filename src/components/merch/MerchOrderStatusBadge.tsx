import React from 'react';

export function MerchOrderStatusBadge({ status }: { status: string }) {
  const isVerified = status === 'VERIFIED';
  const isCollected = status === 'COLLECTED';

  const badgeStyle = isVerified
    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
    : isCollected
    ? 'bg-blue-500/20 text-blue-400 border-blue-500/40'
    : 'bg-amber-500/20 text-amber-300 border-amber-500/40';

  const label = isVerified ? '✓ Verified' : isCollected ? 'Collected' : 'Pending Verification';

  return (
    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold border ${badgeStyle}`}>
      {label}
    </span>
  );
}

export function MerchOrderItemRow({ item }: { item: any }) {
  const name = item.product?.name || 'T-Shirt';
  const size = item.size || 'L';
  const qty = item.quantity || 1;
  const price = item.product?.price || 0;

  return (
    <div className="flex justify-between text-zinc-300 text-[11px]">
      <span className="truncate max-w-45">
        {name} (Size {size}) × {qty}
      </span>
      <span className="font-bold">₹{price * qty}</span>
    </div>
  );
}
