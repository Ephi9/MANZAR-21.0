'use client';

import React, { useState } from 'react';
import { Eye, EyeOff, Info } from 'lucide-react';

// --- HELPER COMPONENTS (ICONS) ---

const GoogleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 48 48">
    <path
      fill="#FFC107"
      d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s12-5.373 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-2.641-.21-5.236-.611-7.743z"
    />
    <path
      fill="#FF3D00"
      d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
    />
    <path
      fill="#4CAF50"
      d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
    />
    <path
      fill="#1976D2"
      d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.022 35.026 44 30.038 44 24c0-2.641-.21-5.236-.611-7.743z"
    />
  </svg>
);

// --- TYPE DEFINITIONS ---

export interface Testimonial {
  avatarSrc: string;
  name: string;
  handle: string;
  text: string;
}

export type AuthMode = 'signin' | 'signup';

interface SignInPageProps {
  initialMode?: AuthMode;
  heroImageSrc?: string;
  testimonials?: Testimonial[];
  onSubmit?: (data: { email: string; password: string; category: 'other_college' | 'alumni'; mode: AuthMode }) => void;
  onGoogleSignIn?: (category: 'other_college' | 'alumni') => void;
  onResetPassword?: () => void;
  isLoading?: boolean;
  errorMessage?: string | null;
  googleErrorMessage?: string | null;
}

// --- SUB-COMPONENTS ---

const GlassInputWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-2xl border border-border bg-foreground/5 backdrop-blur-sm transition-all duration-200 focus-within:border-amber-400/70 focus-within:bg-amber-500/10 focus-within:shadow-[0_0_15px_rgba(245,158,11,0.15)]">
    {children}
  </div>
);

const TestimonialCard = ({ testimonial, delay }: { testimonial: Testimonial; delay: string }) => (
  <div
    className={`animate-testimonial ${delay} flex items-start gap-3 rounded-3xl bg-card/60 dark:bg-zinc-900/60 backdrop-blur-xl border border-white/10 p-5 w-64 shadow-2xl transition-transform duration-200 hover:scale-[1.02]`}
  >
    <img src={testimonial.avatarSrc} className="h-10 w-10 object-cover rounded-2xl" alt={testimonial.name} />
    <div className="text-sm leading-snug">
      <p className="flex items-center gap-1 font-medium text-white">{testimonial.name}</p>
      <p className="text-muted-foreground text-xs">{testimonial.handle}</p>
      <p className="mt-1 text-foreground/80 text-xs">{testimonial.text}</p>
    </div>
  </div>
);

// --- MAIN COMPONENT ---

export const SignInPage: React.FC<SignInPageProps> = ({
  initialMode = 'signup',
  heroImageSrc,
  testimonials = [],
  onSubmit,
  onGoogleSignIn,
  onResetPassword,
  isLoading = false,
  errorMessage = null,
  googleErrorMessage = null,
}) => {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [category, setCategory] = useState<'other_college' | 'alumni'>('other_college');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit({ email, password, category, mode });
    }
  };

  const handleGoogleClick = () => {
    if (onGoogleSignIn) {
      onGoogleSignIn(category);
    } else {
      window.location.href = `/api/auth/google?attendeeType=${category}`;
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col md:flex-row font-sans w-full bg-background text-foreground selection:bg-amber-500 selection:text-black">
      {/* Left column: auth form */}
      <section className="flex-1 flex items-center justify-center p-6 sm:p-10 md:p-12 overflow-y-auto">
        <div className="w-full max-w-md my-auto space-y-6">
          {/* Header Title */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs font-mono uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              {mode === 'signup' ? 'Official Delegate Pre-Registration' : 'Attendee & Admin Portal'}
            </div>
            <h1 className="animate-element animate-delay-50 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              {mode === 'signup' ? (
                <>
                  Join <span className="text-[var(--manzar-primary,#ea580c)]">MANZAR 21.0</span>
                </>
              ) : (
                <>
                  Welcome <span className="text-[var(--manzar-primary,#ea580c)]">Back</span>
                </>
              )}
            </h1>
            <p className="animate-element animate-delay-100 text-sm text-muted-foreground leading-relaxed">
              {mode === 'signup'
                ? 'Pre-register with your login credentials to reserve passes and receive priority updates.'
                : 'Sign in to access your festival dashboard, QR passes, and event schedule.'}
            </p>
          </div>

          {/* Mode Switcher Tabs: Sign Up vs Sign In */}
          <div className="animate-element animate-delay-150 flex p-1 rounded-2xl border border-border bg-foreground/5 backdrop-blur-sm">
            <button
              type="button"
              onClick={() => setMode('signup')}
              className={`flex-1 py-2.5 text-xs font-bold font-mono rounded-xl transition-all duration-200 cursor-pointer active:scale-[0.98] ${
                mode === 'signup'
                  ? 'bg-amber-500 text-black shadow-md'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Sign Up (Pre-Register)
            </button>
            <button
              type="button"
              onClick={() => setMode('signin')}
              className={`flex-1 py-2.5 text-xs font-bold font-mono rounded-xl transition-all duration-200 cursor-pointer active:scale-[0.98] ${
                mode === 'signin'
                  ? 'bg-amber-500 text-black shadow-md'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Sign In
            </button>
          </div>

          {/* Error Message Alert */}
          {errorMessage && (
            <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Google Error Message Alert */}
          {googleErrorMessage && (
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs space-y-1">
              <div className="flex items-center gap-2 font-bold font-mono uppercase text-[11px]">
                <Info size={14} className="text-amber-400 shrink-0" />
                <span>Google Sign-In Setup Note</span>
              </div>
              <p className="text-zinc-300 leading-relaxed">{googleErrorMessage}</p>
            </div>
          )}

          <form className="space-y-4" onSubmit={handleFormSubmit}>
            {/* Additional Field for Sign Up / Pre-Register: Attendee Type */}
            {mode === 'signup' && (
              <div className="animate-element animate-delay-200 space-y-1.5">
                <label className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
                  Attendee Type <span className="text-amber-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl border border-border bg-foreground/5 backdrop-blur-sm">
                  <button
                    type="button"
                    onClick={() => setCategory('other_college')}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer active:scale-[0.98] ${
                      category === 'other_college'
                        ? 'bg-amber-500 text-black shadow-sm font-bold'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    Other Student
                  </button>
                  <button
                    type="button"
                    onClick={() => setCategory('alumni')}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer active:scale-[0.98] ${
                      category === 'alumni'
                        ? 'bg-amber-500 text-black shadow-sm font-bold'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    Alumni
                  </button>
                </div>
              </div>
            )}

            {/* Email Address */}
            <div className="animate-element animate-delay-250 space-y-1.5">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
                Email Address <span className="text-amber-500">*</span>
              </label>
              <GlassInputWrapper>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent text-sm p-4 rounded-2xl focus:outline-none placeholder:text-zinc-600 text-foreground"
                />
              </GlassInputWrapper>
            </div>

            {/* Password */}
            <div className="animate-element animate-delay-300 space-y-1.5">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
                Password <span className="text-amber-500">*</span>
              </label>
              <GlassInputWrapper>
                <div className="relative flex items-center">
                  <input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder={mode === 'signup' ? 'Minimum 6 characters' : 'Enter your password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-transparent text-sm p-4 pr-12 rounded-2xl focus:outline-none placeholder:text-zinc-600 text-foreground"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 flex items-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </GlassInputWrapper>
            </div>

            {/* Options */}
            <div className="animate-element animate-delay-350 flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input type="checkbox" name="rememberMe" defaultChecked className="rounded border-zinc-700 accent-amber-500" />
                <span className="text-foreground/80">Keep me signed in</span>
              </label>
              {mode === 'signin' && onResetPassword && (
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    onResetPassword();
                  }}
                  className="hover:underline text-amber-400 transition-colors"
                >
                  Reset password
                </a>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="animate-element animate-delay-400 btn-elastic w-full rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-black py-4 font-bold text-sm shadow-lg shadow-orange-500/20 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wider active:scale-[0.98]"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Processing...</span>
                  </span>
                ) : (
                  <span>{mode === 'signup' ? 'Create Account & Pre-Register' : 'Sign In'}</span>
                )}
              </button>
            </div>
          </form>

          {/* Social Divider */}
          <div className="animate-element animate-delay-450 relative flex items-center justify-center py-2">
            <span className="w-full border-t border-border"></span>
            <span className="px-4 text-xs font-mono uppercase text-muted-foreground bg-background absolute">
              Or continue with
            </span>
          </div>

          {/* Google Button */}
          <button
            type="button"
            onClick={handleGoogleClick}
            className="animate-element animate-delay-500 btn-elastic w-full flex items-center justify-center gap-3 border border-border rounded-2xl py-3.5 hover:bg-secondary cursor-pointer text-sm font-medium active:scale-[0.98]"
          >
            <GoogleIcon />
            <span>Continue with Google</span>
          </button>

          {/* Bottom Switcher Link */}
          <p className="animate-element animate-delay-550 text-center text-xs text-muted-foreground font-mono">
            {mode === 'signup' ? (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setMode('signin')}
                  className="text-amber-400 hover:underline font-bold transition-colors cursor-pointer"
                >
                  Sign In here
                </button>
              </>
            ) : (
              <>
                New to MANZAR?{' '}
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className="text-amber-400 hover:underline font-bold transition-colors cursor-pointer"
                >
                  Sign Up &amp; Pre-Register
                </button>
              </>
            )}
          </p>
        </div>
      </section>

      {/* Right column: hero image + testimonials */}
      {heroImageSrc && (
        <section className="hidden md:flex flex-1 relative p-4 lg:p-6 items-center justify-center">
          <div
            className="animate-slide-right animate-delay-200 absolute inset-4 lg:inset-6 rounded-3xl bg-cover bg-center overflow-hidden border border-white/10 shadow-2xl"
            style={{ backgroundImage: `url(${heroImageSrc})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/30 backdrop-blur-[1px]" />
          </div>
          {testimonials.length > 0 && (
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4 px-6 w-full justify-center z-10">
              <TestimonialCard testimonial={testimonials[0]} delay="animate-delay-400" />
              {testimonials[1] && (
                <div className="hidden xl:flex">
                  <TestimonialCard testimonial={testimonials[1]} delay="animate-delay-500" />
                </div>
              )}
              {testimonials[2] && (
                <div className="hidden 2xl:flex">
                  <TestimonialCard testimonial={testimonials[2]} delay="animate-delay-600" />
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export default SignInPage;
