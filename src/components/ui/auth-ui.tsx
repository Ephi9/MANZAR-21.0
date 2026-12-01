'use client';

import * as React from 'react';
import { useState, useId, useEffect } from 'react';
import { Slot } from '@radix-ui/react-slot';
import * as LabelPrimitive from '@radix-ui/react-label';
import { cva, type VariantProps } from 'class-variance-authority';
import { Eye, EyeOff } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import Link from 'next/link';
import Image from 'next/image';
import styles from './auth-ui.module.css';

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
    textArray.length,
  ]);

  return (
    <span className={className}>
      {displayText}
      <span className="animate-pulse">{cursor}</span>
    </span>
  );
}

// ============================================================================
// UI Primitives (Exact Prompt Spec)
// ============================================================================

const labelVariants = cva(
  'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70'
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
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        destructive:
          'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline:
          'border border-input dark:border-input/50 bg-background hover:bg-accent hover:text-accent-foreground',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary-foreground/60 underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-12 rounded-md px-6',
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
          'flex h-9 sm:h-10 w-full rounded-lg border border-input dark:border-input/50 bg-background px-3 py-2 text-sm text-foreground shadow-sm shadow-black/5 transition-shadow placeholder:text-muted-foreground/70 focus-visible:bg-accent focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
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
}

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, label, id: explicitId, ...props }, ref) => {
    const generatedId = useId();
    const id = explicitId || generatedId;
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
            className="absolute inset-y-0 end-0 flex h-full w-10 items-center justify-center text-muted-foreground/80 transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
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
// Content and Props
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
    category: 'ict_student' | 'other_college' | 'alumni';
    mode: 'signin' | 'signup';
    instituteName?: string;
  }) => void;
  onGoogleSignIn?: (data: {
    category?: 'ict_student' | 'other_college' | 'alumni';
    instituteName?: string;
    mode?: 'signin' | 'signup';
  }) => void;
  onResetPassword?: () => void;
  className?: string;
}

const defaultSignInContent = {
  image: {
    src: '/images/gallery/events/manzar-main-event.jpg',
    alt: 'Live performances at MANZAR',
  },
  quote: {
    text: 'Back for an encore.',
    author: 'MANZAR 21.0 · ICT Mumbai',
  },
};

const defaultSignUpContent = {
  image: {
    src: '/images/gallery/events/crowd-surge.jpg',
    alt: 'The crowd at a MANZAR performance',
  },
  quote: {
    text: 'The stage is yours.',
    author: '8–12 January 2027 · ICT Mumbai',
  },
};

// ============================================================================
// Forms with Preserved Festival Logic & Exact Prompted UI Design
// ============================================================================

function SignInForm({
  onSubmit,
  isLoading,
}: {
  onSubmit: (email: string, pass: string) => void;
  isLoading: boolean;
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignIn = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(email, password);
  };

  return (
    <form onSubmit={handleSignIn} autoComplete="on" className="flex flex-col gap-3 sm:gap-4" noValidate>
      <div className="flex flex-col items-center gap-1.5 text-center">
        <h1 className="text-xl sm:text-2xl font-bold">Sign in to your account</h1>
        <p className="text-balance text-xs sm:text-sm text-muted-foreground">
          Enter your email below to sign in
        </p>
      </div>
      <div className="grid gap-2.5 sm:gap-3">
        <div className="grid gap-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="m@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </div>
        <PasswordInput
          id="password"
          name="password"
          label="Password"
          required
          autoComplete="current-password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button type="submit" variant="outline" disabled={isLoading} className="mt-1">
          {isLoading ? 'Signing in...' : 'Sign In'}
        </Button>
      </div>
    </form>
  );
}

function SignUpForm({
  onSubmit,
  isLoading,
  category,
  setCategory,
  instituteName,
  setInstituteName,
  setClientError,
}: {
  onSubmit: (email: string, pass: string) => void;
  isLoading: boolean;
  category: 'ict_student' | 'other_college' | 'alumni';
  setCategory: (cat: 'ict_student' | 'other_college' | 'alumni') => void;
  instituteName: string;
  setInstituteName: (name: string) => void;
  setClientError: (err: string | null) => void;
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignUp = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(email, password);
  };

  return (
    <form onSubmit={handleSignUp} autoComplete="on" className="flex flex-col gap-2 sm:gap-2.5" noValidate>
      <div className="flex flex-col items-center gap-0.5 text-center">
        <h1 className="text-xl sm:text-2xl font-bold">Make your entrance.</h1>
        <p className="text-balance text-xs text-muted-foreground line-clamp-2">
          Create your account, choose your events and get ready for MANZAR 21.0.
        </p>
      </div>

      <div className="grid gap-1.5 sm:gap-2">
        {/* Attendee Type Toggle */}
        <div className="grid gap-1">
          <Label>
            Attendee Type <span className="text-primary">*</span>
          </Label>
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
            <Button
              type="button"
              aria-pressed={category === 'ict_student'}
              variant={category === 'ict_student' ? 'default' : 'outline'}
              size="sm"
              className="h-8 text-[11px] sm:text-xs px-1"
              onClick={() => {
                setCategory('ict_student');
                setClientError(null);
              }}
            >
              ICT Student
            </Button>
            <Button
              type="button"
              aria-pressed={category === 'other_college'}
              variant={category === 'other_college' ? 'default' : 'outline'}
              size="sm"
              className="h-8 text-[11px] sm:text-xs px-1"
              onClick={() => {
                setCategory('other_college');
                setClientError(null);
              }}
            >
              Other Student
            </Button>
            <Button
              type="button"
              aria-pressed={category === 'alumni'}
              variant={category === 'alumni' ? 'default' : 'outline'}
              size="sm"
              className="h-8 text-[11px] sm:text-xs px-1"
              onClick={() => {
                setCategory('alumni');
                setClientError(null);
              }}
            >
              Alumni
            </Button>
          </div>
        </div>

        {/* ICT Student Banner Indicator */}
        {category === 'ict_student' && (
          <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[11px] font-mono flex items-center gap-2">
            <span>🎓</span>
            <span>Institute of Chemical Technology (ICT Mumbai)</span>
          </div>
        )}

        {/* Dynamic Institute Name (Preserved Logic) */}
        {category === 'other_college' && (
          <div className="grid gap-1">
            <Label htmlFor="instituteName">
              Institute name <span className="text-primary">*</span>
            </Label>
            <Input
              id="instituteName"
              name="instituteName"
              type="text"
              placeholder="Enter your college / institute name"
              value={instituteName}
              onChange={(e) => {
                setInstituteName(e.target.value);
                setClientError(null);
              }}
              required
            />
          </div>
        )}

        {/* Email */}
        <div className="grid gap-1">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="m@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setClientError(null);
            }}
            required
            autoComplete="email"
          />
        </div>

        {/* Password */}
        <PasswordInput
          id="password"
          name="password"
          label="Create password"
          required
          autoComplete="new-password"
          placeholder="Create a secure password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setClientError(null);
          }}
        />

        {/* Submit Button */}
        <Button type="submit" variant="outline" disabled={isLoading} className="mt-1">
          {isLoading ? 'Creating your account…' : 'Create account & choose events'}
        </Button>
      </div>
    </form>
  );
}

// ============================================================================
// Main Exported AuthUI Component (Exact Prompted Replica)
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
  const [category, setCategory] = useState<'ict_student' | 'other_college' | 'alumni'>('other_college');
  const [instituteName, setInstituteName] = useState('');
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
  const activeImage = heroImageSrc || currentContent.image.src;
  const activeError = clientError || errorMessage;

  const handleSignInSubmit = (email: string, pass: string) => {
    setClientError(null);
    if (!email.trim() || !pass) {
      setClientError('Please enter both email and password.');
      return;
    }
    if (onSubmit) {
      onSubmit({
        email: email.trim(),
        password: pass,
        category,
        mode: 'signin',
      });
    }
  };

  const handleSignUpSubmit = (email: string, pass: string) => {
    setClientError(null);
    if (category === 'other_college' && !instituteName.trim()) {
      setClientError('Please enter your Institute Name.');
      return;
    }
    if (!email.trim() || !pass) {
      setClientError('Please enter both email and password.');
      return;
    }
    if (onSubmit) {
      onSubmit({
        email: email.trim(),
        password: pass,
        category,
        mode: 'signup',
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
        category: isSignIn ? undefined : category,
        instituteName: isSignIn ? undefined : instituteName.trim(),
        mode: isSignIn ? 'signin' : 'signup',
      });
    }
  };

  return (
    <div className={cn(styles.auth, className)}>
      <style>{`
        input[type="password"]::-ms-reveal,
        input[type="password"]::-ms-clear {
          display: none;
        }
      `}</style>

      {/* Left Form Column */}
      <section className={styles.formSide}>
        <Link href="/" className={styles.brand} aria-label="MANZAR Home">MANZAR <span>21.0</span></Link>
        <div className={styles.formContent}>
          {/* Error Banner */}
          {activeError && (
            <div
              className="p-3 rounded-lg bg-destructive/15 border border-destructive/30 text-destructive text-xs"
              role="alert"
            >
              {activeError}
            </div>
          )}

          {/* Form */}
          {isSignIn ? (
            <SignInForm onSubmit={handleSignInSubmit} isLoading={isLoading} />
          ) : (
            <SignUpForm
              onSubmit={handleSignUpSubmit}
              isLoading={isLoading}
              category={category}
              setCategory={setCategory}
              instituteName={instituteName}
              setInstituteName={setInstituteName}
              setClientError={setClientError}
            />
          )}

          {/* Switcher */}
          <div className="text-center text-sm">
            {isSignIn ? "Don't have an account?" : 'Already have an account?'}{' '}
            <Button variant="link" className="pl-1 text-foreground" onClick={toggleForm}>
              {isSignIn ? 'Sign Up (Register)' : 'Sign in'}
            </Button>
          </div>

          {/* Or continue with */}
          <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
            <span className="relative z-10 bg-background px-2 text-muted-foreground">
              Or continue with
            </span>
          </div>

          {/* Google Button */}
          <Button
            variant="outline"
            type="button"
            disabled={isLoading}
            onClick={handleGoogleClick}
          >
            <Image
              src="https://cdn.21st.dev/assets/mirror/38/38146bfd9eff6dbf0d74771f2e625c70d87d3770e0d080dbb6e50db1d5403f46.svg"
              alt="Google icon"
              className="mr-2 h-4 w-4"
              width={16}
              height={16}
              unoptimized
            />
            Continue with Google
          </Button>
        </div>
      </section>

      {/* Right Hero Image Column */}
      <aside className={styles.hero}>
        <Image src={activeImage} alt={currentContent.image.alt} fill sizes="50vw" className={styles.heroImage} />
        <div className={styles.heroCopy}>
          <h2>{currentContent.quote.text}</h2>
          <p>{currentContent.quote.author}</p>
          <ol className={styles.flowGuide}>
            <li><span>1</span><div>Create your account<small>Your college and contact details.</small></div></li>
            <li><span>2</span><div>Choose your stage<small>Solo, crew or a night in the crowd.</small></div></li>
            <li><span>3</span><div>Complete your registration<small>UPI payment. Proof upload. Team verification.</small></div></li>
          </ol>
        </div>
      </aside>
    </div>
  );
}

export const RegistrationUI = AuthUI;
export { Button, Input, PasswordInput, Label };
export default AuthUI;
