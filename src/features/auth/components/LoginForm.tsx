'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAction } from 'next-safe-action/hooks';
import { loginAction } from '@/features/auth/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const loginSchema = z.object({
  identifier: z.string().min(1, 'Username or email is required'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormData = z.infer<typeof loginSchema>;

function getSafeRedirectUrl(url: string | null | undefined, fallback = '/dashboard'): string {
  if (!url || typeof url !== 'string') return fallback;
  const clean = url.trim();
  if (clean.startsWith('/') && !clean.startsWith('//') && !clean.startsWith('/\\') && !clean.includes(':')) {
    return clean;
  }
  return fallback;
}

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = getSafeRedirectUrl(searchParams.get('redirect'), '/dashboard');
  
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const { execute, isExecuting } = useAction(loginAction, {
    onSuccess: (data) => {
      if (data.data?.success) {
        window.location.href = getSafeRedirectUrl(data.data?.redirectPath, redirectUrl);
      } else {
        setServerError('Login failed');
      }
    },
    onError: (err) => {
      setServerError(err.error?.serverError || 'Invalid admin username or password');
    },
  });

  const onSubmit = (data: LoginFormData) => {
    setServerError(null);
    execute(data);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full max-w-md p-8 rounded-2xl backdrop-blur-md bg-white/5 border border-white/10 shadow-xl relative overflow-hidden mx-auto"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      
      <div className="relative z-10">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-[11px] font-mono uppercase tracking-widest mb-3">
            🛡️ Admin Portal Only
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2 font-heading">
            MANZAR <span className="text-[var(--manzar-primary)]">21.0</span>
          </h1>
          <p className="text-sm text-slate-400">Festival Administration &amp; Operations</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="admin-identifier" className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Admin Username
            </label>
            <Input
              id="admin-identifier"
              {...register('identifier')}
              type="text"
              placeholder="e.g. admin"
              className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
              aria-invalid={!!errors.identifier}
              autoCapitalize="none"
              autoCorrect="off"
            />
            {errors.identifier && (
              <p className="text-sm text-red-400">{errors.identifier.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="admin-password" className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Password
            </label>
            <Input
              id="admin-password"
              {...register('password')}
              type="password"
              placeholder="••••••••"
              className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
              aria-invalid={!!errors.password}
            />
            {errors.password && (
              <p className="text-sm text-red-400">{errors.password.message}</p>
            )}
          </div>

          {serverError && (
            <div className="p-3 rounded-md bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {serverError}
            </div>
          )}

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold py-3 mt-4 rounded-xl shadow-lg shadow-indigo-500/25"
            disabled={isExecuting}
            // @ts-ignore - Assuming magnetic/loading exist on custom Button
            magnetic={true}
            loading={isExecuting}
          >
            {isExecuting ? 'Authenticating Admin...' : 'Sign In as Admin'}
          </Button>
        </form>

        <div className="mt-8 text-center text-xs text-slate-500 font-mono border-t border-white/10 pt-4">
          <p>Restricted Access • Authorized Festival Administrators Only</p>
        </div>
      </div>
    </motion.div>
  );
}
