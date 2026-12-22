import { expect, test } from '@playwright/test';

test('root honors Accept-Language, cookie precedence and English fallback', async ({ request }) => {
  for (const [language, expected] of [['id-ID', 'id'], ['en-US', 'en'], ['fr', 'en']]) {
    const response = await request.get('/', {
      headers: { 'Accept-Language': language },
      maxRedirects: 0,
    });
    expect(response.status()).toBe(307);
    expect(new URL(response.headers().location, response.url()).pathname).toBe('/' + expected);
  }
  const preferred = await request.get('/', {
    headers: { 'Accept-Language': 'en', cookie: 'NEXT_LOCALE=id' },
    maxRedirects: 0,
  });
  expect(new URL(preferred.headers().location, preferred.url()).pathname).toBe('/id');
});

test('admin, API and static assets bypass locale redirects', async ({ request }) => {
  for (const path of ['/admin/login', '/api/status', '/robots.txt', '/sitemap.xml']) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.headers().location).toBeUndefined();
    if (path.startsWith('/admin')) {
      expect(response.headers()['x-robots-tag']).toBe('noindex, nofollow');
    }
  }
});

test('switches language and theme without hydration or layout errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', message => {
    if (['warning', 'error'].includes(message.type())) {
      errors.push(`${message.location().url} ${message.text()}`);
    }
  });
  page.on('pageerror', error => errors.push(error.message));

  const html = page.locator('html');
  const heading = page.getByRole('heading', { level: 1 });
  const query = '?q=hello+world&tag=a&tag=b';
  await page.goto('/' + query);
  await expect(page).toHaveURL('/en' + query);
  await expect(page).toHaveTitle('VibePlaybook');
  await expect(heading).toHaveText('Website playbook');
  await expect(html).toHaveAttribute('lang', 'en');
  await expect(html).toHaveClass('dark');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(9, 9, 11)');

  await page.getByRole('button', { name: 'ID', exact: true }).click();
  await expect(page).toHaveURL('/id' + query);
  await expect(html).toHaveAttribute('lang', 'id');
  await expect(heading).toHaveText('Panduan membuat website');
  await page.getByRole('button', { name: /Ganti mode/ }).click();
  await expect(html).toHaveClass('light');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(250, 250, 250)');

  await page.goto('/');
  await expect(page).toHaveURL('/id');
  await expect(html).toHaveClass('light');
  await expect(heading).toBeVisible();
  await page.getByRole('button', { name: 'EN', exact: true }).click();
  await expect(page).toHaveURL('/en');
  await expect(heading).toHaveText('Website playbook');
  await page.getByRole('button', { name: /Switch between/ }).press('Enter');
  await expect(html).toHaveClass('dark');
  await expect(page.locator('nextjs-portal')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('keeps the navbar and placeholder in view in both locales', async ({ page }) => {
  for (const locale of ['en', 'id']) {
    await page.goto('/' + locale);
    if (locale === 'id') {
      await page.getByRole('button', { name: /Ganti mode/ }).click();
      await expect(page.locator('html')).toHaveClass('light');
    }
    for (const width of [360, 390, 768, 1280, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      await expect(page.getByRole('navigation')).toBeInViewport();
      await expect(page.getByRole('heading')).toBeInViewport();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  }
});
