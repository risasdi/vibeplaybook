import type { ReactNode } from 'react';
import Link from 'next/link';
import { LogOut, LayoutDashboard, Palette, Server, Terminal } from 'lucide-react';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { signOut } from '@/lib/actions/auth';
import { requireAdminPage } from '@/lib/supabase/admin-guard';

export const dynamic = 'force-dynamic';

const links = [
  ['/admin', 'Overview', LayoutDashboard],
  ['/admin/design-trends', 'Design trends', Palette],
  ['/admin/hosting', 'Hosting', Server],
  ['/admin/vault', 'Prompt vault', Terminal],
] as const;

export default async function ProtectedLayout({ children }: { children: ReactNode }) {
  const { profile, user } = await requireAdminPage();
  return (
    <>
      <AdminHeader />
      <div className="mx-auto grid max-w-[1440px] md:grid-cols-[14rem_minmax(0,1fr)]">
        <aside className="flex min-w-0 flex-col gap-4 border-b border-border p-4 md:min-h-[calc(100dvh-4rem)] md:border-r md:border-b-0">
          <nav aria-label="Catalog" className="grid grid-cols-2 gap-1 md:grid-cols-1">
            {links.map(([href, label, Icon]) => (
              <Link key={href} href={href} className="flex min-h-11 items-center gap-2 rounded-md px-2 hover:bg-surface hover:text-accent-text">
                <Icon size={16} className="text-accent-text" /> {label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3 border-t border-border pt-4 md:mt-auto md:block md:space-y-3">
            <div className="min-w-0 flex-1">
              <p className="eyebrow">{profile.role}</p>
              <p className="truncate">{profile.display_name || user.email}</p>
            </div>
            <form action={signOut}><button className="btn"><LogOut size={15} /> Sign out</button></form>
          </div>
        </aside>
        <main className="min-w-0 space-y-6 p-4 sm:p-8">{children}</main>
      </div>
    </>
  );
}
