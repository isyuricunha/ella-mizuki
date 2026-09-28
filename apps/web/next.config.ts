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
}

const withNextIntl = createNextIntlPlugin()

export default withNextIntl(nextConfig)
