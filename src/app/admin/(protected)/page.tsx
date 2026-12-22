import Link from 'next/link';
import { ArrowUpRight, Plus } from 'lucide-react';
import { overview } from '@/lib/queries/admin';
import { sections } from '@/lib/validators/catalog';

export default async function Overview() {
  const stats = await overview();
  return (
    <>
      <h1>Overview</h1>
      <div className="grid gap-4 xl:grid-cols-3">
        {stats.map(({ section, published, drafts }) => (
          <section key={section} className="panel">
            <h2><Link href={`/admin/${section}`} className="flex items-center justify-between hover:text-accent-text">
              {sections[section].label}<ArrowUpRight className="text-accent-text" size={18} aria-hidden />
            </Link></h2>
            <dl className="grid grid-cols-2 gap-3 border-y border-border py-5">
              <div><dt className="text-muted">Published</dt><dd className="font-mono text-2xl text-accent-text tabular-nums">{published}</dd></div>
              <div><dt className="text-muted">Drafts</dt><dd className="font-mono text-2xl tabular-nums">{drafts}</dd></div>
            </dl>
            <Link href={`/admin/${section}/new`} className="btn"><Plus size={15} /> New Item</Link>
          </section>
        ))}
      </div>
    </>
  );
}
