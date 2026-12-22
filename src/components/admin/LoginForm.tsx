'use client';

import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { credentials } from '@/lib/validators/auth';
import { signIn } from '@/lib/actions/auth';

export function LoginForm() {
  const [visible, show] = useState(false);
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } =
    useForm({ resolver: zodResolver(credentials) });
  const error = errors.root?.message ?? errors.email?.message ?? errors.password?.message;

  return (
    <form method="post" className="space-y-5" noValidate onSubmit={handleSubmit(async values => {
      const message = await signIn(values);
      if (message) setError('root', { message });
    })}>
      <label className="field">Email address
        <input className="control" type="email" required autoComplete="username" placeholder="you@example.com" {...register('email')} />
      </label>
      <div className="field">
        <label htmlFor="password">Password</label>
        <div className="relative">
          <input id="password" className="control pr-12" type={visible ? 'text' : 'password'} required
            autoComplete="current-password" {...register('password')} />
          <button type="button" className="absolute inset-y-0 right-0 grid w-11 place-items-center text-muted hover:text-foreground"
            aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => show(!visible)}>
            {visible ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>
      </div>
      {error && <p className="notice" role="alert">{error}</p>}
      <button className="btn primary w-full" disabled={isSubmitting}>
        {isSubmitting ? 'Signing in…' : 'Sign in'} <ArrowRight size={16} />
      </button>
    </form>
  );
}
