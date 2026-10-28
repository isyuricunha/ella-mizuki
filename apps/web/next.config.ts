import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // generated agent rule files are noise in a two-maintainer repo
  agentRules: false,
  serverExternalPackages: ['@ellamizuki/content'],
  // Local E2E: the Ella browser (cloud-lab) reaches this dev server over
  // Tailscale. Next blocks cross-origin HMR by default, so allow the host.
  allowedDevOrigins: ['100.78.106.99'],
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            // script-src needs 'unsafe-inline': prerendered pages ship inline
            // flight bootstrap scripts, and a nonce would force dynamic
            // rendering. Extend script-src when analytics is enabled.
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data:",
              "font-src 'self'",
              "connect-src 'self'",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'none'",
            ].join('; '),
          },
        ],
      },
    ]
  },
}

const withNextIntl = createNextIntlPlugin()

export default withNextIntl(nextConfig)
