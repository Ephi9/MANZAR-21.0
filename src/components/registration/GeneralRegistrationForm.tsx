'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAction } from 'next-safe-action/hooks';
import { registerAction, loginAction } from '@/features/auth/actions';
import { User, Mail, Phone, School, Lock, ArrowRight, Eye, EyeOff, Sparkles, X, CheckCircle2 } from 'lucide-react';

interface Props {
  onClose?: () => void;
  isModal?: boolean;
  eventTitle?: string;
}

export function GeneralRegistrationForm({ onClose, isModal = false, eventTitle }: Props) {
  const router = useRouter();
  const [mode, setMode] = useState<'register' | 'login'>('register');
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Register action
  const { execute: executeRegister, isExecuting: isRegistering } = useAction(registerAction, {
    onSuccess: (data) => {
      if (data.data?.success) {
        setSuccessMessage('Pre-registration successful! Welcome to MANZAR 21.0.');
        setTimeout(() => {
          if (onClose) onClose();
          router.push('/dashboard');
        }, 1200);
      } else {
        setServerError('Pre-registration could not be completed. Please try again.');
      }
    },
    onError: (err) => {
      setServerError(err.error?.serverError || 'Registration failed. Please check your details.');
    },
  });

  // Login action
  const { execute: executeLogin, isExecuting: isLoggingIn } = useAction(loginAction, {
    onSuccess: (data) => {
      if (data.data?.success) {
        setSuccessMessage('Signed in successfully! Redirecting...');
        setTimeout(() => {
          if (onClose) onClose();
          window.location.href = data.data?.redirectPath || '/dashboard';
        }, 800);
      } else {
        setServerError('Login failed. Please check your credentials.');
      }
    },
    onError: (err) => {
      setServerError(err.error?.serverError || 'Invalid email or password.');
    },
  });

  const handleRegisterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    const formData = new FormData(e.currentTarget);
    const name = (formData.get('name') as string)?.trim();
    const email = (formData.get('email') as string)?.trim().toLowerCase();
    const phone = (formData.get('phone') as string)?.trim();
    const college = (formData.get('college') as string)?.trim() || 'Institute of Chemical Technology, Mumbai';
    const password = formData.get('password') as string;
    const confirmPassword = formData.get('confirmPassword') as string;

    if (password !== confirmPassword) {
      setServerError('Passwords do not match');
      return;
    }
    if (password.length < 8) {
      setServerError('Password must be at least 8 characters');
      return;
    }

    executeRegister({ name, email, phone, college, password });
  };

  const handleLoginSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    const formData = new FormData(e.currentTarget);
    const identifier = (formData.get('email') as string)?.trim();
    const password = formData.get('password') as string;

    executeLogin({ identifier, password });
  };

  const isSubmitting = isRegistering || isLoggingIn;

  return (
    <div
      className={`w-full max-w-xl mx-auto rounded-3xl bg-zinc-950/95 border border-white/15 backdrop-blur-2xl shadow-2xl text-white relative overflow-hidden ${
        isModal ? 'p-6 sm:p-8' : 'p-6 sm:p-10'
      }`}
    >
      {/* Ambient background glows */}
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-amber-500/15 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-orange-600/15 blur-[100px] rounded-full pointer-events-none" />

      {/* Close button if in modal */}
      {isModal && onClose && (
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer z-20"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>
      )}

      {/* Header Badge & Title */}
      <div className="space-y-3 relative z-10 mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/25">
          <Sparkles className="w-3 h-3 text-amber-400" />
          <span>Official MANZAR 21.0 Portal</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white tracking-tight">
          {mode === 'register' ? 'Festival Pre-Registration' : 'Delegate Sign In'}
        </h2>

        <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
          {eventTitle
            ? `Register your delegate account to get priority entry for ${eventTitle}.`
            : mode === 'register'
            ? 'Complete your pre-registration to receive priority delegate passes and festival alerts.'
            : 'Access your delegate dashboard to view festival passes and event schedules.'}
        </p>

        {/* Tab switcher */}
        <div className="flex p-1 rounded-2xl bg-white/5 border border-white/10 max-w-xs mt-4">
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setServerError(null);
            }}
            className={`flex-1 py-2 text-xs font-bold font-mono rounded-xl transition-all cursor-pointer ${
              mode === 'register'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Pre-Register
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setServerError(null);
            }}
            className={`flex-1 py-2 text-xs font-bold font-mono rounded-xl transition-all cursor-pointer ${
              mode === 'login'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Sign In
          </button>
        </div>
      </div>

      {/* Success Notification */}
      {successMessage && (
        <div className="mb-4 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="font-medium">{successMessage}</span>
        </div>
      )}

      {/* Error Alert */}
      {serverError && (
        <div className="mb-4 p-3.5 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Form Body */}
      <div className="relative z-10">
        {mode === 'register' ? (
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-amber-400" />
                <span>Full Name</span>
                <span className="text-amber-400">*</span>
              </label>
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-colors focus-within:border-amber-400/70 focus-within:bg-amber-500/10">
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  className="w-full bg-transparent text-sm p-3.5 rounded-2xl focus:outline-none placeholder:text-zinc-600 text-white"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                <span>Email Address</span>
                <span className="text-amber-400">*</span>
              </label>
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-colors focus-within:border-amber-400/70 focus-within:bg-amber-500/10">
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="your.email@example.com"
                  className="w-full bg-transparent text-sm p-3.5 rounded-2xl focus:outline-none placeholder:text-zinc-600 text-white"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>Phone Number</span>
                <span className="text-amber-400">*</span>
              </label>
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-colors focus-within:border-amber-400/70 focus-within:bg-amber-500/10">
                <div className="relative flex items-center">
                  <div className="absolute left-3.5 px-2 py-0.5 rounded bg-white/10 text-[11px] font-mono font-bold text-zinc-300 select-none">
                    +91
                  </div>
                  <input
                    name="phone"
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    className="w-full bg-transparent text-sm p-3.5 pl-16 rounded-2xl focus:outline-none placeholder:text-zinc-600 text-white font-mono"
                  />
                </div>
              </div>
            </div>

            {/* College */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
                <School className="w-3.5 h-3.5 text-amber-400" />
                <span>College / Institution</span>
                <span className="text-amber-400">*</span>
              </label>
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-colors focus-within:border-amber-400/70 focus-within:bg-amber-500/10">
                <input
                  name="college"
                  type="text"
                  required
                  defaultValue="Institute of Chemical Technology, Mumbai"
                  placeholder="College or university name"
                  className="w-full bg-transparent text-sm p-3.5 rounded-2xl focus:outline-none placeholder:text-zinc-600 text-white"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                <span>Password</span>
                <span className="text-amber-400">*</span>
              </label>
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-colors focus-within:border-amber-400/70 focus-within:bg-amber-500/10">
                <div className="relative flex items-center">
                  <input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Minimum 8 characters"
                    className="w-full bg-transparent text-sm p-3.5 pr-12 rounded-2xl focus:outline-none placeholder:text-zinc-600 text-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                <span>Confirm Password</span>
                <span className="text-amber-400">*</span>
              </label>
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-colors focus-within:border-amber-400/70 focus-within:bg-amber-500/10">
                <input
                  name="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Re-enter password"
                  className="w-full bg-transparent text-sm p-3.5 rounded-2xl focus:outline-none placeholder:text-zinc-600 text-white"
                />
              </div>
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-95 transition-all shadow-lg shadow-orange-500/25 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Submitting Pre-Registration...</span>
                  </span>
                ) : (
                  <>
                    <span>Complete Pre-Registration</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                <span>Email Address</span>
                <span className="text-amber-400">*</span>
              </label>
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-colors focus-within:border-amber-400/70 focus-within:bg-amber-500/10">
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="your.email@example.com"
                  className="w-full bg-transparent text-sm p-3.5 rounded-2xl focus:outline-none placeholder:text-zinc-600 text-white"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                <span>Password</span>
                <span className="text-amber-400">*</span>
              </label>
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-colors focus-within:border-amber-400/70 focus-within:bg-amber-500/10">
                <div className="relative flex items-center">
                  <input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Enter your password"
                    className="w-full bg-transparent text-sm p-3.5 pr-12 rounded-2xl focus:outline-none placeholder:text-zinc-600 text-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-2xl bg-white text-black font-extrabold text-xs uppercase tracking-wider hover:bg-zinc-200 transition-all shadow-lg disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Signing In...</span>
                  </span>
                ) : (
                  <>
                    <span>Sign In to Festival Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default GeneralRegistrationForm;
