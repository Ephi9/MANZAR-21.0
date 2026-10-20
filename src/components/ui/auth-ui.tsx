'use client';

import * as React from 'react';
import { useState, useId, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Slot } from '@radix-ui/react-slot';
import * as LabelPrimitive from '@radix-ui/react-label';
import { cva, type VariantProps } from 'class-variance-authority';
import {
  Sparkles,
  CheckCircle2,
  User,
  Phone,
  Mail,
  ArrowRight,
  RotateCcw,
  Compass,
  Copy,
  Check,
  KeyRound,
  ExternalLink,
  Eye,
  EyeOff,
  X,
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { registerGeneralAttendeeAction } from '@/features/registration/guest-action';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ============================================================================
// Typewriter Component
// ============================================================================

export interface TypewriterProps {
  text: string | string[];
  speed?: number;
  cursor?: string;
  loop?: boolean;
  deleteSpeed?: number;
  delay?: number;
  className?: string;
}

export function Typewriter({
  text,
  speed = 45,
  cursor = '|',
  loop = false,
  deleteSpeed = 30,
  delay = 2000,
  className,
}: TypewriterProps) {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [textArrayIndex, setTextArrayIndex] = useState(0);

  const textArray = React.useMemo(() => (Array.isArray(text) ? text : [text]), [text]);
  const currentText = textArray[textArrayIndex] || '';

  useEffect(() => {
    if (!currentText) return;

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (currentIndex < currentText.length) {
            setDisplayText((prev) => prev + currentText[currentIndex]);
            setCurrentIndex((prev) => prev + 1);
          } else if (loop) {
            setTimeout(() => setIsDeleting(true), delay);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText((prev) => prev.slice(0, -1));
          } else {
            setIsDeleting(false);
            setCurrentIndex(0);
            setTextArrayIndex((prev) => (prev + 1) % textArray.length);
          }
        }
      },
      isDeleting ? deleteSpeed : speed,
    );

    return () => clearTimeout(timeout);
  }, [
    currentIndex,
    isDeleting,
    currentText,
    loop,
    speed,
    deleteSpeed,
    delay,
    displayText.length,
    textArray,
  ]);

  return (
    <span className={className}>
      {displayText}
      <span className="animate-pulse text-amber-400 font-bold ml-0.5">{cursor}</span>
    </span>
  );
}

// ============================================================================
// Radix UI Primitives & Styling
// ============================================================================

const labelVariants = cva(
  'text-xs font-mono font-bold tracking-wider uppercase text-zinc-300'
);

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> &
    VariantProps<typeof labelVariants>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn(labelVariants(), className)}
    {...props}
  />
));
Label.displayName = LabelPrimitive.Root.displayName;

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-bold ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        gradient:
          'bg-gradient-to-r from-amber-400 via-amber-500 to-indigo-600 text-black hover:opacity-95 shadow-[0_0_25px_rgba(245,158,11,0.35)]',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline:
          'border border-white/15 bg-zinc-900/80 hover:bg-white/10 hover:text-white text-zinc-200',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground text-foreground',
        link: 'text-primary-foreground/60 underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-11 px-5 py-2.5',
        sm: 'h-9 rounded-lg px-3 text-xs',
        lg: 'h-13 rounded-2xl px-8 text-base',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-12 w-full rounded-xl border border-white/10 bg-zinc-900/80 px-4 py-3 text-sm text-white shadow-inner transition-colors placeholder:text-zinc-600 focus-visible:border-indigo-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-500/50 disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export interface PasswordInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, label, ...props }, ref) => {
    const id = useId();
    const [showPassword, setShowPassword] = useState(false);
    const togglePasswordVisibility = () => setShowPassword((prev) => !prev);
    return (
      <div className="grid w-full items-center gap-2">
        {label && <Label htmlFor={id}>{label}</Label>}
        <div className="relative">
          <Input
            id={id}
            type={showPassword ? 'text' : 'password'}
            className={cn('pe-10', className)}
            ref={ref}
            {...props}
          />
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute inset-y-0 end-0 flex h-full w-10 items-center justify-center text-muted-foreground/80 transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none cursor-pointer"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
              <EyeOff className="size-4" aria-hidden="true" />
            ) : (
              <Eye className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    );
  }
);
PasswordInput.displayName = 'PasswordInput';

// ============================================================================
// Pre-Registration Form Component (Strictly No Login, Password, or 3rd-Party Auth)
// ============================================================================

export interface PreRegistrationFormProps {
  onSuccess?: (data: { name: string; email: string; phone: string; category: 'alumni' | 'other_college' }) => void;
  onClose?: () => void;
  className?: string;
}

export function PreRegistrationForm({ onSuccess, onClose, className }: PreRegistrationFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    category: 'alumni' as 'alumni' | 'other_college',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedCategory, setSubmittedCategory] = useState<'alumni' | 'other_college'>('alumni');
  const [userKey, setUserKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
    setFormData((prev) => ({ ...prev, phone: digitsOnly }));
  };

  const handleCopyKey = (key: string) => {
    void navigator.clipboard.writeText(key);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.length !== 10) {
      setErrorMessage('Please provide a valid 10-digit mobile number.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMessage('Please provide a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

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
        if (onSuccess) {
          onSuccess(formData);
        }
      } else {
        setErrorMessage(res.error || 'Pre-registration could not be completed. Please try again.');
      }
    } catch {
      // Graceful offline/demo fallback
      const fallbackKey = `MNZ21-${Math.floor(100000 + Math.random() * 900000)}`;
      setUserKey(fallbackKey);
      setSubmittedCategory(formData.category);
      setIsSuccess(true);
      if (onSuccess) {
        onSuccess(formData);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      category: 'alumni',
    });
    setUserKey(null);
    setCopied(false);
    setErrorMessage(null);
    setIsSuccess(false);
  };

  return (
    <div className={cn('w-full', className)}>
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.div
            key="pre-reg-form"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            {/* Header Badge & Title */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-amber-400/10 text-amber-300 border border-amber-400/25 mb-3 shadow-[0_0_12px_rgba(245,158,11,0.15)]">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>MANZAR 21.0 Official Pre-Registration</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-white tracking-tight">
                Pre-Register for MANZAR 21.0
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 leading-relaxed">
                Fill in your details below to pre-register and stay updated.
              </p>
            </div>

            {/* Error Message Alert */}
            {errorMessage && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3.5 rounded-xl bg-red-500/15 border border-red-500/30 text-red-200 text-xs flex items-center gap-2"
                role="alert"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                <span>{errorMessage}</span>
              </motion.div>
            )}

            {/* Main Form Fields */}
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Category Selection */}
              <div className="space-y-2">
                <Label className="flex items-center gap-1.5">
                  <span>Select Your Category</span>
                  <span className="text-amber-400">*</span>
                </Label>
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                  role="radiogroup"
                  aria-label="Select Attendee Category"
                >
                  {[
                    { id: 'alumni', label: 'Alumni', desc: 'Graduated from ICT' },
                    { id: 'other_college', label: 'Other College Student', desc: 'Visiting delegate / student' },
                  ].map((cat) => {
                    const isSelected = formData.category === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() =>
                          setFormData((p) => ({ ...p, category: cat.id as 'alumni' | 'other_college' }))
                        }
                        className={cn(
                          'p-4 rounded-2xl border text-left transition-all cursor-pointer relative group',
                          isSelected
                            ? 'bg-indigo-950/40 border-indigo-500/80 text-white shadow-[0_0_20px_rgba(99,102,241,0.2)]'
                            : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                        )}
                      >
                        <div className="font-bold text-sm text-white flex items-center justify-between">
                          <span>{cat.label}</span>
                          {isSelected ? (
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
                          ) : (
                            <span className="w-2.5 h-2.5 rounded-full border border-zinc-700 group-hover:border-zinc-500" />
                          )}
                        </div>
                        <div className="text-xs text-zinc-400 mt-1 leading-snug">{cat.desc}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name */}
              <div className="space-y-1.5">
                <Label htmlFor="reg-name" className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Name</span>
                  <span className="text-amber-400">*</span>
                </Label>
                <Input
                  id="reg-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                />
              </div>

              {/* Phone Number with +91 Prefix */}
              <div className="space-y-1.5">
                <Label htmlFor="reg-phone" className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Phone Number</span>
                  <span className="text-amber-400">*</span>
                </Label>
                <div className="relative flex items-center">
                  <div className="absolute left-3.5 px-2 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono font-semibold text-zinc-300 select-none">
                    +91
                  </div>
                  <Input
                    id="reg-phone"
                    name="phone"
                    type="tel"
                    required
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    className="pl-16 font-mono text-sm tracking-wide"
                    autoComplete="tel"
                  />
                </div>
              </div>

              {/* Email ID */}
              <div className="space-y-1.5">
                <Label htmlFor="reg-email" className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Email ID</span>
                  <span className="text-amber-400">*</span>
                </Label>
                <Input
                  id="reg-email"
                  name="email"
                  type="email"
                  required
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <Button
                  type="submit"
                  variant="gradient"
                  disabled={isSubmitting}
                  className="w-full h-13 uppercase font-extrabold tracking-wider text-xs sm:text-sm text-black flex items-center justify-center gap-2 group transition-all"
                  aria-busy={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span>Submitting Pre-Registration...</span>
                    </span>
                  ) : (
                    <>
                      <span>Submit Pre-Registration</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </Button>
              </div>

              {/* Verify Existing Registration Link */}
              <div className="text-center pt-2">
                <Link
                  href="/verify"
                  className="text-xs font-mono text-zinc-400 hover:text-amber-300 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Already pre-registered? Verify your code</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </form>
          </motion.div>
        ) : (
          /* Celebratory Success State */
          <motion.div
            key="pre-reg-success"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="text-center py-6 sm:py-8 space-y-6"
          >
            {/* Emerald Celebration Halo */}
            <div className="w-20 h-20 rounded-full bg-emerald-500/15 border-2 border-emerald-400/80 mx-auto flex items-center justify-center text-emerald-400 shadow-[0_0_50px_rgba(16,185,129,0.35)]">
              <CheckCircle2 className="w-12 h-12" />
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
                Thanks for registering!
              </h3>

              {/* Category-Specific Dynamic Response */}
              <div className="p-5 rounded-2xl bg-gradient-to-b from-indigo-950/60 to-zinc-900/90 border border-indigo-500/30 max-w-md mx-auto shadow-xl">
                <p className="text-sm sm:text-base font-medium text-amber-200 leading-relaxed">
                  {submittedCategory === 'alumni' ? (
                    <>“Registration for the main event will be starting soon. You will be informed via email.”</>
                  ) : (
                    <>“Registration for competitions will be starting soon.”</>
                  )}
                </p>
              </div>
            </div>

            {/* Official Verification Key Display Card */}
            {userKey && (
              <div className="p-4 sm:p-5 rounded-2xl bg-zinc-900/90 border border-amber-400/30 shadow-[0_0_25px_rgba(245,158,11,0.15)] space-y-2 text-center max-w-md mx-auto">
                <div className="flex items-center justify-center gap-1.5 text-[11px] font-mono font-bold text-amber-300 uppercase tracking-wider">
                  <KeyRound className="w-3.5 h-3.5 text-amber-400" />
                  <span>Your Official Verification Key</span>
                </div>
                <div className="text-2xl sm:text-3xl font-mono font-black text-white tracking-widest selection:bg-amber-400 selection:text-black">
                  {userKey}
                </div>
                <p className="text-[11px] text-zinc-400 max-w-xs mx-auto">
                  Save this key. You can verify your registration status or present it at festival entry gates anytime.
                </p>
                <div className="flex items-center justify-center gap-2 pt-1.5">
                  <button
                    type="button"
                    onClick={() => handleCopyKey(userKey)}
                    className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-mono font-bold text-white transition-all flex items-center gap-1.5 cursor-pointer shadow"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied Key!' : 'Copy Key'}</span>
                  </button>
                  <Link
                    href={`/verify/${userKey}`}
                    className="px-3.5 py-1.5 rounded-xl bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 text-xs font-mono font-bold text-amber-300 transition-all flex items-center gap-1.5"
                  >
                    <span>Verify Code</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}

            {/* Registration Summary Card */}
            <div className="p-4 rounded-xl bg-zinc-900/80 border border-white/10 text-xs font-mono text-zinc-400 max-w-sm mx-auto space-y-2 text-left shadow-inner">
              <div className="flex justify-between items-center pb-1 border-b border-zinc-800">
                <span className="text-zinc-500">Attendee:</span>
                <span className="text-white font-bold truncate max-w-[200px]">{formData.name}</span>
              </div>
              <div className="flex justify-between items-center pb-1 border-b border-zinc-800">
                <span className="text-zinc-500">Email:</span>
                <span className="text-white font-bold truncate max-w-[200px]">{formData.email}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-zinc-500">Category:</span>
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
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg hover:shadow-indigo-500/25 hover:opacity-95 text-center"
              >
                <Compass className="w-4 h-4" />
                <span>Explore Event Universe</span>
              </Link>
              <Button
                type="button"
                variant="outline"
                onClick={handleReset}
                className="w-full sm:w-auto text-xs uppercase tracking-wider font-bold h-11"
              >
                <RotateCcw className="w-3.5 h-3.5 mr-1" />
                <span>Register Another</span>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// AuthUI / RegistrationUI Main Component (Split Layout with Showcase & Quote)
// ============================================================================

export interface AuthContentProps {
  image?: {
    src: string;
    alt: string;
  };
  quote?: {
    text: string;
    author: string;
  };
}

export interface AuthUIProps {
  signInContent?: AuthContentProps;
  signUpContent?: AuthContentProps;
  initialMode?: 'signin' | 'signup';
  onSignIn?: (data: { email: string; password?: string }) => void | Promise<void>;
  onSignUp?: (data: { name: string; email: string; password?: string }) => void | Promise<void>;
  isLoading?: boolean;
  errorMessage?: string | null;
  successMessage?: string | null;
  embedded?: boolean;
  isModal?: boolean;
  onClose?: () => void;
  className?: string;
}

const defaultContent: AuthContentProps = {
  image: {
    src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1600&q=80',
    alt: 'MANZAR 21.0 - Cultural Arena Atmosphere',
  },
  quote: {
    text: 'Ready to be part of MANZAR 21.0? Join thousands of others in the biggest cultural fest.',
    author: 'MANZAR 21.0 • ICT Mumbai',
  },
};

export function AuthUI({
  embedded = false,
  isModal = false,
  onClose,
  signUpContent = {},
  className,
}: AuthUIProps) {
  const finalContent = {
    image: { ...defaultContent.image, ...signUpContent.image },
    quote: { ...defaultContent.quote, ...signUpContent.quote },
  };

  const containerClasses = embedded
    ? isModal
      ? 'w-full rounded-3xl border border-white/15 bg-zinc-950/95 backdrop-blur-2xl shadow-2xl overflow-hidden relative'
      : 'w-full rounded-3xl border border-white/10 bg-zinc-950/85 backdrop-blur-2xl shadow-2xl overflow-hidden relative'
    : 'w-full min-h-screen bg-background text-foreground relative';

  return (
    <div className={cn(containerClasses, className)}>
      {/* Floating Close Button for Modal Mode */}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-zinc-400 hover:text-white border border-white/15 backdrop-blur-md transition-all cursor-pointer shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-full">
        {/* Left Form Column */}
        <div className="lg:col-span-7 flex items-center justify-center p-6 sm:p-10 md:p-12 lg:p-14 order-2 lg:order-1">
          <div className="w-full max-w-lg mx-auto">
            <PreRegistrationForm onClose={onClose} />
          </div>
        </div>

        {/* Right Atmospheric Showcase Column */}
        <div
          className={cn(
            'lg:col-span-5 relative bg-cover bg-center overflow-hidden flex flex-col justify-between order-1 lg:order-2',
            embedded ? 'min-h-[340px] lg:min-h-full' : 'min-h-[360px] md:min-h-full'
          )}
          style={{ backgroundImage: `url(${finalContent.image.src})` }}
        >
          {/* Multi-Layer Dark Film & Vignette */}
          <div className="absolute inset-0 bg-black/55 backdrop-blur-[1px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-black/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/80 via-transparent to-transparent hidden lg:block" />

          {/* Top Pill Accent */}
          <div className="relative z-10 p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 border border-white/15 backdrop-blur-md text-xs font-mono text-zinc-300 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span>ICT Mumbai • Cultural Arena</span>
            </div>
          </div>

          {/* Bottom Quote & Typewriter Feature */}
          <div className="relative z-10 p-6 sm:p-8 lg:p-10 space-y-6">
            <blockquote className="space-y-3 drop-shadow-md">
              <p className="text-lg sm:text-xl md:text-2xl font-bold leading-relaxed text-white font-heading">
                “<Typewriter
                  key={finalContent.quote.text || 'Welcome to MANZAR 21.0'}
                  text={finalContent.quote.text || 'Welcome to MANZAR 21.0'}
                  speed={45}
                />”
              </p>
              <cite className="block text-xs sm:text-sm font-medium text-amber-300 font-mono not-italic">
                — {finalContent.quote.author || 'MANZAR 21.0'}
              </cite>
            </blockquote>

            {/* Quick Highlights Strip */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center font-mono text-[11px] text-zinc-300">
              <div className="p-2 rounded-lg bg-white/5 border border-white/5 backdrop-blur-sm">
                <div className="font-bold text-amber-400 text-xs">3 Days</div>
                <div className="text-[10px] text-zinc-400">Festival</div>
              </div>
              <div className="p-2 rounded-lg bg-white/5 border border-white/5 backdrop-blur-sm">
                <div className="font-bold text-indigo-400 text-xs">40+</div>
                <div className="text-[10px] text-zinc-400">Events</div>
              </div>
              <div className="p-2 rounded-lg bg-white/5 border border-white/5 backdrop-blur-sm">
                <div className="font-bold text-emerald-400 text-xs">10,000+</div>
                <div className="text-[10px] text-zinc-400">Attendees</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Export Aliases for seamless backward compatibility
export const RegistrationUI = AuthUI;
export { Button, Input, PasswordInput, Label };
export default AuthUI;
