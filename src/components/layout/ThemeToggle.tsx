'use client';

import { Moon, Sun } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';

export function ThemeToggle() {
  const { setTheme } = useTheme();
  const t = useTranslations('Navigation');

  return (
    <button
      type="button"
      aria-label={t('theme')}
      onClick={() => setTheme(current => current === 'light' ? 'dark' : 'light')}
      className="grid size-10 place-items-center rounded-md border border-border hover:border-primary hover:text-primary-hover"
    >
      <Sun aria-hidden="true" size={18} className="hidden dark:block" />
      <Moon aria-hidden="true" size={18} className="dark:hidden" />
    </button>
  );
}
