import { getTranslations, setRequestLocale } from 'next-intl/server';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Home');

  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-8 sm:py-24">
      <p className="flex items-center gap-2 font-mono text-xs font-semibold text-accent-text tabular-nums">
        <span className="h-px w-6 bg-primary" aria-hidden="true" /> M0
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{t('title')}</h1>
      <p className="mt-3 text-muted">{t('description')}</p>
    </main>
  );
}
