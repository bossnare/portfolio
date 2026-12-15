import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  images: {
    // 75 = default (cards, thumbnails); 90 = sharp large images (work cover).
    qualities: [75, 90, 95, 98],
    // Adds 2304 (1152px x 2) so retina screens get a sharp cover instead of jumping to 3840.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2304, 3840],
  },
};

export default withNextIntl(nextConfig);
