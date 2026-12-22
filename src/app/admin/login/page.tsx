import { LockKeyhole } from 'lucide-react';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { LoginForm } from '@/components/admin/LoginForm';

export const metadata = { title: 'Admin sign in' };

export default function LoginPage() {
  return (
    <>
      <AdminHeader />
      <main className="grid min-h-[calc(100svh-4rem)] place-items-center px-4 py-10">
        <div className="panel w-full max-w-[26rem] sm:p-8">
          <div className="flex items-center gap-2 text-accent-text">
            <LockKeyhole size={15} aria-hidden />
            <span className="font-mono text-xs tracking-widest uppercase">Catalog access</span>
          </div>
          <div className="space-y-2">
            <h1>Admin sign in</h1>
            <p className="text-muted">Use your owner or admin account to continue.</p>
          </div>
          <LoginForm />
        </div>
      </main>
    </>
  );
}
