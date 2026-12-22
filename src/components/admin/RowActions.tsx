'use client';

import Link from 'next/link';
import { useState, useTransition } from 'react';
import { changeItem } from '@/lib/actions/catalog';
import { operationSchema, type Section } from '@/lib/validators/catalog';

export function RowActions({ section, id, archived }: { section: Section; id: string; archived: boolean }) {
  const [busy, start] = useTransition();
  const [error, setError] = useState('');
  function run(operation: 'archive' | 'delete') {
    if (operation === 'delete' && !confirm('Permanently delete this item? Uploaded files will remain in storage.')) return;
    const input = operationSchema.parse({ section, id, operation });
    start(async () => setError(await changeItem(input)));
  }
  return (
    <div className="tabs">
      <Link className="btn" href={`/admin/${section}/${id}`}>Edit</Link>
      {!archived && <button className="btn" disabled={busy} onClick={() => run('archive')}>Archive</button>}
      <button className="btn" disabled={busy} onClick={() => run('delete')}>Delete</button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
