'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useAction } from 'next-safe-action/hooks';
import { preRegisterAction, loginAction } from '@/features/auth/actions';
import { AuthUI } from '@/components/ui/auth-ui';
import { runGoogleSignInFlow, getSafeRedirectUrl } from '@/features/auth/google-auth-client';
import { validateAuthCredentials, createAuthActionHandlers } from '@/features/auth/auth-form-helpers';

type AuthMode = 'signin' | 'signup';

interface Props {
  initialMode?: AuthMode;
}

export function PreRegistrationLoginForm({ initialMode = 'signup' }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = getSafeRedirectUrl(searchParams.get('redirect'), initialMode === 'signup' ? '/cart' : '/dashboard');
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

  const authNav = (dest: string) => {
    router.push(dest);
    router.refresh();
  };

  // Pre-Register Action (for Sign Up)
  const { execute: executeRegister, isExecuting: isRegistering } = useAction(
    preRegisterAction,
    createAuthActionHandlers({
      redirectUrl,
      onRedirect: () => authNav(redirectUrl),
      setServerError,
      defaultErrorMsg: 'Registration failed. Please check your details.',
    })
  );

  // Login Action (for Sign In)
  const { execute: executeLogin, isExecuting: isLoggingIn } = useAction(
    loginAction,
    createAuthActionHandlers({
      redirectUrl,
      onRedirect: () => authNav(redirectUrl),
      setServerError,
      defaultErrorMsg: 'Invalid email or password.',
    })
  );

  const handleSubmit = ({
    email,
    password,
    category,
    mode,
    instituteName,
  }: {
    email: string;
    password: string;
    category: 'ict_student' | 'other_college' | 'alumni';
    mode: AuthMode;
    instituteName?: string;
  }) => {
    setServerError(null);

    const { valid, error, cleanEmail, cleanInstitute } = validateAuthCredentials({
      email,
      password,
      category,
      instituteName,
      requireInstitute: mode === 'signup',
    });

    if (!valid) {
      if (error) setServerError(error);
      return;
    }

    if (mode === 'signup') {
      executeRegister({ email: cleanEmail, password, category, instituteName: cleanInstitute, redirectUrl });
    } else {
      executeLogin({ identifier: cleanEmail, password, redirectUrl });
    }
  };

  const handleGoogleSignIn = async ({
    category,
    instituteName = '',
    mode = 'signup',
  }: {
    category?: 'ict_student' | 'other_college' | 'alumni';
    instituteName?: string;
    mode?: 'signin' | 'signup';
  }) => {
    await runGoogleSignInFlow({
      mode,
      category,
      instituteName,
      redirectUrl,
      setServerError,
      setLoading: setGoogleLoading,
      onRedirect: () => {
        router.push(redirectUrl);
        router.refresh();
      },
    });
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
