import { getSafeRedirectUrl } from './google-auth-client';

export interface ValidationResult {
  valid: boolean;
  error?: string;
  cleanEmail: string;
  cleanInstitute: string;
}

export function validateAuthCredentials({
  email,
  password,
  category,
  instituteName,
  requireInstitute = false,
}: {
  email: string;
  password?: string;
  category?: 'ict_student' | 'other_college' | 'alumni';
  instituteName?: string;
  requireInstitute?: boolean;
}): ValidationResult {
  const cleanEmail = email.trim().toLowerCase();
  const cleanInstitute = instituteName?.trim() || '';

  if (!cleanEmail || (password !== undefined && !password)) {
    return { valid: false, error: 'Please enter both email and password.', cleanEmail, cleanInstitute };
  }

  if (requireInstitute && category === 'other_college' && !cleanInstitute) {
    return { valid: false, error: 'Please enter your Institute Name.', cleanEmail, cleanInstitute };
  }

  return { valid: true, cleanEmail, cleanInstitute };
}

export function createAuthActionHandlers({
  redirectUrl,
  onRedirect,
  setServerError,
  defaultErrorMsg,
}: {
  redirectUrl: string;
  onRedirect: (dest: string) => void;
  setServerError: (msg: string) => void;
  defaultErrorMsg: string;
}) {
  return {
    onSuccess: (data: { data?: { success?: boolean; redirectPath?: string } }) => {
      if (data.data?.success) {
        const dest = getSafeRedirectUrl(data.data?.redirectPath, redirectUrl);
        onRedirect(dest);
      } else {
        setServerError(defaultErrorMsg);
      }
    },
    onError: (err: { error?: { serverError?: string } }) => {
      setServerError(err.error?.serverError || defaultErrorMsg);
    },
  };
}

