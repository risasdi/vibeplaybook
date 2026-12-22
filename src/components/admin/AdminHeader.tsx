'use client';

import { SquareTerminal, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

export function AdminHeader() {
  const { setTheme } = useTheme();
  return (
    <header className="flex h-16 items-center gap-2 border-b border-border bg-surface px-4 sm:px-8">
      <SquareTerminal className="text-primary" size={22} aria-hidden />
      <span className="text-base font-semibold tracking-tight">VibePlaybook</span>
      <span className="mx-1 text-muted">/</span>
      <span className="eyebrow">Admin</span>
      <button type="button" className="btn ml-auto" aria-label="Toggle light or dark mode"
        onClick={() => setTheme(value => value === 'dark' ? 'light' : 'dark')}>
        <Sun className="hidden dark:block" size={17} />
        <Moon className="dark:hidden" size={17} />
      </button>
    </header>
  );
}
