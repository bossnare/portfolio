import createMiddleware from 'next-intl/middleware';
import { routing } from './src/i18n/routing';

// Next.js 16: `proxy.ts` replaces `middleware.ts`.
export default createMiddleware(routing);

export const config = {
  // Skip api, Next internals and any file with an extension (pdf, images, icons...)
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
