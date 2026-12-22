import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();
const mediaUrl = process.env.NEXT_PUBLIC_R2_PUBLIC_URL;
const media = mediaUrl ? new URL(mediaUrl) : null;
if (media && (media.protocol !== 'https:' || media.href !== media.origin + '/' || media.hostname.includes('*'))) {
  throw new Error('NEXT_PUBLIC_R2_PUBLIC_URL must be a single HTTPS origin.');
}

const config: NextConfig = {
  // Keep the approved project rules stable when starting the dev server.
  agentRules: false,
  experimental: { agentUpgrade: false, authInterrupts: true },
  images: {
    remotePatterns: media ? [new URL('/trends/**', media.origin)] : [],
  },
  async headers() {
    return [{
      source: '/api/admin/:path*',
      headers: [
        { key: 'Cache-Control', value: 'private, no-store' },
        { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
      ],
    }, {
      source: '/:path*',
      headers: [
        { key: 'Content-Security-Policy', value: "base-uri 'self'; frame-ancestors 'none'; object-src 'none'" },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ],
    }];
  },
};

export default withNextIntl(config);
