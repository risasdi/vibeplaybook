'use client';

import { useLocale, useTranslations } from 'next-intl';
import { getPathname, usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations('Navigation');

  return (
    <div role="group" aria-label={t('language')} className="flex rounded-md border border-border">
      {routing.locales.map(lang => (
        <button
          key={lang}
          type="button"
          aria-pressed={lang === locale}
          onClick={() => {
            if (lang === locale) return;
            // Load the new root document so the theme bootstrap runs before paint.
            const target = getPathname({ href: pathname, locale: lang });
            window.location.replace(target + window.location.search + window.location.hash);
          }}
          className="size-10 rounded-md font-mono text-xs font-semibold text-muted hover:text-foreground aria-pressed:bg-canvas aria-pressed:text-accent-text"
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
