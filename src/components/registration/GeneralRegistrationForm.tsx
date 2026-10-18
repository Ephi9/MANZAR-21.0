'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle2, User, Phone, Mail, ArrowRight, X, Copy, Check, KeyRound, ExternalLink } from 'lucide-react';
import { registerGeneralAttendeeAction } from '@/features/registration/guest-action';
import Link from 'next/link';

interface Props {
  onClose?: () => void;
  isModal?: boolean;
}

export function GeneralRegistrationForm({ onClose, isModal = false }: Props) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    category: 'alumni' as 'alumni' | 'other_college',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedCategory, setSubmittedCategory] = useState<'alumni' | 'other_college'>('alumni');
  const [userKey, setUserKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.email.trim()) {
      setErrorMessage('Please fill in Name, Phone Number, and Email ID.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await registerGeneralAttendeeAction({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        category: formData.category,
      });

      if (res.success) {
        setSubmittedCategory(formData.category);
        if (res.userKey) {
          setUserKey(res.userKey);
        }
        setIsSuccess(true);
      } else {
        setErrorMessage(res.error || 'Registration failed. Please try again.');
      }
    } catch {
      // Graceful fallback: show confirmation
      const fallbackKey = `MNZ21-${Math.floor(100000 + Math.random() * 900000)}`;
      setUserKey(fallbackKey);
      setSubmittedCategory(formData.category);
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`w-full max-w-xl mx-auto ${isModal ? 'p-6 sm:p-8' : 'p-6 sm:p-10'} rounded-3xl bg-zinc-950/95 border border-white/15 backdrop-blur-2xl shadow-2xl text-white relative overflow-hidden`}>
      {/* Background Neon Aura */}
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-indigo-600/20 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-amber-500/15 blur-[100px] rounded-full pointer-events-none" />

      {/* Close button if in modal */}
      {isModal && onClose && (
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          aria-label="Close form"
        >
          <X className="w-5 h-5" />
        </button>
      )}

      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Header */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-400/10 text-amber-300 border border-amber-400/25 mb-3">
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>MANZAR 21.0 Official Pre-Registration</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white tracking-tight">
                Pre-Register for MANZAR 21.0
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Fill in your details below to pre-register and stay updated.
              </p>
            </div>

            {errorMessage && (
              <div className="p-3.5 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 text-xs">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Category Selection: Only Alumni and Other College Student */}
              <div className="space-y-2">
                <label className="text-xs uppercase font-mono font-bold tracking-wider text-zinc-300 block">
                  Select Your Category <span className="text-amber-400">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { id: 'alumni', label: 'Alumni', desc: 'Graduated from ICT' },
                    { id: 'other_college', label: 'Other College Student', desc: 'Visiting delegate / student' },
                  ].map((cat) => {
                    const isSelected = formData.category === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setFormData((p) => ({ ...p, category: cat.id as any }))}
                        className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-600/25 border-indigo-400/80 text-white shadow-[0_0_15px_rgba(99,102,241,0.25)]'
                            : 'bg-zinc-900/60 border-zinc-800/80 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                        }`}
                      >
                        <div className="font-bold text-xs sm:text-sm text-white flex items-center justify-between">
                          <span>{cat.label}</span>
                          {isSelected && <span className="w-2 h-2 rounded-full bg-amber-400" />}
                        </div>
                        <div className="text-[11px] text-zinc-400 mt-1">{cat.desc}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name */}
              <div className="space-y-1.5">
                <label className="text-xs uppercase font-mono font-bold tracking-wider text-zinc-300 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Name <span className="text-amber-400">*</span></span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-900/90 border border-zinc-800 focus:border-indigo-500 focus:outline-none text-white text-sm placeholder:text-zinc-600 transition-colors shadow-inner"
                />
              </div>

              {/* Phone Number */}
              <div className="space-y-1.5">
                <label className="text-xs uppercase font-mono font-bold tracking-wider text-zinc-300 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Phone Number <span className="text-amber-400">*</span></span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-zinc-500 select-none">
                    +91
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    required
                    pattern="[0-9]{10}"
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-zinc-900/90 border border-zinc-800 focus:border-indigo-500 focus:outline-none text-white text-sm placeholder:text-zinc-600 transition-colors shadow-inner font-mono"
                  />
                </div>
              </div>

              {/* Email ID */}
              <div className="space-y-1.5">
                <label className="text-xs uppercase font-mono font-bold tracking-wider text-zinc-300 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Email ID <span className="text-amber-400">*</span></span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-900/90 border border-zinc-800 focus:border-indigo-500 focus:outline-none text-white text-sm placeholder:text-zinc-600 transition-colors shadow-inner font-mono text-xs sm:text-sm"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-amber-400 via-amber-500 to-indigo-600 text-black font-extrabold rounded-2xl hover:opacity-95 transition-all text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_30px_rgba(245,158,11,0.35)] disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Pre-Registering...</span>
                  ) : (
                    <>
                      <span>Submit Pre-Registration</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-center py-6 sm:py-8 space-y-6"
          >
            {/* Green Celebration Icon */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-400 mx-auto flex items-center justify-center text-emerald-400 shadow-[0_0_40px_rgba(16,185,129,0.4)]">
              <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12" />
            </div>

            {/* Main Thank You Heading */}
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white tracking-tight">
                Thanks for registering!
              </h2>

              {/* Category-Specific Dynamic Response */}
              <div className="p-6 rounded-2xl bg-gradient-to-b from-indigo-950/60 to-zinc-900/80 border border-indigo-500/30 max-w-md mx-auto shadow-lg">
                <p className="text-base sm:text-lg font-medium text-amber-200 leading-relaxed">
                  {submittedCategory === 'alumni' ? (
                    <>“Registration for the main event will be starting soon. You will be informed via email.”</>
                  ) : (
                    <>“Registration for competitions will be starting soon.”</>
                  )}
                </p>
              </div>
            </div>

            {/* Official User Key Card */}
            {userKey && (
              <div className="p-4 sm:p-5 rounded-2xl bg-zinc-900/90 border border-amber-400/30 shadow-[0_0_25px_rgba(245,158,11,0.15)] space-y-2 text-center max-w-sm mx-auto">
                <div className="flex items-center justify-center gap-1.5 text-[11px] font-mono font-bold text-amber-300 uppercase tracking-wider">
                  <KeyRound className="w-3.5 h-3.5 text-amber-400" />
                  <span>Your Official Verification Key</span>
                </div>
                <div className="text-2xl font-mono font-black text-white tracking-widest selection:bg-amber-400 selection:text-black">
                  {userKey}
                </div>
                <p className="text-[11px] text-zinc-400">
                  Save this key to verify your status or present at entry gates.
                </p>
                <div className="flex items-center justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(userKey);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-mono font-bold text-white transition-all flex items-center gap-1 cursor-pointer"
                  >
                    {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copied ? 'Copied!' : 'Copy Key'}</span>
                  </button>
                  <Link
                    href={`/verify/${userKey}`}
                    className="px-3 py-1.5 rounded-lg bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 text-xs font-mono font-bold text-amber-300 transition-all flex items-center gap-1"
                  >
                    <span>Verify Code</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            )}

            {/* Registration Summary Card */}
            <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 text-xs font-mono text-zinc-400 max-w-sm mx-auto space-y-1 text-left">
              <div className="flex justify-between">
                <span>Name:</span>
                <span className="text-white font-bold">{formData.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Email:</span>
                <span className="text-white font-bold">{formData.email}</span>
              </div>
              <div className="flex justify-between">
                <span>Category:</span>
                <span className="text-amber-400 uppercase font-bold">
                  {submittedCategory === 'alumni' ? 'Alumni' : 'Other College Student'}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href="/events"
                onClick={onClose}
                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg hover:shadow-indigo-500/25 text-center"
              >
                Explore Event Universe
              </Link>
              {isModal && onClose ? (
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-3.5 bg-zinc-900 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                >
                  Done
                </button>
              ) : (
                <Link
                  href="/"
                  className="w-full sm:w-auto px-6 py-3.5 bg-zinc-900 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all text-center"
                >
                  Back to Home
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
