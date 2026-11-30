'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Lock,
  Plus,
  Trash2,
  Users,
  Upload,
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  Ticket,
  ArrowRight,
  GraduationCap,
  XCircle,
  Loader2,
} from 'lucide-react';
import { useRegistrationCart, type CartTeammate } from './RegistrationCartContext';
import { computeManzarNightPrice } from '@/features/registration/pricing';

type CategoryKey = 'ICT_STUDENT' | 'OTHER_COLLEGE' | 'ICT_ALUMNI';

interface CatalogCompetition {
  id: string;
  slug: string;
  title: string;
  category: string;
  registrationFee: number;
  isTeamEvent: boolean;
  minTeamSize: number;
  maxTeamSize: number;
  participationLabel: string;
  feeLabel: string;
  dateLabel: string;
  hasDualTracks: boolean;
  ictBlocked: boolean;
  ictGroupBlocked: boolean;
}

interface CartStateResponse {
  authenticated: boolean;
  policy: {
    phase2Open: boolean;
    phase2OpensAt: string;
    manzarNightBasePrice: number;
    manzarNightFreeForIct: boolean;
    manzarNightTiers: Array<{ minPaidCompetitions: number; price: number }>;
    ictBlockedSlugs: string[];
    ictBlockedGroupDanceSlugs: string[];
  };
  competitions: CatalogCompetition[];
  user: {
    id: string;
    name: string;
    email: string;
    phone: string;
    college: string;
    instituteName: string;
    participantCategory: CategoryKey;
    verificationStatus: string;
    hasCollegeIdProof: boolean;
    collegeIdProofName: string | null;
    hasAlumniProof: boolean;
    alumniGraduationYear: number | null;
    alumniDepartment: string | null;
    alumniDegree: string | null;
    alumniRollOrRef: string | null;
    alumniProofName: string | null;
    verificationNotes: string | null;
  } | null;
  priorPaidCompetitions: number;
  ownedCompetitionSlugs: string[];
  hasManzarNightPass: boolean;
}

interface IssuedTicketPass {
  ticketId: string;
  ticketCode: string;
  participantName?: string;
  participantEmail: string;
  eventTitle: string;
}

function makeTeammate(): CartTeammate {
  return {
    id: `tm_${Math.random().toString(36).slice(2, 9)}`,
    name: '',
    email: '',
    phone: '',
    college: '',
    roleNotes: '',
  };
}

function VerificationBadge({ status }: { status: string }) {
  if (status === 'VERIFIED') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
        <CheckCircle2 className="w-3 h-3" /> Verified
      </span>
    );
  }
  if (status === 'PENDING_VERIFICATION') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-amber-500/15 text-amber-200 border border-amber-400/30">
        <AlertTriangle className="w-3 h-3" /> Pending Verification
      </span>
    );
  }
  if (status === 'REJECTED') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-rose-500/15 text-rose-300 border border-rose-400/30">
        <XCircle className="w-3 h-3" /> Rejected
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-amber-400/15 border border-amber-400/30 text-amber-300">
      <ShieldCheck className="w-3 h-3" /> ICT Verified Flow
    </span>
  );
}

export function RegistrationCartExperience() {
  const {
    items,
    includeManzarNight,
    setIncludeManzarNight,
    addCompetition,
    removeCompetition,
    updateCompetition,
    clearCart,
    isInCart,
  } = useRegistrationCart();

  const [state, setState] = React.useState<CartStateResponse | null>(null);
  const [loading, setLoading] = React.useState(true);

  const [category, setCategory] = React.useState<CategoryKey>('ICT_STUDENT');
  const [leaderName, setLeaderName] = React.useState('');
  const [leaderPhone, setLeaderPhone] = React.useState('');
  const [instituteName, setInstituteName] = React.useState('');

  // Dance track choice for catalog browsing
  const [trackChoiceBySlug, setTrackChoiceBySlug] = React.useState<Record<string, 'SOLO' | 'GROUP'>>({
    'dance-competition': 'SOLO',
    'street-dance-battle': 'SOLO',
  });

  // College ID proof state
  const [idFile, setIdFile] = React.useState<File | null>(null);
  const [uploadingId, setUploadingId] = React.useState(false);
  const [idMessage, setIdMessage] = React.useState<string | null>(null);

  // ICT Alumni verification state
  const [alumniYear, setAlumniYear] = React.useState('');
  const [alumniDept, setAlumniDept] = React.useState('');
  const [alumniDegree, setAlumniDegree] = React.useState('');
  const [alumniRoll, setAlumniRoll] = React.useState('');
  const [alumniFile, setAlumniFile] = React.useState<File | null>(null);
  const [submittingAlumni, setSubmittingAlumni] = React.useState(false);
  const [alumniMessage, setAlumniMessage] = React.useState<string | null>(null);

  const [submittingCheckout, setSubmittingCheckout] = React.useState(false);
  const [errorBanner, setErrorBanner] = React.useState<string | null>(null);
  const [issuedTickets, setIssuedTickets] = React.useState<IssuedTicketPass[]>([]);
  const [confirmedOrderNum, setConfirmedOrderNum] = React.useState<string | null>(null);

  const fetchCartState = React.useCallback(async () => {
    try {
      const res = await fetch('/api/cart/state', { cache: 'no-store' });
      const data = (await res.json()) as CartStateResponse;
      setState(data);
      if (data.user) {
        setCategory(data.user.participantCategory || 'ICT_STUDENT');
        setLeaderName(data.user.name || '');
        setLeaderPhone(data.user.phone || '');
        setInstituteName(data.user.instituteName || '');
        if (data.user.alumniGraduationYear) setAlumniYear(String(data.user.alumniGraduationYear));
        if (data.user.alumniDepartment) setAlumniDept(data.user.alumniDepartment);
        if (data.user.alumniDegree) setAlumniDegree(data.user.alumniDegree);
        if (data.user.alumniRollOrRef) setAlumniRoll(data.user.alumniRollOrRef);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void fetchCartState();
  }, [fetchCartState]);

  const phase2Open = state?.policy?.phase2Open ?? false;
  const externalLockedForCategory = category !== 'ICT_STUDENT' && !phase2Open;

  // Dynamic Manzar Night preview calculation matching server logic
  const pricingPreview = React.useMemo(() => {
    const prior = state?.priorPaidCompetitions ?? 0;
    const compSubtotal = items.reduce((sum, it) => sum + Number(it.unitPrice || 0), 0);
    const effectivePaid = prior + items.length;
    const night = computeManzarNightPrice(
      category as any,
      effectivePaid,
      state?.policy
        ? ({
            manzarNightBasePrice: state.policy.manzarNightBasePrice,
            manzarNightFreeForIct: state.policy.manzarNightFreeForIct,
            manzarNightTiers: state.policy.manzarNightTiers,
          } as any)
        : undefined
    );
    const alreadyOwned = state?.hasManzarNightPass ?? false;
    const activeNight = includeManzarNight && !alreadyOwned;
    const nightFinal = activeNight ? night.finalPrice : 0;

    return {
      compSubtotal,
      priorPaid: prior,
      effectivePaid,
      nightBase: activeNight ? night.basePrice : 0,
      nightDiscount: activeNight ? night.discount : 0,
      nightFinal,
      total: compSubtotal + nightFinal,
      tierLabel: night.tierLabel,
      nextTierHint: night.nextTierHint,
      alreadyOwned,
    };
  }, [category, includeManzarNight, items, state]);

  const handleUploadCollegeId = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorBanner(null);
    setIdMessage(null);
    if (!idFile) {
      setErrorBanner('Please choose your College ID image (JPEG/PNG/WEBP) or PDF file.');
      return;
    }
    setUploadingId(true);
    try {
      const fd = new FormData();
      fd.append('mode', 'college_id');
      fd.append('file', idFile);
      fd.append('instituteName', instituteName);
      const res = await fetch('/api/verification/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        setErrorBanner(data.error || 'College ID upload failed.');
      } else {
        setIdMessage('College ID uploaded securely. Status: Pending Verification.');
        await fetchCartState();
      }
    } finally {
      setUploadingId(false);
    }
  };

  const handleSubmitAlumniVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorBanner(null);
    setAlumniMessage(null);
    setSubmittingAlumni(true);
    try {
      const fd = new FormData();
      fd.append('mode', 'ict_alumni');
      fd.append('graduationYear', alumniYear);
      fd.append('department', alumniDept);
      fd.append('degree', alumniDegree);
      fd.append('rollOrRef', alumniRoll);
      fd.append('institution', 'Institute of Chemical Technology, Mumbai');
      if (alumniFile) fd.append('file', alumniFile);

      const res = await fetch('/api/verification/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        setErrorBanner(data.error || 'ICT alumni verification submission failed.');
      } else {
        setAlumniMessage('ICT Mumbai alumni details submitted for verification.');
        await fetchCartState();
      }
    } finally {
      setSubmittingAlumni(false);
    }
  };

  const handleAddCompetition = (comp: CatalogCompetition) => {
    const track = comp.hasDualTracks ? trackChoiceBySlug[comp.slug] || 'SOLO' : undefined;
    const isGroup =
      track === 'GROUP' || (!comp.hasDualTracks && comp.isTeamEvent && comp.maxTeamSize > 1);

    const minSize =
      comp.slug === 'dance-competition' && track === 'GROUP'
        ? 5
        : comp.slug === 'street-dance-battle' && track === 'GROUP'
        ? 6
        : comp.hasDualTracks
        ? 1
        : comp.minTeamSize;

    const maxSize =
      comp.hasDualTracks && track === 'SOLO' ? 1 : comp.maxTeamSize;

    const initialTeammates: CartTeammate[] = [];
    if (isGroup && minSize > 1) {
      for (let i = 1; i < minSize; i++) {
        initialTeammates.push(makeTeammate());
      }
    }

    addCompetition({
      slug: comp.slug,
      title: comp.title,
      unitPrice: comp.registrationFee,
      isTeamEvent: isGroup,
      minTeamSize: minSize,
      maxTeamSize: maxSize,
      subCategory: track,
      teamName: '',
      teammates: initialTeammates,
      customFormData: {},
    });
  };

  const loadRazorpayScript = () =>
    new Promise<boolean>((resolve) => {
      if (typeof window !== 'undefined' && window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handleCheckout = async () => {
    setErrorBanner(null);
    setSubmittingCheckout(true);

    try {
      const payload = {
        participantCategory: category,
        instituteName: category === 'OTHER_COLLEGE' ? instituteName : undefined,
        leaderContact: {
          name: leaderName,
          phone: leaderPhone,
        },
        items: items.map((it) => ({
          slug: it.slug,
          subCategory: it.subCategory,
          teamName: it.teamName,
          teammates: it.teammates.map((tm) => ({
            name: tm.name,
            email: tm.email,
            phone: tm.phone,
            college: tm.college,
            extraFields: tm.roleNotes ? { roleNotes: tm.roleNotes } : undefined,
          })),
          customFormData: it.customFormData,
        })),
        includeManzarNight: includeManzarNight && !pricingPreview.alreadyOwned,
        clientExpectedTotal: pricingPreview.total,
      };

      const res = await fetch('/api/cart/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorBanner(data.error || 'Checkout validation failed.');
        return;
      }

      if (data.status === 'CONFIRMED') {
        setConfirmedOrderNum(data.orderNumber);
        setIssuedTickets(data.tickets || []);
        clearCart();
        await fetchCartState();
        return;
      }

      // Paid Razorpay flow
      if (data.status === 'PAYMENT_REQUIRED' && data.razorpayOrder) {
        const loaded = await loadRazorpayScript();
        if (!loaded || !window.Razorpay) {
          setErrorBanner('Unable to load Razorpay Checkout script. Please retry.');
          return;
        }

        const rzp = new window.Razorpay({
          key: data.razorpayOrder.key,
          amount: data.razorpayOrder.amount,
          currency: data.razorpayOrder.currency,
          name: 'MANZAR 21.0 · ICT Mumbai',
          description: `Order ${data.orderNumber}`,
          order_id: data.razorpayOrder.id,
          prefill: {
            name: leaderName,
            email: state?.user?.email,
            contact: leaderPhone,
          },
          handler: async (response: {
            razorpay_order_id: string;
            razorpay_payment_id: string;
            razorpay_signature: string;
          }) => {
            const verifyRes = await fetch('/api/cart/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(response),
            });
            const verifyData = await verifyRes.json();
            if (!verifyRes.ok) {
              setErrorBanner(verifyData.error || 'Payment signature verification failed.');
              return;
            }
            setConfirmedOrderNum(data.orderNumber);
            setIssuedTickets(verifyData.tickets || []);
            clearCart();
            await fetchCartState();
          },
          modal: {
            ondismiss: async () => {
              await fetch('/api/cart/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  action: 'mark_failed',
                  checkoutOrderId: data.checkoutOrderId,
                  razorpayOrderId: data.razorpayOrder.id,
                  cancelled: true,
                }),
              });
              setErrorBanner('Payment window dismissed. No registration was confirmed.');
            },
          },
          theme: { color: '#38bdf8' },
        });

        rzp.on('payment.failed', async () => {
          await fetch('/api/cart/checkout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'mark_failed',
              checkoutOrderId: data.checkoutOrderId,
              razorpayOrderId: data.razorpayOrder.id,
              reason: 'Payment failed at Razorpay gateway',
            }),
          });
          setErrorBanner('Payment failed. No registration or QR pass was confirmed.');
        });

        rzp.open();
      }
    } finally {
      setSubmittingCheckout(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-[var(--ink-secondary)] font-mono text-sm gap-2">
        <Loader2 className="w-4 h-4 animate-spin text-[var(--accent-brand)]" />
        <span>Loading MANZAR 21.0 Registration Cart...</span>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 pt-24 pb-20 space-y-8 text-[var(--ink-primary)]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A06932]/15 border border-[#A06932]/35 text-[11px] font-mono uppercase tracking-wider text-[var(--accent-brand)]">
            <Sparkles className="w-3.5 h-3.5 text-[var(--accent-brand)]" />
            <span>MANZAR 21.0 · Unified Registration Cart</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black font-heading text-[var(--ink-primary)] tracking-tight">
            Competition &amp; Manzar Night Cart
          </h1>
          <p className="text-sm text-[var(--ink-muted)] max-w-2xl">
            Add individual or team competitions, verify your institutional eligibility, and unlock automatic Manzar Night tier discounts up to ₹350 off.
          </p>
        </div>

        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-xs font-mono text-[var(--accent-brand)] transition-colors self-start"
        >
          <Ticket className="w-3.5 h-3.5" />
          <span>My Issued QR Passes</span>
        </Link>
      </div>

      {/* Confirmation Banner after Checkout */}
      {issuedTickets.length > 0 && (
        <div className="rounded-3xl bg-[var(--bg-surface)] border border-emerald-500/45 p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2.5 text-emerald-600 dark:text-emerald-300">
              <CheckCircle2 className="w-6 h-6" />
              <div>
                <h2 className="text-lg font-bold text-[var(--ink-primary)]">
                  Registration Confirmed ({confirmedOrderNum})
                </h2>
                <p className="text-xs font-mono text-emerald-600 dark:text-emerald-300">
                  Issued {issuedTickets.length} unique individual QR pass{issuedTickets.length > 1 ? 'es' : ''}.
                </p>
              </div>
            </div>
            <Link
              href="/dashboard"
              className="px-4 py-2 rounded-full bg-[var(--cta-bg)] text-[var(--cta-text)] text-xs font-bold"
            >
              Open Passes in Dashboard &rarr;
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {issuedTickets.map((t) => (
              <div
                key={t.ticketId}
                className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-4 space-y-1 text-xs"
              >
                <span className="font-mono text-[var(--accent-brand)] font-bold">{t.ticketCode}</span>
                <p className="font-semibold text-[var(--ink-primary)]">{t.eventTitle}</p>
                <p className="text-[var(--ink-muted)] truncate">
                  {t.participantName || t.participantEmail} ({t.participantEmail})
                </p>
                <Link
                  href={`/verify/${t.ticketCode}`}
                  className="inline-block text-[11px] font-mono text-[var(--accent-brand)] underline pt-1"
                >
                  Open Gate Pass &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {errorBanner && (
        <div
          role="alert"
          className="rounded-2xl bg-rose-500/15 border border-rose-500/40 p-4 text-sm text-rose-600 dark:text-rose-200 flex items-start gap-2.5"
        >
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
          <span>{errorBanner}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 8 Cols: Category, Verification, Events & Team Roster */}
        <div className="lg:col-span-8 space-y-6">
          {/* 1. Participant Category */}
          <section className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="text-lg font-bold text-[var(--ink-primary)] font-heading">
                1. Participant Eligibility Category
              </h2>
              {state?.user && <VerificationBadge status={state.user.verificationStatus} />}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  key: 'ICT_STUDENT' as CategoryKey,
                  title: 'ICT Mumbai Student',
                  desc: 'Open now • Manzar Night FREE',
                  locked: false,
                },
                {
                  key: 'OTHER_COLLEGE' as CategoryKey,
                  title: 'Other College Student',
                  desc: phase2Open ? 'Open • College ID mandatory' : 'Opens 1 Dec 2026',
                  locked: !phase2Open,
                },
                {
                  key: 'ICT_ALUMNI' as CategoryKey,
                  title: 'ICT Mumbai Alumni',
                  desc: phase2Open ? 'ICT Alumni ONLY' : 'Opens 1 Dec 2026 · ICT ONLY',
                  locked: !phase2Open,
                },
              ].map((opt) => {
                const active = category === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => {
                      setCategory(opt.key);
                      setErrorBanner(null);
                    }}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-[#A06932]/15 border-[var(--accent-brand)] text-[var(--ink-primary)] shadow-md'
                        : 'bg-[var(--bg-canvas)] border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm">{opt.title}</span>
                      {opt.locked && <Lock className="w-3.5 h-3.5 text-[var(--accent-brand)]" />}
                    </div>
                    <p className="text-[11px] font-mono text-[var(--ink-muted)] mt-1">{opt.desc}</p>
                  </button>
                );
              })}
            </div>

            {externalLockedForCategory && (
              <div className="rounded-2xl bg-[#A06932]/12 border border-[#A06932]/35 p-3.5 text-xs text-[var(--ink-primary)] flex items-center gap-2">
                <Lock className="w-4 h-4 shrink-0 text-[var(--accent-brand)]" />
                <span>
                  External college students and ICT Mumbai alumni registrations open on <strong>1 December 2026</strong>.
                  {category === 'ICT_ALUMNI' && ' Alumni of other colleges/institutions are not eligible.'}
                </span>
              </div>
            )}

            {/* Authenticated Delegate Details + ID / Alumni Verification */}
            {state?.authenticated && state.user ? (
              <div className="space-y-4 pt-2 border-t border-[var(--border-subtle)]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-[var(--ink-muted)] mb-1">
                      Full Name / Team Leader *
                    </label>
                    <input
                      type="text"
                      value={leaderName}
                      onChange={(e) => setLeaderName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--ink-primary)] focus:border-[var(--accent-brand)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-[var(--ink-muted)] mb-1">
                      Contact Number *
                    </label>
                    <input
                      type="tel"
                      value={leaderPhone}
                      onChange={(e) => setLeaderPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--ink-primary)] focus:border-[var(--accent-brand)] focus:outline-none"
                    />
                  </div>
                  {category === 'OTHER_COLLEGE' && (
                    <div className="sm:col-span-2">
                      <label className="block font-mono text-[10px] uppercase text-[var(--ink-muted)] mb-1">
                        College / University Name *
                      </label>
                      <input
                        type="text"
                        value={instituteName}
                        onChange={(e) => setInstituteName(e.target.value)}
                        placeholder="Enter full college or university name"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--ink-primary)] focus:border-[var(--accent-brand)] focus:outline-none"
                      />
                    </div>
                  )}
                </div>

                {/* Mandatory College ID Upload for External College Students */}
                {category === 'OTHER_COLLEGE' && (
                  <form
                    onSubmit={handleUploadCollegeId}
                    className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink-primary)]">
                        <Upload className="w-4 h-4 text-[var(--accent-brand)]" />
                        <span>Mandatory College ID Card Upload (JPEG, PNG, WEBP, or PDF)</span>
                      </div>
                      {state.user.hasCollegeIdProof && (
                        <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-300">
                          Uploaded: {state.user.collegeIdProofName}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf"
                        onChange={(e) => setIdFile(e.target.files?.[0] || null)}
                        className="flex-1 text-xs text-[var(--ink-secondary)] file:mr-3 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#A06932]/20 file:text-[var(--accent-brand)] hover:file:bg-[#A06932]/30"
                      />
                      <button
                        type="submit"
                        disabled={uploadingId}
                        className="px-4 py-2 rounded-full bg-[var(--cta-bg)] text-[var(--cta-text)] text-xs font-bold cursor-pointer disabled:opacity-50"
                      >
                        {uploadingId ? 'Uploading...' : 'Upload College ID'}
                      </button>
                    </div>
                    {idMessage && <p className="text-xs font-mono text-emerald-600 dark:text-emerald-300">{idMessage}</p>}
                  </form>
                )}

                {/* Mandatory ICT Alumni Verification Workflow */}
                {category === 'ICT_ALUMNI' && (
                  <form
                    onSubmit={handleSubmitAlumniVerification}
                    className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ink-primary)]">
                        <GraduationCap className="w-4 h-4 text-[var(--accent-brand)]" />
                        <span>ICT Mumbai Alumni Verification ONLY</span>
                      </div>
                      {state.user.hasAlumniProof && (
                        <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-300">
                          Batch {state.user.alumniGraduationYear} · {state.user.alumniDepartment}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[var(--ink-muted)]">
                      Only graduates/alumni of the Institute of Chemical Technology (ICT), Mumbai are eligible. Alumni of other institutions will be rejected.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      <input
                        type="number"
                        placeholder="Graduation Year (e.g. 2021) *"
                        value={alumniYear}
                        onChange={(e) => setAlumniYear(e.target.value)}
                        required
                        className="px-3 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--ink-primary)]"
                      />
                      <input
                        type="text"
                        placeholder="ICT Department (e.g. Chemical Engg) *"
                        value={alumniDept}
                        onChange={(e) => setAlumniDept(e.target.value)}
                        required
                        className="px-3 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--ink-primary)]"
                      />
                      <input
                        type="text"
                        placeholder="Degree (e.g. B.Chem.Engg / M.Tech)"
                        value={alumniDegree}
                        onChange={(e) => setAlumniDegree(e.target.value)}
                        className="px-3 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--ink-primary)]"
                      />
                      <input
                        type="text"
                        placeholder="ICT Roll / Registration Number"
                        value={alumniRoll}
                        onChange={(e) => setAlumniRoll(e.target.value)}
                        className="px-3 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--ink-primary)]"
                      />
                      <div className="sm:col-span-2 flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <input
                          type="file"
                          accept=".jpg,.jpeg,.png,.webp,.pdf"
                          onChange={(e) => setAlumniFile(e.target.files?.[0] || null)}
                          className="flex-1 text-xs text-[var(--ink-secondary)] file:mr-3 file:py-1 file:px-3 file:rounded-full file:border-0 file:bg-[var(--bg-surface)] file:text-[var(--ink-primary)]"
                        />
                        <button
                          type="submit"
                          disabled={submittingAlumni}
                          className="px-4 py-2 rounded-full bg-[var(--cta-bg)] text-[var(--cta-text)] text-xs font-bold cursor-pointer disabled:opacity-50"
                        >
                          {submittingAlumni ? 'Submitting...' : 'Submit ICT Alumni Proof'}
                        </button>
                      </div>
                    </div>
                    {alumniMessage && (
                      <p className="text-xs font-mono text-emerald-600 dark:text-emerald-300">{alumniMessage}</p>
                    )}
                  </form>
                )}
              </div>
            ) : (
              <div className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <p className="text-xs text-[var(--ink-secondary)]">
                  Sign in or create your delegate account to save verification proofs and complete checkout. Your cart items stay saved.
                </p>
                <Link
                  href="/register?redirect=/cart"
                  className="shrink-0 px-4 py-2 rounded-full bg-[#A06932] hover:bg-[#B57B3E] text-[#000000] text-xs font-bold"
                >
                  Sign In / Register &rarr;
                </Link>
              </div>
            )}
          </section>

          {/* 2. Browse & Add Eligible Competitions */}
          <section className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-4">
            <h2 className="text-lg font-bold text-[var(--ink-primary)] font-heading">
              2. Select Competitions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {(state?.competitions || []).map((comp) => {
                const alreadyOwned = state?.ownedCompetitionSlugs?.includes(comp.slug) ?? false;
                const inCart = isInCart(comp.slug);
                const selectedTrack = trackChoiceBySlug[comp.slug] || 'SOLO';
                const blockedForIct =
                  category === 'ICT_STUDENT' &&
                  (comp.ictBlocked || (comp.ictGroupBlocked && selectedTrack === 'GROUP'));

                return (
                  <div
                    key={comp.id}
                    className={`rounded-2xl p-4 border transition-all space-y-2.5 ${
                      inCart
                        ? 'bg-[#A06932]/12 border-[var(--accent-brand)]'
                        : 'bg-[var(--bg-canvas)] border-[var(--border-subtle)]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-mono uppercase text-[var(--accent-brand)]">
                          {comp.category}
                        </span>
                        <h3 className="font-bold text-[var(--ink-primary)] text-sm">{comp.title}</h3>
                      </div>
                      <span className="font-mono text-xs font-bold text-[var(--ink-primary)] px-2.5 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                        {comp.registrationFee > 0 ? `₹${comp.registrationFee}` : comp.feeLabel}
                      </span>
                    </div>

                    <p className="text-[11px] font-mono text-[var(--ink-muted)]">
                      {comp.participationLabel}
                    </p>

                    {comp.hasDualTracks && !inCart && (
                      <div className="flex items-center gap-1.5 text-[11px]">
                        <button
                          type="button"
                          onClick={() =>
                            setTrackChoiceBySlug((p) => ({ ...p, [comp.slug]: 'SOLO' }))
                          }
                          className={`px-2.5 py-1 rounded-full border cursor-pointer ${
                            selectedTrack === 'SOLO'
                              ? 'bg-[var(--cta-bg)] text-[var(--cta-text)] border-[var(--cta-bg)] font-bold'
                              : 'border-[var(--border-subtle)] text-[var(--ink-secondary)]'
                          }`}
                        >
                          Solo
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setTrackChoiceBySlug((p) => ({ ...p, [comp.slug]: 'GROUP' }))
                          }
                          className={`px-2.5 py-1 rounded-full border cursor-pointer ${
                            selectedTrack === 'GROUP'
                              ? 'bg-[var(--cta-bg)] text-[var(--cta-text)] border-[var(--cta-bg)] font-bold'
                              : 'border-[var(--border-subtle)] text-[var(--ink-secondary)]'
                          }`}
                        >
                          Group {category === 'ICT_STUDENT' ? '(Restricted for ICT)' : ''}
                        </button>
                      </div>
                    )}

                    <div className="pt-1 flex items-center justify-between gap-2">
                      {alreadyOwned ? (
                        <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-300">
                          Already Confirmed
                        </span>
                      ) : blockedForIct ? (
                        <span className="text-[11px] font-mono text-rose-500 flex items-center gap-1">
                          <Lock className="w-3 h-3" /> Restricted for ICT Students
                        </span>
                      ) : inCart ? (
                        <button
                          type="button"
                          onClick={() => removeCompetition(comp.slug)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-rose-500/15 border border-rose-500/35 text-rose-500 text-xs font-semibold cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" /> Remove
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleAddCompetition(comp)}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#A06932] hover:bg-[#B57B3E] text-[#000000] text-xs font-bold cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Competition
                        </button>
                      )}

                      <Link
                        href={`/events/${comp.slug}`}
                        className="text-[11px] font-mono text-[var(--ink-muted)] hover:text-[var(--accent-brand)]"
                      >
                        Rules &rarr;
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 3. Team Leader & Teammate Details for Group Events in Cart */}
          {items.some((it) => it.isTeamEvent || it.maxTeamSize > 1) && (
            <section className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 space-y-5">
              <div>
                <h2 className="text-lg font-bold text-[var(--ink-primary)] font-heading flex items-center gap-2">
                  <Users className="w-5 h-5 text-[var(--accent-brand)]" />
                  <span>3. Team Leader &amp; Roster Details</span>
                </h2>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                  You act as Team Leader. Add all teammates below — each teammate receives their own unique registration ID and entry QR pass.
                </p>
              </div>

              {items
                .filter((it) => it.isTeamEvent || it.maxTeamSize > 1)
                .map((item) => {
                  const totalSize = 1 + item.teammates.length;
                  const canAddMore = totalSize < item.maxTeamSize;
                  return (
                    <div
                      key={item.slug}
                      className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-4 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
                        <div>
                          <span className="font-bold text-[var(--ink-primary)] text-sm">
                            {item.title} {item.subCategory ? `(${item.subCategory})` : ''}
                          </span>
                          <p className="text-[11px] font-mono text-[var(--ink-muted)]">
                            Roster Size: {totalSize} (Required: {item.minTeamSize}–{item.maxTeamSize} incl. Leader)
                          </p>
                        </div>

                        {canAddMore && (
                          <button
                            type="button"
                            onClick={() =>
                              updateCompetition(item.slug, {
                                teammates: [...item.teammates, makeTeammate()],
                              })
                            }
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#A06932]/15 border border-[#A06932]/35 text-[var(--accent-brand)] text-xs font-semibold cursor-pointer self-start"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add Teammate
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                        <input
                          type="text"
                          placeholder="Team / Crew Name *"
                          value={item.teamName || ''}
                          onChange={(e) =>
                            updateCompetition(item.slug, { teamName: e.target.value })
                          }
                          className="px-3 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--ink-primary)]"
                        />
                        <input
                          type="text"
                          placeholder="Event Notes (Track / Instrument / Screening link)"
                          value={item.customFormData?.notes || ''}
                          onChange={(e) =>
                            updateCompetition(item.slug, {
                              customFormData: {
                                ...item.customFormData,
                                notes: e.target.value,
                              },
                            })
                          }
                          className="px-3 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--ink-primary)]"
                        />
                      </div>

                      <div className="space-y-2.5">
                        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-3 py-2 text-xs text-[var(--ink-secondary)] flex items-center justify-between">
                          <span>
                            <strong>Teammate 1 (Team Leader):</strong> {leaderName || 'Your Account'} ({state?.user?.email || 'Leader'})
                          </span>
                          <span className="font-mono text-[10px] text-[var(--accent-brand)]">LEADER</span>
                        </div>

                        {item.teammates.map((tm, idx) => (
                          <div
                            key={tm.id}
                            className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-2 text-xs"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                                Teammate #{idx + 2}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateCompetition(item.slug, {
                                    teammates: item.teammates.filter((x) => x.id !== tm.id),
                                  })
                                }
                                className="text-rose-500 hover:text-rose-400 inline-flex items-center gap-1 text-[11px] cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" /> Remove
                              </button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <input
                                type="text"
                                placeholder="Full Name *"
                                value={tm.name}
                                onChange={(e) =>
                                  updateCompetition(item.slug, {
                                    teammates: item.teammates.map((x) =>
                                      x.id === tm.id ? { ...x, name: e.target.value } : x
                                    ),
                                  })
                                }
                                className="px-2.5 py-1.5 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--ink-primary)]"
                              />
                              <input
                                type="email"
                                placeholder="Email Address *"
                                value={tm.email}
                                onChange={(e) =>
                                  updateCompetition(item.slug, {
                                    teammates: item.teammates.map((x) =>
                                      x.id === tm.id ? { ...x, email: e.target.value } : x
                                    ),
                                  })
                                }
                                className="px-2.5 py-1.5 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--ink-primary)]"
                              />
                              <input
                                type="tel"
                                placeholder="Contact Number *"
                                value={tm.phone}
                                onChange={(e) =>
                                  updateCompetition(item.slug, {
                                    teammates: item.teammates.map((x) =>
                                      x.id === tm.id ? { ...x, phone: e.target.value } : x
                                    ),
                                  })
                                }
                                className="px-2.5 py-1.5 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--ink-primary)]"
                              />
                              <input
                                type="text"
                                placeholder="College / Institution *"
                                value={tm.college}
                                onChange={(e) =>
                                  updateCompetition(item.slug, {
                                    teammates: item.teammates.map((x) =>
                                      x.id === tm.id ? { ...x, college: e.target.value } : x
                                    ),
                                  })
                                }
                                className="px-2.5 py-1.5 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--ink-primary)]"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
            </section>
          )}
        </div>

        {/* Right 4 Cols: Sticky Cart Summary & Manzar Night Tier Meter */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-strong)] p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
              <h2 className="text-lg font-bold text-[var(--ink-primary)] font-heading">Order Summary</h2>
              <span className="font-mono text-xs text-[var(--accent-brand)]">
                {items.length} Event{items.length === 1 ? '' : 's'}
              </span>
            </div>

            {/* Selected Competitions */}
            <div className="space-y-2 text-xs">
              {items.length === 0 ? (
                <p className="text-[var(--ink-muted)] font-mono py-2">No competitions added yet.</p>
              ) : (
                items.map((it) => (
                  <div
                    key={it.slug}
                    className="flex items-center justify-between gap-2 py-1.5 border-b border-[var(--border-subtle)]"
                  >
                    <div className="min-w-0">
                      <p className="text-[var(--ink-primary)] font-medium truncate">
                        {it.title} {it.subCategory ? `(${it.subCategory})` : ''}
                      </p>
                      <p className="text-[10px] font-mono text-[var(--ink-muted)]">
                        {it.isTeamEvent ? `${1 + it.teammates.length} member QRs` : '1 individual QR'}
                      </p>
                    </div>
                    <span className="font-mono text-[var(--ink-secondary)] shrink-0">
                      ₹{it.unitPrice}
                    </span>
                  </div>
                ))
              )}
            </div>

            {/* Manzar Night Pass Line Item & Tier Meter */}
            <div className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-4 space-y-2.5 text-xs">
              <label className="flex items-start justify-between gap-2 cursor-pointer">
                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    checked={pricingPreview.alreadyOwned ? true : includeManzarNight}
                    disabled={pricingPreview.alreadyOwned}
                    onChange={(e) => setIncludeManzarNight(e.target.checked)}
                    className="mt-0.5 rounded border-[var(--border-strong)]"
                  />
                  <div>
                    <span className="font-bold text-[var(--ink-primary)] block">Manzar Night Entry Ticket</span>
                    <span className="text-[10px] font-mono text-[var(--accent-brand)]">
                      {pricingPreview.alreadyOwned
                        ? 'Already Owned'
                        : pricingPreview.tierLabel}
                    </span>
                  </div>
                </div>
                <span className="font-mono font-bold text-[var(--ink-primary)] shrink-0">
                  {category === 'ICT_STUDENT'
                    ? 'FREE'
                    : pricingPreview.alreadyOwned
                    ? 'Owned'
                    : `₹${pricingPreview.nightFinal}`}
                </span>
              </label>

              {category !== 'ICT_STUDENT' && !pricingPreview.alreadyOwned && includeManzarNight && (
                <div className="space-y-1 pt-2 border-t border-[var(--border-subtle)] text-[11px] font-mono">
                  <div className="flex justify-between text-[var(--ink-muted)]">
                    <span>Base Ticket</span>
                    <span>₹{pricingPreview.nightBase}</span>
                  </div>
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-300">
                    <span>Competition Tier Discount ({pricingPreview.effectivePaid} paid)</span>
                    <span>-₹{pricingPreview.nightDiscount}</span>
                  </div>
                  {pricingPreview.nextTierHint && (
                    <p className="text-[10px] text-[var(--accent-brand)] pt-1">
                      {pricingPreview.nextTierHint}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="space-y-1.5 text-xs font-mono pt-1">
              <div className="flex justify-between text-[var(--ink-muted)]">
                <span>Competitions Subtotal</span>
                <span>₹{pricingPreview.compSubtotal}</span>
              </div>
              <div className="flex justify-between text-[var(--ink-muted)]">
                <span>Manzar Night Pass</span>
                <span>
                  {category === 'ICT_STUDENT' ? 'FREE (₹0)' : `₹${pricingPreview.nightFinal}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[var(--ink-primary)] pt-2.5 border-t border-[var(--border-subtle)]">
                <span>Total Payable</span>
                <span className="text-[var(--accent-brand)]">₹{pricingPreview.total}</span>
              </div>
            </div>

            {state?.authenticated ? (
              <button
                type="button"
                disabled={
                  submittingCheckout ||
                  externalLockedForCategory ||
                  (items.length === 0 && (!includeManzarNight || pricingPreview.alreadyOwned))
                }
                onClick={handleCheckout}
                className="w-full py-3.5 rounded-full bg-[#A06932] hover:bg-[#B57B3E] text-[#000000] font-extrabold text-xs uppercase tracking-widest transition-all shadow-lg cursor-pointer disabled:opacity-45 flex items-center justify-center gap-2"
              >
                {submittingCheckout ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Validating &amp; Processing...</span>
                  </>
                ) : (
                  <>
                    <span>
                      {pricingPreview.total === 0
                        ? 'Confirm Free Registration'
                        : `Proceed to Pay ₹${pricingPreview.total}`}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            ) : (
              <Link
                href="/register?redirect=/cart"
                className="w-full py-3.5 rounded-full bg-[#A06932] hover:bg-[#B57B3E] text-[#000000] font-extrabold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2"
              >
                <span>Sign In / Register to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
