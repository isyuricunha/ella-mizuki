import createMiddleware from 'next-intl/middleware'

import { routing } from './i18n/routing'

export default createMiddleware(routing)

export const config = {
  // Matcher ignoring static assets, API routes and files with extensions
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
