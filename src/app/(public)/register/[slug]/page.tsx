'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import {
  Calendar,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Building,
  User,
  GraduationCap,
  Sparkles,
  Download,
  ArrowLeft,
  CreditCard,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';
import { OFFICIAL_MANZAR_EVENTS } from '@/features/events/repository';
import { registerGuestAction } from '@/features/registration/guest-action';

const ICT_DEPARTMENTS = [
  'Department of Chemical Engineering',
  'Department of Pharmaceutical Sciences & Technology',
  'Department of Food Engineering & Technology',
  'Department of Polymer and Surface Engineering',
  'Department of Oils, Oleochemicals & Surfactants',
  'Department of Dyestuff Technology',
  'Department of Fibres and Textile Processing Technology',
  'Department of Chemistry',
  'Department of Physics & Mathematics',
  'General / Humanities / Other',
];

const STUDY_YEARS = [
  'First Year (FE)',
  'Second Year (SE)',
  'Third Year (TE)',
  'Final Year (BE/BTech)',
  'Postgraduate (Masters)',
  'Doctoral (PhD)',
];

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function GuestRegisterPage({ params }: PageProps) {
  const { slug } = use(params);

  // Find event details
  const event = OFFICIAL_MANZAR_EVENTS.find((e) => e.slug === slug) || {
    title: slug.replace(/-/g, ' ').toUpperCase(),
    slug,
    registrationFee: 0,
    venue: 'Institute of Chemical Technology, Mumbai',
    startDate: new Date('2026-10-16T10:00:00Z'),
    category: { name: 'MANZAR Event', color: '#10b981' },
  };

  const isFree = Number(event.registrationFee) === 0;
  const isPastArchive = (event as any).isCurrentTenure === false || (event as any).status === 'COMPLETED';

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    isIctStudent: true,
    department: ICT_DEPARTMENTS[0],
    studyYear: STUDY_YEARS[0],
    rollNumber: '',
    collegeName: '',
    city: 'Mumbai',
    paymentMethod: 'upi',
  });

  const [step, setStep] = useState<'form' | 'success'>('form');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [ticketCode, setTicketCode] = useState('');
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [verificationUrl, setVerificationUrl] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await registerGuestAction({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        isIctStudent: formData.isIctStudent,
        department: formData.department,
        studyYear: formData.studyYear,
        rollNumber: formData.rollNumber,
        collegeName: formData.collegeName,
        city: formData.city,
        eventSlug: slug,
      });

      if (res.success && res.ticketCode) {
        setTicketCode(res.ticketCode);
        setQrDataUrl(res.qrDataUrl || '');
        setVerificationUrl(res.verificationUrl || `/verify/${res.ticketCode}`);
        setStep('success');
      } else {
        setErrorMessage(res.error || 'Registration failed. Please verify details and try again.');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Network error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-black text-white pt-28 pb-20 px-4 sm:px-6 md:px-12 selection:bg-amber-400 selection:text-black">
      {/* Background radial glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-indigo-600/10 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-3xl mx-auto relative z-10 space-y-8">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
          <Link href="/events" className="hover:text-amber-400 transition-colors flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Events</span>
          </Link>
          <span>/</span>
          <Link href={`/events/${slug}`} className="hover:text-amber-400 transition-colors capitalize">
            {event.title}
          </Link>
          <span>/</span>
          <span className="text-amber-400 font-bold">Fast Registration</span>
        </div>

        {/* Past Archive Notice */}
        {isPastArchive && (
          <div className="p-8 sm:p-12 rounded-3xl bg-slate-900/60 border border-slate-800 backdrop-blur-xl text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-slate-800/80 border border-slate-700 mx-auto flex items-center justify-center text-3xl">
              🏛️
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Past Edition Archive Event</h1>
              <p className="text-sm text-slate-400 max-w-lg mx-auto">
                <span className="text-white font-semibold">{event.title}</span> is preserved in the festival archives from previous editions. Registrations for past editions are concluded.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link
                href="/awaaz"
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald-600/30"
              >
                Join AWAAZ 21.0 Drives
              </Link>
              <Link
                href="/events"
                className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider transition-all"
              >
                View Full Lineup
              </Link>
            </div>
          </div>
        )}

        {/* Step 1: Guest Registration Form */}
        {!isPastArchive && step === 'form' && (
          <div className="space-y-8">
            {/* Event Summary Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800 backdrop-blur-xl shadow-2xl relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-400/10 text-amber-300 border border-amber-400/20 mb-2">
                    <Sparkles className="w-3 h-3" />
                    <span>MANZAR 21.0 Official Registration</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">{event.title}</h1>
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <span className="text-xs uppercase tracking-wider text-slate-400 font-mono block">Pass Fee</span>
                  <span className="text-2xl sm:text-3xl font-black font-mono text-emerald-400">
                    {isFree ? 'FREE / OPEN' : `₹${Number(event.registrationFee).toFixed(0)}`}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-xs sm:text-sm text-slate-300">
                <div className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>
                    {event.slug === 'joy-of-giving'
                      ? '28th September – 1st October 2026'
                      : (event as any).isCurrentTenure
                      ? 'Dates To Be Announced (TBA)'
                      : event.startDate
                      ? new Date(event.startDate).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })
                      : 'Dates TBA'}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-pink-400 shrink-0" />
                  <span>{event.venue || 'ICT Mumbai Campus'}</span>
                </div>
              </div>
            </div>

            {/* Error Banner */}
            {errorMessage && (
              <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Quick Guest Form (Zero Login Needed) */}
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-10 rounded-3xl bg-slate-900/40 border border-slate-800 backdrop-blur-xl shadow-2xl space-y-8"
            >
              <div>
                <h2 className="text-xl font-bold font-heading text-white flex items-center gap-2">
                  <User className="w-5 h-5 text-amber-400" />
                  <span>Basic Participant Details</span>
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Fast registration without prior account login. Your official digital pass will be saved to database and issued immediately.
                </p>
              </div>

              {/* Personal Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Full Name <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Full Name"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-400/80 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Email Address <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. name@ictmumbai.edu.in or gmail.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-400/80 transition-colors"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Phone / WhatsApp Number <span className="text-amber-400">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-mono text-slate-500">
                      +91
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      maxLength={10}
                      pattern="[0-9]{10}"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="98XXXXXXXX"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-14 pr-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-400/80 transition-colors font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Student Affiliation Toggle (ICTian vs Other College) */}
              <div className="space-y-4 pt-4 border-t border-slate-800/80">
                <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                  Are you a student of ICT Mumbai? <span className="text-amber-400">*</span>
                </label>

                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setFormData((p) => ({ ...p, isIctStudent: true }))}
                    className={`py-3.5 px-4 rounded-2xl border text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                      formData.isIctStudent
                        ? 'bg-amber-400/10 border-amber-400 text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.2)]'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <GraduationCap className="w-4 h-4" />
                    <span>Yes, ICT Student</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData((p) => ({ ...p, isIctStudent: false }))}
                    className={`py-3.5 px-4 rounded-2xl border text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                      !formData.isIctStudent
                        ? 'bg-indigo-500/10 border-indigo-400 text-indigo-300 shadow-[0_0_20px_rgba(99,102,241,0.2)]'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Building className="w-4 h-4" />
                    <span>Other College / Visitor</span>
                  </button>
                </div>

                {/* Conditional Fields: ICT Student */}
                {formData.isIctStudent ? (
                  <div className="p-5 rounded-2xl bg-amber-400/5 border border-amber-400/20 space-y-4 animate-in fade-in duration-300">
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase tracking-wider text-amber-300 mb-2">
                        ICT Academic Department <span className="text-amber-400">*</span>
                      </label>
                      <select
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400/80 transition-colors"
                      >
                        {ICT_DEPARTMENTS.map((dept) => (
                          <option key={dept} value={dept}>
                            {dept}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                          Year of Study
                        </label>
                        <select
                          name="studyYear"
                          value={formData.studyYear}
                          onChange={handleChange}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400/80 transition-colors"
                        >
                          {STUDY_YEARS.map((yr) => (
                            <option key={yr} value={yr}>
                              {yr}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                          Roll / Registration Number <span className="text-slate-500 font-normal">(Optional)</span>
                        </label>
                        <input
                          type="text"
                          name="rollNumber"
                          value={formData.rollNumber}
                          onChange={handleChange}
                          placeholder="e.g. 23CHE104"
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-400/80 transition-colors font-mono"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Conditional Fields: Other College / Visitor */
                  <div className="p-5 rounded-2xl bg-indigo-500/5 border border-indigo-500/20 space-y-4 animate-in fade-in duration-300">
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase tracking-wider text-indigo-300 mb-2">
                        College / University Name <span className="text-amber-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="collegeName"
                        required={!formData.isIctStudent}
                        value={formData.collegeName}
                        onChange={handleChange}
                        placeholder="e.g. VJTI, IIT Bombay, SPIT, HR College"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-400/80 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-300 mb-2">
                        City / Location
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="e.g. Mumbai, Pune, Navi Mumbai"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-400/80 transition-colors"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Payment Option or Free Verification */}
              <div className="space-y-4 pt-4 border-t border-slate-800/80">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold font-heading text-white flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-emerald-400" />
                    <span>Payment &amp; Pass Issuance</span>
                  </h3>
                  <span className="text-xs font-mono text-emerald-400 font-bold">
                    {isFree ? '100% FREE' : `Payable: ₹${Number(event.registrationFee).toFixed(0)}`}
                  </span>
                </div>

                {isFree ? (
                  <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3 text-xs text-emerald-200">
                    <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-white text-sm">Free Community Pass Sponsored by MANZAR 21.0</p>
                      <p className="mt-0.5 leading-relaxed text-emerald-200/80">
                        No payment or payment gateway required. Clicking submit saves your entry to the database and generates your live scannable pass.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                    <div className="flex justify-between items-center text-xs text-slate-400">
                      <span>Event Registration Fee</span>
                      <span className="font-mono text-white">₹{Number(event.registrationFee).toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-slate-400">
                      <span>Convenience &amp; Gateway Charges</span>
                      <span className="font-mono text-emerald-400">₹0 (Waived)</span>
                    </div>
                    <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-sm font-bold text-white">
                      <span>Total Amount</span>
                      <span className="font-mono text-emerald-400 text-lg">
                        ₹{Number(event.registrationFee).toFixed(0)}
                      </span>
                    </div>

                    <div className="pt-2">
                      <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-2">
                        Supported Payment Modes
                      </span>
                      <div className="flex flex-wrap gap-2 text-xs text-slate-300">
                        <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800">
                          UPI / QR Code
                        </span>
                        <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800">
                          Google Pay / PhonePe / Paytm
                        </span>
                        <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800">
                          Debit / Credit Card
                        </span>
                        <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800">NetBanking</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-black font-extrabold rounded-2xl shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:shadow-[0_0_40px_rgba(245,158,11,0.6)] hover:scale-[1.01] transition-all text-sm uppercase tracking-widest flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span>Saving &amp; Generating Pass...</span>
                ) : (
                  <>
                    <span>
                      {isFree
                        ? 'Confirm & Generate Free Pass'
                        : `Proceed to Pay ₹${Number(event.registrationFee).toFixed(0)} & Generate Pass`}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* Step 2: Instant Ticket & Real Scannable Pass Screen */}
        {step === 'success' && (
          <div className="p-8 sm:p-12 rounded-3xl bg-slate-900/90 border border-emerald-500/40 backdrop-blur-2xl shadow-[0_0_80px_rgba(16,185,129,0.15)] space-y-8 animate-in fade-in zoom-in-95 duration-500">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto text-2xl shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                ✓
              </div>
              <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-emerald-400 block pt-2">
                Registration Confirmed &amp; Saved
              </span>
              <h2 className="text-3xl sm:text-4xl font-black font-heading text-white">
                YOU&apos;RE ALL SET FOR MANZAR 21.0!
              </h2>
              <p className="text-sm text-slate-300 max-w-lg mx-auto">
                Your entry pass is registered in our database. Scan with any phone camera at gate entry to automatically verify and mark attendance!
              </p>
            </div>

            {/* Official Digital Pass Card with REAL Scannable QR Code */}
            <div className="p-6 sm:p-8 rounded-2xl bg-black border border-white/15 relative overflow-hidden shadow-2xl print:bg-white print:text-black">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-amber-400 font-bold uppercase block">
                    MANZAR 21.0 • OFFICIAL ENTRY PASS
                  </span>
                  <h3 className="text-2xl font-black font-heading text-white mt-0.5">{event.title}</h3>
                  <p className="text-xs text-slate-400">{event.venue}</p>
                </div>

                <div className="sm:text-right">
                  <span className="text-[10px] uppercase font-mono text-slate-500 block">Pass ID</span>
                  <span className="font-mono text-lg font-bold text-emerald-400">{ticketCode}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 pt-6 items-center">
                {/* Real Scannable QR Section */}
                <div className="sm:col-span-5 flex flex-col items-center justify-center p-4 bg-white rounded-2xl shadow-inner text-black text-center">
                  <div className="w-44 h-44 flex items-center justify-center bg-white p-1">
                    {qrDataUrl ? (
                      <img
                        src={qrDataUrl}
                        alt={`Entry QR Code for ${ticketCode}`}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <div className="w-40 h-40 bg-slate-100 flex items-center justify-center font-mono text-xs">
                        Generating QR...
                      </div>
                    )}
                  </div>
                  <span className="text-[11px] font-mono font-black tracking-widest mt-1 text-black">
                    {ticketCode}
                  </span>
                  <span className="text-[9px] text-slate-600 uppercase font-mono tracking-wider">
                    Scan with any phone camera
                  </span>
                </div>

                {/* Attendee Details */}
                <div className="sm:col-span-7 space-y-3 text-xs sm:text-sm">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider font-mono text-slate-500 block">
                        Participant
                      </span>
                      <span className="font-bold text-white text-base">{formData.name}</span>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase tracking-wider font-mono text-slate-500 block">
                        Contact Phone
                      </span>
                      <span className="font-mono text-slate-200">+91 {formData.phone}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-mono text-slate-500 block">
                      Institution / Dept
                    </span>
                    <span className="font-semibold text-slate-200">
                      {formData.isIctStudent
                        ? `ICT Mumbai (${formData.department})`
                        : `${formData.collegeName || 'Visitor'} (${formData.city})`}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-mono text-slate-500 block">
                      Registered Email
                    </span>
                    <span className="font-mono text-slate-300 break-all">{formData.email}</span>
                  </div>

                  <div className="pt-2 flex items-center justify-between border-t border-white/10">
                    <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-mono font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Database Verified &amp; Active</span>
                    </div>

                    {/* Test Gate Verification Link */}
                    <a
                      href={verificationUrl || `/verify/${ticketCode}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-mono text-amber-300 hover:text-white flex items-center gap-1 underline underline-offset-4"
                    >
                      <span>Simulate Volunteer Scan</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                onClick={handlePrint}
                className="px-6 py-3.5 bg-white hover:bg-slate-200 text-black font-extrabold rounded-xl transition-all text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg"
              >
                <Download className="w-4 h-4" />
                <span>Save / Print Ticket Pass</span>
              </button>

              <Link
                href="/events"
                className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all text-xs uppercase tracking-wider"
              >
                Explore Other Events
              </Link>

              <Link
                href="/awaaz"
                className="px-6 py-3.5 bg-emerald-950/80 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-500/40 rounded-xl transition-all text-xs uppercase tracking-wider"
              >
                View AWAAZ CSR Drives
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
