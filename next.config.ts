import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const isDevelopment = process.env.NODE_ENV === 'development';

// Prerendered pages cannot carry a nonce, so inline scripts are allowed (delivery/deployment.md §4)
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'X-Frame-Options', value: 'DENY' },
];

/** A day, and a week more while the new one arrives: a picture can change without changing its name */
const mediaCache = { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' };

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // AGENTS.md is written by hand: Next.js must not add its own blocks
  agentRules: false,
  experimental: { agentUpgrade: false },
  headers: async () => [
    { source: '/(.*)', headers: securityHeaders },
    { source: '/media/(.*)', headers: [mediaCache] },
  ],
};

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

export default withNextIntl(nextConfig);
