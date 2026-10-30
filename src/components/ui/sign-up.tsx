'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, User, Mail, Phone, School, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';

export interface Testimonial {
  avatarSrc: string;
  name: string;
  handle: string;
  text: string;
}

interface SignUpPageProps {
  title?: React.ReactNode;
  description?: React.ReactNode;
  heroImageSrc?: string;
  testimonials?: Testimonial[];
  onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void;
  onSignInClick?: () => void;
  isLoading?: boolean;
  errorMessage?: string | null;
}

const GlassInputWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-2xl border border-border bg-foreground/5 backdrop-blur-sm transition-colors focus-within:border-amber-400/70 focus-within:bg-amber-500/10">
    {children}
  </div>
);

const TestimonialCard = ({ testimonial, delay }: { testimonial: Testimonial; delay: string }) => (
  <div
    className={`animate-testimonial ${delay} flex items-start gap-3 rounded-3xl bg-card/60 dark:bg-zinc-900/60 backdrop-blur-xl border border-white/10 p-5 w-64 shadow-2xl`}
  >
    <img src={testimonial.avatarSrc} className="h-10 w-10 object-cover rounded-2xl" alt={testimonial.name} />
    <div className="text-sm leading-snug">
      <p className="flex items-center gap-1 font-medium text-white">{testimonial.name}</p>
      <p className="text-muted-foreground text-xs">{testimonial.handle}</p>
      <p className="mt-1 text-foreground/80 text-xs">{testimonial.text}</p>
    </div>
  </div>
);

export const SignUpPage: React.FC<SignUpPageProps> = ({
  title = (
    <span className="font-light text-foreground tracking-tighter">
      Pre-Register for <span className="text-[var(--manzar-primary,#ea580c)] font-bold">MANZAR 21.0</span>
    </span>
  ),
  description = 'Create your festival delegate account to reserve official passes and receive live stage updates.',
  heroImageSrc = 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&h=900&fit=crop',
  testimonials = [],
  onSubmit,
  onSignInClick,
  isLoading = false,
  errorMessage = null,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');

  const getStrength = (pass: string) => {
    if (!pass) return { score: 0, label: '', color: 'bg-transparent' };
    if (pass.length < 6) return { score: 1, label: 'Weak', color: 'bg-red-500' };
    if (pass.length < 10 || !/[A-Z]/.test(pass) || !/[0-9]/.test(pass)) {
      return { score: 2, label: 'Medium', color: 'bg-amber-500' };
    }
    return { score: 3, label: 'Strong', color: 'bg-emerald-500' };
  };

  const strength = getStrength(password);

  return (
    <div className="min-h-[100dvh] flex flex-col md:flex-row font-sans w-full bg-background text-foreground selection:bg-amber-500 selection:text-black">
      {/* Left Column: Form Container */}
      <section className="flex-1 flex items-center justify-center p-6 sm:p-10 md:p-12 lg:p-14 overflow-y-auto">
        <div className="w-full max-w-md my-auto space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs font-mono uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              Official Delegate Pre-Registration
            </div>
            <h1 className="animate-element animate-delay-100 text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              {title}
            </h1>
            <p className="animate-element animate-delay-200 text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          </div>

          {errorMessage && (
            <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/25 text-red-400 text-xs flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form className="space-y-4" onSubmit={onSubmit}>
            {/* Full Name */}
            <div className="animate-element animate-delay-300 space-y-1.5">
              <label className="text-xs font-mono uppercase font-bold tracking-wider text-muted-foreground flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-amber-500" />
                <span>Full Name</span>
                <span className="text-amber-500">*</span>
              </label>
              <GlassInputWrapper>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  className="w-full bg-transparent text-sm p-4 rounded-2xl focus:outline-none placeholder:text-zinc-600 text-foreground"
                />
              </GlassInputWrapper>
            </div>

            {/* Email Address */}
            <div className="animate-element animate-delay-400 space-y-1.5">
              <label className="text-xs font-mono uppercase font-bold tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-amber-500" />
                <span>Email Address</span>
                <span className="text-amber-500">*</span>
              </label>
              <GlassInputWrapper>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="your.email@example.com"
                  className="w-full bg-transparent text-sm p-4 rounded-2xl focus:outline-none placeholder:text-zinc-600 text-foreground"
                />
              </GlassInputWrapper>
            </div>

            {/* Phone Number with +91 */}
            <div className="animate-element animate-delay-500 space-y-1.5">
              <label className="text-xs font-mono uppercase font-bold tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-amber-500" />
                <span>Phone Number</span>
                <span className="text-amber-500">*</span>
              </label>
              <GlassInputWrapper>
                <div className="relative flex items-center">
                  <div className="absolute left-3.5 px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono font-bold text-zinc-300 select-none">
                    +91
                  </div>
                  <input
                    name="phone"
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    className="w-full bg-transparent text-sm p-4 pl-16 rounded-2xl focus:outline-none placeholder:text-zinc-600 text-foreground font-mono"
                  />
                </div>
              </GlassInputWrapper>
            </div>

            {/* College / Institution Name */}
            <div className="animate-element animate-delay-600 space-y-1.5">
              <label className="text-xs font-mono uppercase font-bold tracking-wider text-muted-foreground flex items-center gap-1.5">
                <School className="w-3.5 h-3.5 text-amber-500" />
                <span>College / Institution</span>
                <span className="text-amber-500">*</span>
              </label>
              <GlassInputWrapper>
                <input
                  name="college"
                  type="text"
                  required
                  defaultValue="Institute of Chemical Technology, Mumbai"
                  placeholder="College or university name"
                  className="w-full bg-transparent text-sm p-4 rounded-2xl focus:outline-none placeholder:text-zinc-600 text-foreground"
                />
              </GlassInputWrapper>
            </div>

            {/* Password */}
            <div className="animate-element animate-delay-700 space-y-1.5">
              <label className="text-xs font-mono uppercase font-bold tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-amber-500" />
                <span>Password</span>
                <span className="text-amber-500">*</span>
              </label>
              <GlassInputWrapper>
                <div className="relative flex items-center">
                  <input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Minimum 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-transparent text-sm p-4 pr-12 rounded-2xl focus:outline-none placeholder:text-zinc-600 text-foreground"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </GlassInputWrapper>

              {password && (
                <div className="flex items-center gap-2 pt-1 px-1">
                  <div className="h-1 flex-1 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${strength.color} transition-all duration-300`}
                      style={{ width: `${(strength.score / 3) * 100}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400">{strength.label}</span>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div className="animate-element animate-delay-800 space-y-1.5">
              <label className="text-xs font-mono uppercase font-bold tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-amber-500" />
                <span>Confirm Password</span>
                <span className="text-amber-500">*</span>
              </label>
              <GlassInputWrapper>
                <input
                  name="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Re-enter your password"
                  className="w-full bg-transparent text-sm p-4 rounded-2xl focus:outline-none placeholder:text-zinc-600 text-foreground"
                />
              </GlassInputWrapper>
            </div>

            {/* Submit Button */}
            <div className="pt-2 animate-element animate-delay-900">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-black py-4 font-bold text-sm hover:opacity-95 transition-all shadow-lg shadow-orange-500/20 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Creating Festival Account...</span>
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

          {/* Already have an account footer */}
          <div className="pt-2 text-center text-xs text-muted-foreground font-mono">
            Already have an account?{' '}
            {onSignInClick ? (
              <button
                type="button"
                onClick={onSignInClick}
                className="text-amber-400 hover:underline font-bold transition-colors cursor-pointer"
              >
                Sign In here
              </button>
            ) : (
              <Link href="/login" className="text-amber-400 hover:underline font-bold transition-colors">
                Sign In here
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Right Column: Hero Visuals & Testimonials */}
      {heroImageSrc && (
        <section className="hidden md:flex flex-1 relative p-4 lg:p-6 items-center justify-center">
          <div
            className="absolute inset-4 lg:inset-6 rounded-3xl bg-cover bg-center overflow-hidden border border-white/10 shadow-2xl"
            style={{ backgroundImage: `url(${heroImageSrc})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/30 backdrop-blur-[1px]" />
          </div>

          {/* Floating Festival Badges & Testimonials */}
          {testimonials.length > 0 && (
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col sm:flex-row gap-4 px-6 w-full justify-center items-center z-10">
              <TestimonialCard testimonial={testimonials[0]} delay="animate-delay-1000" />
              {testimonials[1] && (
                <div className="hidden xl:flex">
                  <TestimonialCard testimonial={testimonials[1]} delay="animate-delay-1200" />
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export default SignUpPage;

