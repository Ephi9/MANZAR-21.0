'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAction } from 'next-safe-action/hooks';
import { preRegisterAction } from '@/features/auth/actions';
import { signInWithGooglePopup, isFirebaseConfigured } from '@/lib/firebase';
import { Mail, Lock, ArrowRight, Eye, EyeOff, Sparkles, X, CheckCircle2 } from 'lucide-react';

function getSafeRedirectUrl(url: string | null | undefined, fallback = '/dashboard'): string {
  if (!url || typeof url !== 'string') return fallback;
  const trimmed = url.trim();
  if (
    trimmed.startsWith('/') &&
    !trimmed.startsWith('//') &&
    !trimmed.startsWith('/\\') &&
    !trimmed.includes(':')
  ) {
    try {
      const base = typeof window !== 'undefined' ? window.location.origin : 'http://localhost';
      const parsed = new URL(trimmed, base);
      if (parsed.origin === base) {
        return parsed.pathname + parsed.search;
      }
    } catch {
      return fallback;
    }
  }
  return fallback;
}

interface Props {
  onClose?: () => void;
  isModal?: boolean;
  eventTitle?: string;
}

export function GeneralRegistrationForm({ onClose, isModal = false, eventTitle }: Props) {
  const router = useRouter();
  const [category, setCategory] = useState<'other_college' | 'alumni'>('other_college');
  const [instituteName, setInstituteName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const { execute, isExecuting } = useAction(preRegisterAction, {
    onSuccess: (data) => {
      if (data.data?.success) {
        setSuccessMessage('Pre-registration verified! Redirecting to festival dashboard...');
        setTimeout(() => {
          if (onClose) onClose();
          window.location.href = getSafeRedirectUrl(data.data?.redirectPath, '/dashboard');
        }, 800);
      } else {
        setServerError('Authentication failed. Please check your details.');
      }
    },
    onError: (err) => {
      setServerError(err.error?.serverError || 'Invalid credentials. Please try again.');
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    const formData = new FormData(e.currentTarget);
    const email = (formData.get('email') as string)?.trim().toLowerCase();
    const password = formData.get('password') as string;
    const cleanInstitute = (formData.get('instituteName') as string)?.trim() || instituteName.trim();

    if (!email || !password) {
      setServerError('Please enter both email and password.');
      return;
    }

    if (category === 'other_college' && !cleanInstitute) {
      setServerError('Please enter your Institute Name.');
      return;
    }

    execute({ email, password, category, instituteName: cleanInstitute });
  };

  const [googleLoading, setGoogleLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setServerError(null);

    const cleanInstitute = instituteName.trim();
    if (category === 'other_college' && !cleanInstitute) {
      setServerError('Please enter your Institute Name before continuing with Google.');
      return;
    }

    setGoogleLoading(true);

    const googleParams = new URLSearchParams({
      attendeeType: category,
      ...(cleanInstitute ? { instituteName: cleanInstitute } : {}),
    });

    const redirectToGoogleOAuth = () => {
      const origin = typeof window !== 'undefined' ? window.location.origin : '';
      const safeTarget = new URL(`/api/auth/google?${googleParams.toString()}`, origin);
      if (safeTarget.origin === origin) {
        window.location.assign(safeTarget.pathname + safeTarget.search);
      }
    };

    try {
      if (!isFirebaseConfigured) {
        redirectToGoogleOAuth();
        return;
      }
      const fbResult = await signInWithGooglePopup();
      if (fbResult.success && fbResult.idToken) {
        const res = await fetch('/api/auth/google', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            idToken: fbResult.idToken,
            attendeeType: category,
            instituteName: cleanInstitute,
          }),
        });
        const data = await res.json();
        if (data.success) {
          setSuccessMessage('Google verification confirmed! Redirecting...');
          setTimeout(() => {
            if (onClose) onClose();
            const safeDest = getSafeRedirectUrl(data.redirectPath, '/dashboard');
            router.push(safeDest);
            router.refresh();
          }, 600);
          return;
        } else {
          setServerError(data.error || 'Failed to authenticate via Google.');
        }
      } else {
        redirectToGoogleOAuth();
      }
    } catch (err: unknown) {
      console.error('Google sign-in error:', err);
      redirectToGoogleOAuth();
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div
      className={`w-full max-w-md mx-auto rounded-3xl bg-zinc-950/95 border border-white/15 backdrop-blur-2xl shadow-2xl text-white relative overflow-hidden ${
        isModal ? 'p-6 sm:p-8' : 'p-6 sm:p-8'
      }`}
    >
      {/* Ambient background glow */}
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

      {/* Header */}
      <div className="space-y-2 relative z-10 mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-500/10 text-amber-300 border border-amber-500/25">
          <Sparkles className="w-3 h-3 text-amber-400" />
          <span>MANZAR 21.0 Pre-Registration</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white tracking-tight">
          {eventTitle ? eventTitle : 'Pre-Register for Competitions'}
        </h2>

        <p className="text-xs text-zinc-400 leading-relaxed">
          Pre-register for MANZAR 21.0 competitions to receive early notification &amp; priority booking when registration opens. (Concert passes announced separately).
        </p>
      </div>

      {/* Success Notification */}
      {successMessage && (
        <div className="mb-4 p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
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

      {/* Form with Login details + Category */}
      <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
        {/* Additional Field: Alumni or Other Student */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
            Attendee Type
          </label>
          <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
            <button
              type="button"
              onClick={() => setCategory('other_college')}
              className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                category === 'other_college'
                  ? 'bg-amber-500 text-black shadow-sm font-bold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Other Student
            </button>
            <button
              type="button"
              onClick={() => setCategory('alumni')}
              className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                category === 'alumni'
                  ? 'bg-amber-500 text-black shadow-sm font-bold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Alumni
            </button>
          </div>
        </div>

        {/* Institute Name (Revealed if 'Other Student' selected) */}
        {category === 'other_college' && (
          <div className="space-y-1.5">
            <label className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300 flex items-center justify-between">
              <span>Institute Name <span className="text-amber-400">*</span></span>
              <span className="text-[10px] text-amber-400/80 font-normal">Required for other student</span>
            </label>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-colors focus-within:border-amber-400/70 focus-within:bg-amber-500/10">
              <input
                name="instituteName"
                type="text"
                required={category === 'other_college'}
                placeholder="Enter your college / university name"
                value={instituteName}
                onChange={(e) => setInstituteName(e.target.value)}
                className="w-full bg-transparent text-sm p-3.5 rounded-2xl focus:outline-none placeholder:text-zinc-600 text-white"
              />
            </div>
          </div>
        )}

        {/* Email Address */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-amber-400" />
            <span>Email Address</span>
          </label>
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-colors focus-within:border-amber-400/70 focus-within:bg-amber-500/10">
            <input
              name="email"
              type="email"
              required
              placeholder="Enter your email address"
              className="w-full bg-transparent text-sm p-3.5 rounded-2xl focus:outline-none placeholder:text-zinc-600 text-white"
            />
          </div>
        </div>

        {/* Password (Updated to Create Password) */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-amber-400" />
            <span>Create Password</span>
            <span className="text-amber-400">*</span>
          </label>
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-colors focus-within:border-amber-400/70 focus-within:bg-amber-500/10">
            <div className="relative flex items-center">
              <input
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="Create a secure password (min 6 chars)"
                className="w-full bg-transparent text-sm p-3.5 pr-12 rounded-2xl focus:outline-none placeholder:text-zinc-600 text-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isExecuting || googleLoading}
            className="w-full py-4 rounded-2xl bg-linear-to-r from-amber-500 via-orange-500 to-amber-600 text-black font-extrabold text-xs uppercase tracking-wider hover:opacity-95 transition-all shadow-lg shadow-orange-500/25 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
          >
            {isExecuting ? (
              <span className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                <span>Processing Pre-Registration...</span>
              </span>
            ) : (
              <>
                <span>Pre-Register for Competitions</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

        {/* Or Google Sign In */}
        <div className="relative flex items-center justify-center py-1">
          <span className="w-full border-t border-white/10" />
          <span className="px-3 text-[10px] font-mono uppercase text-zinc-500 bg-zinc-950 absolute">
            Or continue with
          </span>
        </div>

        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={googleLoading || isExecuting}
          className="w-full py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-medium text-xs flex items-center justify-center gap-2.5 transition-all cursor-pointer active:scale-[0.98] disabled:opacity-50"
        >
          {googleLoading ? (
            <span className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Connecting to Google...</span>
            </span>
          ) : (
            <>
              <svg className="w-4 h-4" viewBox="0 0 48 48">
                <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s12-5.373 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-2.641-.21-5.236-.611-7.743z"/>
                <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/>
                <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/>
                <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.022 35.026 44 30.038 44 24c0-2.641-.21-5.236-.611-7.743z"/>
              </svg>
              <span>Continue with Google</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}

export default GeneralRegistrationForm;
