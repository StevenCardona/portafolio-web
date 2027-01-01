import { expect, test } from '@playwright/test';

test('every page carries the security headers', async ({ request }) => {
  for (const path of ['/', '/en', '/no-existe']) {
    const response = await request.get(path);
    const headers = response.headers();

    expect(headers['content-security-policy']).toContain("default-src 'self'");
    expect(headers['content-security-policy']).not.toContain('unsafe-eval');
    expect(headers['strict-transport-security']).toContain('max-age=63072000');
    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(headers['permissions-policy']).toContain('camera=()');
    expect(headers['x-frame-options']).toBe('DENY');
    expect(headers['x-powered-by']).toBeUndefined();
  }
});

test('the browser keeps the pictures of the site', async ({ request }) => {
  const picture = await request.get('/media/studio/scene-phone.avif');

  expect(picture.status()).toBe(200);
  expect(picture.headers()['cache-control']).toBe('public, max-age=86400, stale-while-revalidate=604800');
});
