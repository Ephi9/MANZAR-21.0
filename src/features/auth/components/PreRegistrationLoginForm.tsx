'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useAction } from 'next-safe-action/hooks';
import { preRegisterAction, loginAction } from '@/features/auth/actions';
import { AuthUI } from '@/components/ui/auth-ui';
import { executeGoogleAuth, getSafeRedirectUrl } from '@/features/auth/google-auth-client';

type AuthMode = 'signin' | 'signup';

interface Props {
  initialMode?: AuthMode;
}

export function PreRegistrationLoginForm({ initialMode = 'signup' }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = getSafeRedirectUrl(searchParams.get('redirect'), '/dashboard');
  const urlError = searchParams.get('error');
  const googleNotConfigured = searchParams.get('google_not_configured');

  const getInitialError = () => {
    if (googleNotConfigured) {
      return 'Google OAuth is not configured on this environment. Please sign up or sign in using email and password.';
    }
    if (!urlError) return null;
    const decoded = decodeURIComponent(urlError);
    switch (decoded) {
      case 'google_auth_failed':
        return 'Google authentication could not be completed. Please try again or use email and password.';
      case 'google_token_failed':
        return 'Could not exchange credentials with Google. Please try again.';
      case 'no_email_from_google':
        return 'Your Google account did not return a verified email address.';
      case 'google_error':
        return 'An error occurred during Google sign in. Please try again.';
      default:
        return decoded;
    }
  };

  const [serverError, setServerError] = useState<string | null>(getInitialError());
  const [googleLoading, setGoogleLoading] = useState(false);

  // Pre-Register Action (for Sign Up)
  const { execute: executeRegister, isExecuting: isRegistering } = useAction(preRegisterAction, {
    onSuccess: (data) => {
      if (data.data?.success) {
        const dest = getSafeRedirectUrl(data.data?.redirectPath, redirectUrl);
        router.push(dest);
        router.refresh();
      } else {
        setServerError('Registration failed. Please check your details.');
      }
    },
    onError: (err) => {
      setServerError(err.error?.serverError || 'Registration failed. Please check your details.');
    },
  });

  // Login Action (for Sign In)
  const { execute: executeLogin, isExecuting: isLoggingIn } = useAction(loginAction, {
    onSuccess: (data) => {
      if (data.data?.success) {
        const dest = getSafeRedirectUrl(data.data?.redirectPath, redirectUrl);
        router.push(dest);
        router.refresh();
      } else {
        setServerError('Login failed. Please check your credentials.');
      }
    },
    onError: (err) => {
      setServerError(err.error?.serverError || 'Invalid email or password.');
    },
  });

  const handleSubmit = ({
    email,
    password,
    category,
    mode,
    instituteName,
  }: {
    email: string;
    password: string;
    category: 'other_college' | 'alumni';
    mode: AuthMode;
    instituteName?: string;
  }) => {
    setServerError(null);

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      setServerError('Please enter both email and password.');
      return;
    }

    if (mode === 'signup') {
      const cleanInstitute = instituteName?.trim();
      if (category === 'other_college' && !cleanInstitute) {
        setServerError('Please enter your Institute Name.');
        return;
      }
      executeRegister({ email: cleanEmail, password, category, instituteName: cleanInstitute });
    } else {
      executeLogin({ identifier: cleanEmail, password });
    }
  };

  const handleGoogleSignIn = async ({
    category,
    instituteName = '',
    mode = 'signup',
  }: {
    category?: 'other_college' | 'alumni';
    instituteName?: string;
    mode?: 'signin' | 'signup';
  }) => {
    setServerError(null);

    const cleanInstitute = instituteName?.trim() || '';
    if (mode === 'signup' && category === 'other_college' && !cleanInstitute) {
      setServerError('Please enter your Institute Name before continuing with Google.');
      return;
    }

    setGoogleLoading(true);

    try {
      await executeGoogleAuth({
        mode,
        redirectUrl,
        attendeeType: category,
        instituteName: cleanInstitute,
        onSuccess: (dest) => {
          router.push(dest);
          router.refresh();
        },
        onError: (err) => {
          setServerError(err);
        },
      });
    } finally {
      setGoogleLoading(false);
    }
  };

  const isSubmitting = isRegistering || isLoggingIn || googleLoading;

  return (
    <div className="relative w-full">
      <AuthUI
        initialMode={initialMode}
        isLoading={isSubmitting}
        errorMessage={serverError}
        onGoogleSignIn={handleGoogleSignIn}
        onSubmit={handleSubmit}
        onResetPassword={() => {
          alert('To reset your festival account password, please contact the secretariat or sign up again.');
        }}
      />
    </div>
  );
}

export default PreRegistrationLoginForm;
