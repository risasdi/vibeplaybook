import { SquareTerminal } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';

export async function PublicHeader() {
  const t = await getTranslations('Navigation');
  return (
    <header className="border-b border-border bg-surface">
      <nav aria-label={t('label')} className="mx-auto flex min-h-16 max-w-5xl items-center gap-2 px-4 sm:px-8">
        <Link href="/" className="mr-auto flex min-h-10 items-center gap-2 font-semibold tracking-tight">
          <SquareTerminal aria-hidden="true" size={22} className="text-primary" />
          VibePlaybook
        </Link>
        <LanguageSwitcher />
        <ThemeToggle />
      </nav>
    </header>
  );
}
