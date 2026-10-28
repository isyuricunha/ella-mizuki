import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

import { analyticsCspOrigins } from './src/lib/analytics'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // generated agent rule files are noise in a two-maintainer repo
  agentRules: false,
  serverExternalPackages: ['@ellamizuki/content'],
  // Local E2E: the Ella browser (cloud-lab) reaches this dev server over
  // Tailscale. Next blocks cross-origin HMR by default, so allow the host.
  allowedDevOrigins: ['100.78.106.99'],
  async headers() {
    // The analytics host origin is derived from the same env var that loads
    // the script, so enabling analytics never conflicts with this CSP.
    const analyticsOrigins = analyticsCspOrigins(process.env.NEXT_PUBLIC_UMAMI_SRC)
    // script-src needs 'unsafe-inline': prerendered pages ship inline flight
    // bootstrap scripts, and a nonce would force dynamic rendering.
    const scriptSrc = ["'self'", "'unsafe-inline'", ...analyticsOrigins].join(' ')
    const connectSrc = ["'self'", ...analyticsOrigins].join(' ')
    const csp = [
      "default-src 'self'",
      `script-src ${scriptSrc}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data:",
      "font-src 'self'",
      `connect-src ${connectSrc}`,
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ].join('; ')
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Content-Security-Policy', value: csp },
        ],
      },
    ]
  },
}

const withNextIntl = createNextIntlPlugin()

export default withNextIntl(nextConfig)
