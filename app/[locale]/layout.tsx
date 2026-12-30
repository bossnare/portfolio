import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/src/i18n/routing';
import { localizedAlternates, OG_LOCALE } from '@/src/i18n/seo';
import localFont from 'next/font/local';
// import { GoogleAnalytics } from '@next/third-parties/google';
import { Footer } from '@/src/components/layout/footer/Footer';
import { Header } from '@/src/components/layout/header/Header';
import { ThemeProvider } from '@/src/components/providers/ThemeProvider';
import { ThemeClassKeeper } from '@/src/components/providers/ThemeClassKeeper';
import { RippleRoot } from '@/src/components/providers/RippleRoot';
import '../globals.css';
import { SmoothAnchor } from '@/src/components/providers/smooth-anchor';
import { MotionConfig } from 'motion/react';
import { ImagePreview } from '@/src/components/layout/ImagePreview';

const clashDisplay = localFont({
  src: '../fonts/ClashDisplay-Variable.woff2',
  variable: '--font-clash-display',
  display: 'swap',
});

// const generalSans = localFont({
//   src: './fonts/GeneralSans-Variable.woff2',
//   variable: '--font-general-sans',
//   display: 'swap',
// });

const satoshi = localFont({
  src: '../fonts/Satoshi-Variable.woff2',
  variable: '--font-satoshi',
  display: 'swap',
});

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: Omit<LayoutProps, 'children'>): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return {
    metadataBase: new URL('https://christorazafimanga.is-a.dev'),
    title: {
      default: t('defaultTitle'),
      template: '%s | Christo Razafimanga',
    },
    description: t('description'),
    alternates: localizedAlternates(locale, '/'),
    openGraph: {
      type: 'website',
      siteName: 'Christo Razafimanga',
      locale: OG_LOCALE[locale],
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALE[l]),
    },
  };
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@id': 'https://christorazafimanga.is-a.dev/#person',
  '@type': 'Person',
  name: 'Christo Razafimanga',
  givenName: 'Christo',
  familyName: 'Razafimanga',
  alternateName: ['Razafimanga Gervais Christo', 'BossNare'],
  url: 'https://christorazafimanga.is-a.dev',
  image: 'https://christorazafimanga.is-a.dev/images/christo.png',
  jobTitle: 'Full-Stack Web Developer & Designer',
  brand: {
    '@type': 'Brand',
    '@id': 'https://christorazafimanga.is-a.dev/#brand',
    name: "Let's Go Chris",
    alternateName: 'LGC',
    logo: 'https://christorazafimanga.is-a.dev/images/lgc.png',
    url: 'https://christorazafimanga.is-a.dev',
  },

  sameAs: [
    'https://github.com/bossnare',
    'https://www.facebook.com/thebossnare',
    'https://facebook.com/theletsgochris',
    'https://www.instagram.com/thebossnare',
    'https://www.x.com/thebossnare',
    'https://www/tiktok.com/@thebossnare',
  ],
  knowsAbout: [
    'Web Development',
    'SaaS',
    'Full-Stack Development',
    'TypeScript',
    'React',
    'Next.js',
    'NestJS',
    'Symfony backend API',
    'PostegreSQL',
    'MySQL',
    'Prisma',
    'Web Design',
    'Graphic design',
    'UI Design',
    'REST API',
  ],
  alumniOf: [
    {
      '@type': 'CollegeOrUniversity',
      name: 'E-media Madagascar',
    },
    {
      '@type': 'EducationalOrganization',
      name: 'Digital Training Center(DTC)',
    },
  ],
  knowsLanguage: ['mg', 'fr', 'en'],
};

export default async function RootLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  const tHeader = await getTranslations({ locale, namespace: 'Header' });

  return (
    <html
      suppressHydrationWarning
      lang={locale}
      className={`${clashDisplay.variable} ${satoshi.variable} antialiased`}
    >
      <body className="font-sans font-[optical-sizing:auto] flex flex-col">
        <NextIntlClientProvider>
          <MotionConfig reducedMotion="user">
            <SmoothAnchor />
            <RippleRoot />
            <ThemeProvider
              attribute="class"
              defaultTheme="dark"
              enableSystem
              disableTransitionOnChange
            >
              <ThemeClassKeeper />
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-2000 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-foreground focus:shadow-lg"
              >
                {tHeader('skipToContent')}
              </a>
              <div className="flex flex-col items-center justify-center flex-1 min-h-screen">
                <Header />
                <main
                  id="main-content"
                  tabIndex={-1}
                  className="w-full pt-8 pb-20 md:pt-0 focus:outline-none"
                >
                  {children}
                </main>
                <Footer />
              </div>

              <div className="fixed inset-0 hidden bg-black/70 z-999">
                <div className="h-full mx-auto py-auto max-w-[1200px]">
                  <ImagePreview
                    className="size-full"
                    src="/images/profile.png"
                    width={1000}
                    height={1000}
                    alt=""
                  />
                </div>
              </div>
              {/* <GoogleAnalytics /> */}
              <Analytics />
            </ThemeProvider>
          </MotionConfig>
        </NextIntlClientProvider>
        {/* jsonLd - SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              ...personJsonLd,
              jobTitle: t('jobTitle'),
              description: t('description'),
              inLanguage: locale,
            }),
          }}
        />
      </body>
    </html>
  );
}
