import { expect, test } from '@playwright/test';

test('admin pages are English-only, non-indexable and guarded', async ({ request }) => {
  for (const path of ['/admin', '/admin/hosting/new', '/admin/design-trends', '/admin/vault', '/admin/file.png']) {
    const res = await request.get(path, { maxRedirects: 0 });
    expect([303, 307]).toContain(res.status());
    expect(new URL(res.headers().location, res.url()).pathname).toBe('/admin/login');
    expect(res.headers()['x-robots-tag']).toBe('noindex, nofollow');
  }
});

test('media endpoints return 401 before validating unauthorized inputs', async ({ request }) => {
  const responses = [
    await request.post('/api/admin/upload-url', { data: {} }),
    await request.post('/api/admin/media', { data: {} }),
    await request.delete('/api/admin/media/invalid'),
  ];
  for (const res of responses) {
    expect(res.status()).toBe(401);
    expect(res.headers()['x-robots-tag']).toBe('noindex, nofollow');
  }
});

test('login renders cleanly, validates credentials and supports keyboard and theme controls', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => {
    if (['error', 'warning'].includes(m.type())) errors.push(m.text());
  });
  const response = await page.goto('/admin');
  await expect(page).toHaveURL('/admin/login');
  expect(response?.headers()['x-robots-tag']).toBe('noindex, nofollow');
  await expect(page).toHaveTitle(/Admin sign in/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex, nofollow/);
  await expect(page.getByRole('heading', { name: 'Admin sign in' })).toBeVisible();
  await expect(page.getByText(/sign up|sign out/i)).toHaveCount(0);
  for (const width of [1440, 1280, 768, 390, 360]) {
    await page.setViewportSize({ width, height: 800 });
    await expect(page.getByRole('button', { name: 'Sign in' })).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.getByRole('button', { name: 'Sign in' }).press('Enter');
  await expect(page.locator('form').getByRole('alert')).toBeVisible();
  await page.getByRole('button', { name: 'Show password' }).click();
  await expect(page.locator('#password')).toHaveAttribute('type', 'text');
  await page.getByRole('button', { name: 'Toggle light or dark mode' }).click();
  await expect(page.locator('html')).toHaveClass('light');
  await expect(page.locator('nextjs-portal')).toHaveCount(0);
  expect(errors).toEqual([]);
});
