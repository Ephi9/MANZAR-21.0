'use client';

import * as React from 'react';
import { useState, useId, useEffect } from 'react';
import { Slot } from '@radix-ui/react-slot';
import * as LabelPrimitive from '@radix-ui/react-label';
import { cva, type VariantProps } from 'class-variance-authority';
import { Eye, EyeOff } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ============================================================================
// Typewriter Effect Component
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
  speed = 100,
  cursor = '|',
  loop = false,
  deleteSpeed = 50,
  delay = 1500,
  className,
}: TypewriterProps) {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [textArrayIndex, setTextArrayIndex] = useState(0);

  const textArray = Array.isArray(text) ? text : [text];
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
      isDeleting ? deleteSpeed : speed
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
    displayText,
    text,
  ]);

  return (
    <span className={className}>
      {displayText}
      <span className="animate-pulse">{cursor}</span>
    </span>
  );
}

// ============================================================================
// Radix & CVA UI Primitives
// ============================================================================

const labelVariants = cva(
  'text-xs font-mono font-bold tracking-wider uppercase text-zinc-300 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70'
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
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        gradient:
          'bg-linear-to-r from-amber-500 via-orange-500 to-amber-600 text-black font-bold uppercase tracking-wider hover:opacity-95 shadow-md shadow-orange-500/20',
        destructive:
          'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline:
          'border border-white/15 bg-background hover:bg-white/10 hover:text-accent-foreground text-foreground',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary-foreground/60 underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3 text-xs',
        lg: 'h-12 rounded-xl px-6',
        icon: 'h-8 w-8',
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
          'flex h-10 w-full rounded-lg border border-white/15 dark:border-white/15 bg-background/60 px-3 py-2 text-sm text-foreground shadow-sm shadow-black/5 transition-all placeholder:text-muted-foreground/60 focus-visible:border-amber-400 focus-visible:bg-accent/40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-400/50 disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export interface PasswordInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: boolean;
}

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, label, id: explicitId, ...props }, ref) => {
    const generatedId = useId();
    const id = explicitId || generatedId;
    const [showPassword, setShowPassword] = useState(false);
    const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

    return (
      <div className="grid w-full items-center gap-1.5">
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
            className="absolute inset-y-0 end-0 flex h-full w-10 items-center justify-center text-muted-foreground/80 transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 cursor-pointer"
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

const GoogleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0" viewBox="0 0 48 48">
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

// ============================================================================
// Props and Configuration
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
  heroImageSrc?: string;
  testimonials?: any[];
  signInContent?: AuthContentProps;
  signUpContent?: AuthContentProps;
  initialMode?: 'signin' | 'signup';
  isLoading?: boolean;
  errorMessage?: string | null;
  onSubmit?: (data: {
    email: string;
    password: string;
    category: 'other_college' | 'alumni';
    mode: 'signin' | 'signup';
    instituteName?: string;
  }) => void;
  onGoogleSignIn?: (data: {
    category: 'other_college' | 'alumni';
    instituteName?: string;
  }) => void;
  onResetPassword?: () => void;
  className?: string;
}

const defaultSignInContent: AuthContentProps = {
  image: {
    src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1600&q=80',
    alt: 'MANZAR 21.0 Concert Atmosphere',
  },
  quote: {
    text: 'Welcome Back! Access your official MANZAR 21.0 festival passes & credentials.',
    author: 'MANZAR 21.0 Secretariat · ICT Mumbai',
  },
};

const defaultSignUpContent: AuthContentProps = {
  image: {
    src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1600&q=80',
    alt: 'MANZAR 21.0 Stage Light Spectacle',
  },
  quote: {
    text: 'Ready to be part of MANZAR 21.0? Join thousands of others in the biggest cultural fest.',
    author: 'MANZAR 21.0 Secretariat · ICT Mumbai',
  },
};

// ============================================================================
// Main AuthUI Component (Exact Prompted Replica with Festival Logic)
// ============================================================================

export function AuthUI({
  heroImageSrc,
  signInContent = {},
  signUpContent = {},
  initialMode = 'signup',
  isLoading = false,
  errorMessage = null,
  onSubmit,
  onGoogleSignIn,
  className,
}: AuthUIProps) {
  const [isSignIn, setIsSignIn] = useState<boolean>(initialMode === 'signin');
  const [category, setCategory] = useState<'other_college' | 'alumni'>('other_college');
  const [instituteName, setInstituteName] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [clientError, setClientError] = useState<string | null>(null);

  useEffect(() => {
    setIsSignIn(initialMode === 'signin');
  }, [initialMode]);

  const toggleForm = () => {
    setIsSignIn((prev) => !prev);
    setClientError(null);
  };

  const finalSignInContent = {
    image: { ...defaultSignInContent.image, ...signInContent.image },
    quote: { ...defaultSignInContent.quote, ...signInContent.quote },
  };

  const finalSignUpContent = {
    image: { ...defaultSignUpContent.image, ...signUpContent.image },
    quote: { ...defaultSignUpContent.quote, ...signUpContent.quote },
  };

  const currentContent = isSignIn ? finalSignInContent : finalSignUpContent;
  const bgImageSrc = heroImageSrc || currentContent.image?.src || defaultSignInContent.image!.src;
  const activeError = clientError || errorMessage;

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setClientError(null);

    const mode = isSignIn ? 'signin' : 'signup';

    if (mode === 'signup') {
      if (category === 'other_college' && !instituteName.trim()) {
        setClientError('Please enter your Institute Name.');
        return;
      }
    }

    if (!email.trim() || !password) {
      setClientError('Please enter both email and password.');
      return;
    }

    if (onSubmit) {
      onSubmit({
        email: email.trim(),
        password,
        category,
        mode,
        instituteName: instituteName.trim(),
      });
    }
  };

  const handleGoogleClick = () => {
    setClientError(null);

    if (!isSignIn && category === 'other_college' && !instituteName.trim()) {
      setClientError(
        'Please enter your Institute Name and confirm your Attendee Type before continuing with Google.'
      );
      return;
    }

    if (onGoogleSignIn) {
      onGoogleSignIn({
        category,
        instituteName: instituteName.trim(),
      });
    }
  };

  return (
    <div className={cn('w-full min-h-screen md:grid md:grid-cols-2 bg-background text-foreground selection:bg-amber-500 selection:text-black', className)}>
      <style>{`
        input[type="password"]::-ms-reveal,
        input[type="password"]::-ms-clear {
          display: none;
        }
      `}</style>

      {/* Left Column: Centered Auth Form */}
      <section className="flex min-h-screen items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto">
        <div className="mx-auto grid w-full max-w-[380px] gap-3 sm:gap-4 py-6">
          {/* Official Delegate Badge */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-[10px] font-mono uppercase tracking-widest self-start">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span>{isSignIn ? 'Official Delegate Portal' : 'Official Delegate Pre-Registration'}</span>
          </div>

          {/* Header Title & Description */}
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-heading">
              {isSignIn ? (
                <>
                  Sign in to your <span className="text-[var(--manzar-primary,#ea580c)]">account</span>
                </>
              ) : (
                <>
                  Join <span className="text-[var(--manzar-primary,#ea580c)]">MANZAR 21.0</span>
                </>
              )}
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground leading-snug">
              {isSignIn
                ? 'Enter your email below to sign in'
                : 'Pre-register with your login credentials to reserve passes and receive priority updates.'}
            </p>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex p-0.5 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm">
            <button
              type="button"
              onClick={() => {
                setIsSignIn(false);
                setClientError(null);
              }}
              className={cn(
                'flex-1 py-1.5 text-xs font-bold font-mono rounded-lg transition-all cursor-pointer',
                !isSignIn
                  ? 'bg-amber-500 text-black shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              Sign Up (Pre-Register)
            </button>
            <button
              type="button"
              onClick={() => {
                setIsSignIn(true);
                setClientError(null);
              }}
              className={cn(
                'flex-1 py-1.5 text-xs font-bold font-mono rounded-lg transition-all cursor-pointer',
                isSignIn
                  ? 'bg-amber-500 text-black shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              Sign In
            </button>
          </div>

          {/* Error Message Alert */}
          {activeError && (
            <div
              className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2"
              role="alert"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
              <span className="leading-tight">{activeError}</span>
            </div>
          )}

          {/* Main Form */}
          <form onSubmit={handleFormSubmit} className="space-y-3.5" noValidate>
            {/* Category Selection (Sign Up Only) */}
            {!isSignIn && (
              <div className="space-y-1">
                <Label>
                  Attendee Type <span className="text-amber-500">*</span>
                </Label>
                <div className="grid grid-cols-2 gap-1.5 p-0.5 rounded-xl border border-white/10 bg-white/5">
                  <button
                    type="button"
                    onClick={() => {
                      setCategory('other_college');
                      setClientError(null);
                    }}
                    className={cn(
                      'py-1.5 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer',
                      category === 'other_college'
                        ? 'bg-amber-500 text-black font-bold shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    Other Student
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCategory('alumni');
                      setClientError(null);
                    }}
                    className={cn(
                      'py-1.5 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer',
                      category === 'alumni'
                        ? 'bg-amber-500 text-black font-bold shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    Alumni
                  </button>
                </div>
              </div>
            )}

            {/* Dynamic Institute Name (Other Student Only) */}
            {!isSignIn && category === 'other_college' && (
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="instituteName">
                  INSTITUTE NAME <span className="text-amber-500">*</span>
                </Label>
                <Input
                  id="instituteName"
                  name="instituteName"
                  type="text"
                  placeholder="Enter your college / institute name"
                  value={instituteName}
                  onChange={(e) => {
                    setInstituteName(e.target.value);
                    if (clientError) setClientError(null);
                  }}
                  required
                />
              </div>
            )}

            {/* Full Name (Sign Up Only) */}
            {!isSignIn && (
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
              </div>
            )}

            {/* Email Address */}
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="email">
                Email Address <span className="text-amber-500">*</span>
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="m@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (clientError) setClientError(null);
                }}
                required
                autoComplete="email"
              />
            </div>

            {/* Password with Eye Toggle */}
            <PasswordInput
              id="password"
              name="password"
              label={isSignIn ? 'Password' : 'CREATE PASSWORD'}
              placeholder={isSignIn ? 'Password' : 'Create a secure password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (clientError) setClientError(null);
              }}
              required
              autoComplete={isSignIn ? 'current-password' : 'new-password'}
            />

            {/* Submit Button */}
            <Button
              type="submit"
              variant="gradient"
              disabled={isLoading}
              className="w-full h-11 mt-1 text-xs font-bold uppercase tracking-wider"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  <span>Processing...</span>
                </span>
              ) : isSignIn ? (
                'Sign In'
              ) : (
                'Create Account & Pre-Register'
              )}
            </Button>
          </form>

          {/* Switcher Link */}
          <div className="text-center text-xs text-muted-foreground font-mono">
            {isSignIn ? "Don't have an account?" : 'Already have an account?'}{' '}
            <button
              type="button"
              onClick={toggleForm}
              className="text-amber-400 hover:text-amber-300 font-bold underline-offset-4 hover:underline cursor-pointer"
            >
              {isSignIn ? 'Sign Up (Pre-Register)' : 'Sign In'}
            </button>
          </div>

          {/* Social Divider */}
          <div className="relative text-center text-xs after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-white/10">
            <span className="relative z-10 bg-background px-2.5 text-muted-foreground font-mono text-[10px] uppercase">
              Or continue with
            </span>
          </div>

          {/* Google Button */}
          <Button
            variant="outline"
            type="button"
            disabled={isLoading}
            onClick={handleGoogleClick}
            className="w-full h-10 border-white/15 hover:bg-white/10 font-medium text-xs text-foreground cursor-pointer flex items-center justify-center gap-2"
          >
            <GoogleIcon />
            <span>Continue with Google</span>
          </Button>
        </div>
      </section>

      {/* Right Column: Hero Image with Typewriter Quote Feature */}
      <div
        className="hidden md:block relative bg-cover bg-center transition-all duration-500 ease-in-out border-l border-white/10"
        style={{ backgroundImage: `url(${bgImageSrc})` }}
        key={bgImageSrc}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />
        <div className="absolute inset-x-0 bottom-0 h-[140px] bg-linear-to-t from-background via-background/80 to-transparent" />

        <div className="relative z-10 flex h-full flex-col items-center justify-end p-6 pb-10">
          <blockquote className="space-y-2 text-center text-foreground max-w-md bg-black/50 backdrop-blur-md p-5 rounded-2xl border border-white/10 shadow-2xl">
            <p className="text-base sm:text-lg font-semibold leading-relaxed font-heading">
              “<Typewriter
                key={currentContent.quote?.text || 'MANZAR 21.0'}
                text={currentContent.quote?.text || 'MANZAR 21.0'}
                speed={50}
              />”
            </p>
            <cite className="block text-xs font-mono text-amber-400 not-italic">
              — {currentContent.quote?.author || 'MANZAR 21.0 Secretariat · ICT Mumbai'}
            </cite>
          </blockquote>
        </div>
      </div>
    </div>
  );
}

// Export Aliases for seamless backward compatibility
export const RegistrationUI = AuthUI;
export { Button, Input, PasswordInput, Label };
export default AuthUI;
