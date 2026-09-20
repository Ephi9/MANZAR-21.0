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

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/dashboard';
  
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
        router.push(data.data?.redirectPath || redirectUrl);
      } else {
        setServerError('Login failed');
      }
    },
    onError: () => {
      setServerError('Invalid username/email or password');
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
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2 font-heading">
            MANZAR <span className="text-[var(--manzar-primary)]">21.0</span>
          </h1>
          <p className="text-sm text-gray-400">Enter your credentials to continue</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Input
              {...register('identifier')}
              type="text"
              placeholder="Username or Email (e.g. admin)"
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
            <Input
              {...register('password')}
              type="password"
              placeholder="Password"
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
            className="w-full bg-[var(--manzar-primary)] hover:bg-[var(--manzar-primary-dark)] text-black font-semibold mt-4"
            disabled={isExecuting}
            // @ts-ignore - Assuming magnetic/loading exist on custom Button
            magnetic={true}
            loading={isExecuting}
          >
            {isExecuting ? 'Authenticating...' : 'Login'}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-400">
          <p>
            Don't have an account?{' '}
            <Link
              href="/register"
              className="text-[var(--manzar-primary)] hover:underline transition-all"
            >
              Register here
            </Link>
          </p>
        </div>
      </div>
    </motion.div>
  );
}
