'use client';

import { useAction } from 'next-safe-action/hooks';
import { useRouter } from 'next/navigation';
import { loginAction, logoutAction } from '@/features/auth/actions';

export function VolunteerLogout() {
  const router = useRouter();
  const { execute, isPending } = useAction(logoutAction, { onSuccess: () => router.refresh() });
  return <button type="button" disabled={isPending} onClick={() => execute()} className="mb-4 rounded-xl border border-white/20 px-4 py-2">Sign out</button>;
}

export function VolunteerLogin() {
  const router = useRouter();
  const { execute, isPending, result } = useAction(loginAction, {
    onSuccess: ({ data }) => { if (data?.success) router.refresh(); },
  });
  return <form className="mx-auto grid max-w-sm gap-4 rounded-3xl border border-white/15 bg-[#15201a] p-6" onSubmit={(event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    execute({ identifier: String(form.get('identifier') || ''), password: String(form.get('password') || ''), volunteer: true });
  }}>
    <h1 className="font-heading text-3xl font-semibold">Volunteer sign-in</h1>
    <label>Email or username<input className="mt-1 block w-full rounded-xl bg-black/30 p-3" name="identifier" required autoComplete="username" /></label>
    <label>Password<input className="mt-1 block w-full rounded-xl bg-black/30 p-3" name="password" type="password" required autoComplete="current-password" /></label>
    {result.serverError && <p role="alert" className="text-rose-300">{result.serverError}</p>}
    <button disabled={isPending} className="rounded-xl bg-[#b9ecc8] p-3 font-semibold text-[#15201a]">{isPending ? 'Signing in…' : 'Open gate scanner'}</button>
  </form>;
}
