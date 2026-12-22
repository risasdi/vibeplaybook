import Link from 'next/link';
import { Plus } from 'lucide-react';
import { listItems } from '@/lib/queries/admin';
import { sections } from '@/lib/validators/catalog';
import { statusSchema } from '@/lib/validators/shared';
import { RowActions } from '@/components/admin/RowActions';

export default async function ListPage({ params, searchParams }: {
  params: Promise<{ section: string }>;
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  const { section, status, items } = await listItems((await params).section, (await searchParams).status);
  const base = '/admin/' + section;
  return (
    <>
      <div className="tabs justify-between">
        <h1>{sections[section].label}</h1>
        <Link className="btn primary" href={base + '/new'}><Plus size={15} /> New Item</Link>
      </div>
      <nav aria-label="Filter by status" className="tabs">
        {['all', ...statusSchema.options].map(value => (
          <Link className="btn capitalize" key={value} aria-current={(status ?? 'all') === value ? 'page' : undefined}
            href={value === 'all' ? base : base + '?status=' + value}>{value}</Link>
        ))}
      </nav>
      <ul className="divide-y divide-border rounded-xl border border-border bg-surface">
        {items.map(row => (
          <li key={row.id} className="flex flex-wrap items-center gap-4 p-4">
            <div className="min-w-0 flex-1 basis-44">
              <Link className="font-medium break-words hover:text-accent-text" href={base + '/' + row.id}>{row.title}</Link>
              <p className="mt-1 font-mono text-xs break-all text-muted">{row.slug}</p>
            </div>
            {row.missing && <span className="text-xs text-accent-text">Missing ID</span>}
            <span className="eyebrow">{row.status}</span>
            <RowActions section={section} id={row.id} archived={row.status === 'archived'} />
          </li>
        ))}
        {!items.length && <li className="p-6 text-muted">No items match this filter.</li>}
      </ul>
    </>
  );
}
