'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAction } from 'next-safe-action/hooks';
import { registerAction } from '@/features/auth/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const registerSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Valid phone number is required'),
  college: z.string().min(2, 'College name is required'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type RegisterFormData = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      college: 'Institute of Chemical Technology, Mumbai',
    }
  });

  const password = watch('password', '');
  
  const getPasswordStrength = (pass: string) => {
    if (!pass) return { label: '', color: 'bg-transparent' };
    if (pass.length < 6) return { label: 'Weak', color: 'bg-red-500' };
    if (pass.length < 10 || !/[A-Z]/.test(pass) || !/[0-9]/.test(pass)) return { label: 'Medium', color: 'bg-yellow-500' };
    return { label: 'Strong', color: 'bg-green-500' };
  };

  const strength = getPasswordStrength(password);

  const { execute, isExecuting } = useAction(registerAction, {
    onSuccess: (data) => {
      if (data.data?.success) {
        router.push('/login?registered=true');
      } else {
        setServerError('Registration failed');
      }
    },
    onError: () => {
      setServerError('An unexpected error occurred. Please try again.');
    },
  });

  const onSubmit = (data: RegisterFormData) => {
    setServerError(null);
    execute(data);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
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
            Join MANZAR
          </h1>
          <p className="text-sm text-gray-400">Become part of the legacy</p>
        </div>

        <motion.form 
          variants={containerVariants} 
          initial="hidden" 
          animate="show" 
          onSubmit={handleSubmit(onSubmit)} 
          className="space-y-4"
        >
          <motion.div variants={itemVariants} className="space-y-1">
            <Input
              {...register('name')}
              placeholder="Full Name"
              className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
            />
            {errors.name && <p className="text-xs text-red-400">{errors.name.message}</p>}
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-1">
            <Input
              {...register('email')}
              type="email"
              placeholder="Email address"
              className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
            />
            {errors.email && <p className="text-xs text-red-400">{errors.email.message}</p>}
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-1">
            <Input
              {...register('phone')}
              placeholder="Phone Number"
              className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
            />
            {errors.phone && <p className="text-xs text-red-400">{errors.phone.message}</p>}
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-1">
            <Input
              {...register('college')}
              placeholder="College Name"
              className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
            />
            {errors.college && <p className="text-xs text-red-400">{errors.college.message}</p>}
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-1">
            <Input
              {...register('password')}
              type="password"
              placeholder="Create Password"
              className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
            />
            {password && (
              <div className="flex items-center gap-2 mt-2">
                <div className="h-1 flex-1 bg-gray-700 rounded-full overflow-hidden">
                  <div className={`h-full ${strength.color} transition-all duration-300`} style={{ width: strength.label === 'Weak' ? '33%' : strength.label === 'Medium' ? '66%' : '100%' }} />
                </div>
                <span className={`text-xs ${strength.color.replace('bg-', 'text-')}`}>{strength.label}</span>
              </div>
            )}
            {errors.password && <p className="text-xs text-red-400 mt-1">{errors.password.message}</p>}
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-1">
            <Input
              {...register('confirmPassword')}
              type="password"
              placeholder="Confirm Password"
              className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
            />
            {errors.confirmPassword && <p className="text-xs text-red-400">{errors.confirmPassword.message}</p>}
          </motion.div>

          {serverError && (
            <motion.div variants={itemVariants} className="p-3 rounded-md bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {serverError}
            </motion.div>
          )}

          <motion.div variants={itemVariants}>
            <Button
              type="submit"
              className="w-full bg-[var(--manzar-primary)] hover:bg-[var(--manzar-primary-dark)] text-black font-semibold mt-4"
              disabled={isExecuting}
              // @ts-ignore
              magnetic={true}
              loading={isExecuting}
            >
              {isExecuting ? 'Registering...' : 'Register'}
            </Button>
          </motion.div>
        </motion.form>

        <div className="mt-6 text-center text-sm text-gray-400">
          <p>
            Already have an account?{' '}
            <Link href="/login" className="text-[var(--manzar-primary)] hover:underline transition-all">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </motion.div>
  );
}
