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
  onSubmit?: (data: {
    email: string;
    password: string;
    category: 'ict_student' | 'other_college' | 'alumni';
    mode: AuthMode;
    instituteName?: string;
  }) => void;
  onGoogleSignIn?: (data: {
    category: 'ict_student' | 'other_college' | 'alumni';
    instituteName?: string;
  }) => void;
  onResetPassword?: () => void;
  isLoading?: boolean;
  errorMessage?: string | null;
  googleErrorMessage?: string | null;
}

// --- SUB-COMPONENTS ---

const GlassInputWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-xl sm:rounded-2xl border border-border bg-foreground/5 backdrop-blur-sm transition-all duration-200 focus-within:border-amber-400/70 focus-within:bg-amber-500/10 focus-within:shadow-[0_0_15px_rgba(245,158,11,0.15)]">
    {children}
  </div>
);

const TestimonialCard = ({ testimonial, delay }: { testimonial: Testimonial; delay: string }) => (
  <div
    className={`animate-testimonial ${delay} flex items-start gap-3 rounded-3xl bg-card/60 dark:bg-zinc-900/60 backdrop-blur-xl border border-white/10 p-4 sm:p-5 w-60 sm:w-64 shadow-2xl transition-transform duration-200 hover:scale-[1.02]`}
  >
    <img src={testimonial.avatarSrc} className="h-9 w-9 sm:h-10 sm:w-10 object-cover rounded-2xl" alt={testimonial.name} />
    <div className="text-xs sm:text-sm leading-snug">
      <p className="flex items-center gap-1 font-medium text-white">{testimonial.name}</p>
      <p className="text-muted-foreground text-[10px] sm:text-xs">{testimonial.handle}</p>
      <p className="mt-1 text-foreground/80 text-[11px] sm:text-xs">{testimonial.text}</p>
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
  const [category, setCategory] = useState<'ict_student' | 'other_college' | 'alumni'>('other_college');
  const [instituteName, setInstituteName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [clientError, setClientError] = useState<string | null>(null);

  const activeError = clientError || errorMessage;

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setClientError(null);

    if (mode === 'signup' && category === 'other_college' && !instituteName.trim()) {
      setClientError('Please enter your Institute Name.');
      return;
    }

    if (onSubmit) {
      onSubmit({ email, password, category, mode, instituteName: instituteName.trim() });
    }
  };

  const handleGoogleClick = () => {
    setClientError(null);

    // Mandate attendee type & institute name only for sign up
    if (mode === 'signup' && category === 'other_college' && !instituteName.trim()) {
      setClientError('Please enter your Institute Name and confirm your Attendee Type before continuing with Google.');
      return;
    }

    if (onGoogleSignIn) {
      onGoogleSignIn({ category, instituteName: mode === 'signup' ? instituteName.trim() : undefined });
    } else {
      const params = new URLSearchParams({
        mode,
        ...(mode === 'signup' ? { attendeeType: category } : {}),
        ...(mode === 'signup' && category === 'other_college' && instituteName.trim() ? { instituteName: instituteName.trim() } : {}),
      });
      window.location.href = `/api/auth/google?${params.toString()}`;
    }
  };

  return (
    <div className="min-h-[100dvh] md:h-screen md:max-h-screen md:overflow-hidden flex flex-col md:flex-row font-sans w-full bg-background text-foreground selection:bg-amber-500 selection:text-black">
      {/* Left column: auth form with dynamic auto-fit scaling */}
      <section className="flex-1 flex flex-col items-center justify-center p-3 sm:p-4 md:p-5 lg:p-6 [@media(min-height:860px)]:p-8 [@media(max-height:720px)]:p-3 [@media(max-height:640px)]:p-2 h-full overflow-y-auto">
        <div className="w-full max-w-[420px] m-auto py-1 sm:py-2 space-y-2 sm:space-y-2.5 [@media(min-height:860px)]:space-y-3.5 [@media(max-height:720px)]:space-y-1.5 [@media(max-height:640px)]:space-y-1">
          {/* Header Title */}
          <div className="space-y-0.5 sm:space-y-1 [@media(min-height:860px)]:space-y-1.5">
            <div className="inline-flex items-center gap-1 sm:gap-1.5 px-2 py-0.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-[9px] sm:text-[10px] font-mono uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              {mode === 'signup' ? 'Competitions Official Registration' : 'Official Delegate Portal'}
            </div>
            <h1 className="animate-element animate-delay-50 text-xl sm:text-2xl lg:text-3xl [@media(min-height:860px)]:text-4xl font-extrabold tracking-tight leading-tight">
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
            <p className="animate-element animate-delay-100 text-[11px] sm:text-xs [@media(min-height:860px)]:text-sm text-muted-foreground leading-snug">
              {mode === 'signup'
                ? 'Register for MANZAR 21.0 Competitions (9–12 Jan 2027) to confirm your participation slots and festival passes.'
                : 'Sign in to access your festival dashboard, priority passes, and event schedule.'}
            </p>
          </div>

          {/* Mode Switcher Tabs: Sign Up vs Sign In */}
          <div className="animate-element animate-delay-150 flex p-0.5 rounded-xl border border-border bg-foreground/5 backdrop-blur-sm">
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setClientError(null);
              }}
              className={`flex-1 py-1 sm:py-1.5 text-[11px] sm:text-xs font-bold font-mono rounded-lg transition-all duration-200 cursor-pointer active:scale-[0.98] ${
                mode === 'signup'
                  ? 'bg-amber-500 text-black shadow-md'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Sign Up (Register)
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signin');
                setClientError(null);
              }}
              className={`flex-1 py-1 sm:py-1.5 text-[11px] sm:text-xs font-bold font-mono rounded-lg transition-all duration-200 cursor-pointer active:scale-[0.98] ${
                mode === 'signin'
                  ? 'bg-amber-500 text-black shadow-md'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Sign In
            </button>
          </div>

          {/* Error Message Alert */}
          {activeError && (
            <div className="p-2 sm:p-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-[11px] sm:text-xs flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
              <span className="leading-tight">{activeError}</span>
            </div>
          )}

          {/* Google Error Message Alert */}
          {googleErrorMessage && (
            <div className="p-2 sm:p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] sm:text-xs space-y-1">
              <div className="flex items-center gap-2 font-bold font-mono uppercase text-[10px]">
                <Info size={12} className="text-amber-400 shrink-0" />
                <span>Google Sign-In Setup Note</span>
              </div>
              <p className="text-zinc-300 leading-snug text-[10px] sm:text-[11px]">{googleErrorMessage}</p>
            </div>
          )}

          <form className="space-y-1.5 sm:space-y-2 [@media(min-height:860px)]:space-y-2.5 [@media(max-height:720px)]:space-y-1.5 [@media(max-height:640px)]:space-y-1" onSubmit={handleFormSubmit} noValidate>
            {/* Additional Field for Sign Up / Pre-Register: Attendee Type */}
            {mode === 'signup' && (
              <div className="animate-element animate-delay-200 space-y-0.5 sm:space-y-1">
                <label className="text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                  Attendee Type <span className="text-amber-500">*</span>
                </label>
                <div className="grid grid-cols-3 gap-1 p-0.5 rounded-xl border border-border bg-foreground/5 backdrop-blur-sm">
                  <button
                    type="button"
                    onClick={() => {
                      setCategory('ict_student');
                      if (clientError) setClientError(null);
                    }}
                    className={`py-1 sm:py-1.5 px-2 rounded-lg text-[10px] sm:text-xs font-semibold transition-all duration-200 cursor-pointer active:scale-[0.98] ${
                      category === 'ict_student'
                        ? 'bg-amber-500 text-black shadow-sm font-bold'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    ICT Student
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCategory('other_college');
                      if (clientError) setClientError(null);
                    }}
                    className={`py-1 sm:py-1.5 px-2 rounded-lg text-[10px] sm:text-xs font-semibold transition-all duration-200 cursor-pointer active:scale-[0.98] ${
                      category === 'other_college'
                        ? 'bg-amber-500 text-black shadow-sm font-bold'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    Other Student
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCategory('alumni');
                      if (clientError) setClientError(null);
                    }}
                    className={`py-1 sm:py-1.5 px-2 rounded-lg text-[10px] sm:text-xs font-semibold transition-all duration-200 cursor-pointer active:scale-[0.98] ${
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

            {/* ICT Student Notice Indicator */}
            {mode === 'signup' && category === 'ict_student' && (
              <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] sm:text-[11px] font-mono flex items-center gap-1.5">
                <span>🎓</span>
                <span>Institute of Chemical Technology, Mumbai</span>
              </div>
            )}

            {/* Institute Name: Revealed if opted "Other Student" */}
            {mode === 'signup' && category === 'other_college' && (
              <div className="animate-element space-y-0.5 sm:space-y-1">
                <label className="text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
                  <span>
                    Institute Name <span className="text-amber-500">*</span>
                  </span>
                  <span className="text-[9px] text-amber-400/80 font-normal capitalize">
                    Required for student delegate
                  </span>
                </label>
                <GlassInputWrapper>
                  <input
                    name="instituteName"
                    type="text"
                    required={category === 'other_college'}
                    placeholder="Enter your college / institute name"
                    value={instituteName}
                    onChange={(e) => {
                      setInstituteName(e.target.value);
                      if (clientError) setClientError(null);
                    }}
                    className="w-full bg-transparent text-xs sm:text-sm p-2 sm:p-2.5 rounded-xl focus:outline-none placeholder:text-zinc-600 text-foreground"
                  />
                </GlassInputWrapper>
              </div>
            )}

            {/* Email Address */}
            <div className="animate-element animate-delay-250 space-y-0.5 sm:space-y-1">
              <label className="text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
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
                  className="w-full bg-transparent text-xs sm:text-sm p-2 sm:p-2.5 rounded-xl focus:outline-none placeholder:text-zinc-600 text-foreground"
                />
              </GlassInputWrapper>
            </div>

            {/* Password: Title updated to "Create Password" for signup */}
            <div className="animate-element animate-delay-300 space-y-0.5 sm:space-y-1">
              <label className="text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                {mode === 'signup' ? 'Create Password' : 'Password'} <span className="text-amber-500">*</span>
              </label>
              <GlassInputWrapper>
                <div className="relative flex items-center">
                  <input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder={mode === 'signup' ? 'Create a secure password (min 6 chars)' : 'Enter your password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-transparent text-xs sm:text-sm p-2 sm:p-2.5 pr-9 rounded-xl focus:outline-none placeholder:text-zinc-600 text-foreground"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2.5 sm:right-3 flex items-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </GlassInputWrapper>
            </div>

            {/* Options */}
            <div className="animate-element animate-delay-350 flex items-center justify-between text-[10px] sm:text-[11px] pt-0.5">
              <label className="flex items-center gap-1.5 cursor-pointer select-none">
                <input type="checkbox" name="rememberMe" defaultChecked className="rounded border-zinc-700 accent-amber-500 w-3 h-3" />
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
            <div className="pt-0.5 sm:pt-1">
              <button
                type="submit"
                disabled={isLoading}
                className="animate-element animate-delay-400 btn-elastic w-full rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-black py-2 sm:py-2.5 font-bold text-xs sm:text-sm shadow-md shadow-orange-500/20 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wider active:scale-[0.98]"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Processing...</span>
                  </span>
                ) : (
                  <span>{mode === 'signup' ? 'Register for Competitions' : 'Sign In'}</span>
                )}
              </button>
            </div>
          </form>

          {/* Social Divider */}
          <div className="animate-element animate-delay-450 relative flex items-center justify-center py-0.5 sm:py-1">
            <span className="w-full border-t border-border"></span>
            <span className="px-2.5 text-[9px] sm:text-[10px] font-mono uppercase text-muted-foreground bg-background absolute">
              Or continue with
            </span>
          </div>

          {/* Google Button */}
          <button
            type="button"
            onClick={handleGoogleClick}
            className="animate-element animate-delay-500 btn-elastic w-full flex items-center justify-center gap-2 border border-border rounded-xl py-2 sm:py-2.5 hover:bg-secondary cursor-pointer text-xs sm:text-sm font-medium active:scale-[0.98]"
          >
            <GoogleIcon />
            <span>Continue with Google</span>
          </button>

          {/* Bottom Switcher Link */}
          <p className="animate-element animate-delay-550 text-center text-[10px] sm:text-[11px] text-muted-foreground font-mono">
            {mode === 'signup' ? (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signin');
                    setClientError(null);
                  }}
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
                  onClick={() => {
                    setMode('signup');
                    setClientError(null);
                  }}
                  className="text-amber-400 hover:underline font-bold transition-colors cursor-pointer"
                >
                  Sign Up &amp; Register
                </button>
              </>
            )}
          </p>
        </div>
      </section>

      {/* Right column: atmospheric hero image with dynamic height */}
      {heroImageSrc && (
        <section className="hidden md:flex flex-1 relative p-3 sm:p-4 lg:p-6 items-center justify-center h-full max-h-[100dvh]">
          <div
            className="animate-slide-right animate-delay-200 absolute inset-3 sm:inset-4 lg:inset-6 rounded-3xl bg-cover bg-center overflow-hidden border border-white/10 shadow-2xl"
            style={{ backgroundImage: `url(${heroImageSrc})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/30 backdrop-blur-[1px]" />
          </div>
          {testimonials.length > 0 && (
            <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex gap-3 px-4 sm:px-6 w-full justify-center z-10">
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
