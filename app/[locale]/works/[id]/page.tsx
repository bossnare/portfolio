import Image from 'next/image';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/src/i18n/navigation';
import { routing } from '@/src/i18n/routing';
import { localizedAlternates } from '@/src/i18n/seo';
import { ArrowLeft, ArrowUpRight, MoveRight } from 'lucide-react';
import { works } from '@/src/data/works';
import { Page } from '@/src/components/Page';
import { MaskedIcon } from '@/src/components/MaskedIcon';
import { OpenExternalLink } from '@/src/components/link';
import { Tag } from '@/src/components/ui/tag';

type Props = { params: Promise<{ locale: string; id: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    works.map((work) => ({ locale, id: work.id }))
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, id } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const work = works.find((w) => w.id === id);
  const t = await getTranslations({ locale, namespace: 'WorkDetail' });

  if (!work)
    return {
      title: t('notFound'),
      robots: { index: false, follow: false }, // stop indexing and follow this not found page work
    };

  const tItem = await getTranslations({
    locale,
    namespace: `WorkItems.${work.id}`,
  });

  return {
    title: work.brandName,
    description: tItem('description'),
    alternates: localizedAlternates(locale, `/works/${id}`),
  };
}

// Small outlined label used as section marker (same style as the "About" pill).
const pillCn =
  'w-fit rounded-lg border border-border px-3.5 py-1.5 text-sm text-muted-foreground';

const sectionTitleCn =
  'font-display text-2xl md:text-3xl font-bold leading-tight tracking-tight max-w-2xl';

export default async function WorkPage({ params }: Props) {
  const { locale, id } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const work = works.find((w) => w.id === id);
  if (!work) notFound();

  const t = await getTranslations({ locale, namespace: 'WorkDetail' });
  const tItem = await getTranslations({
    locale,
    namespace: `WorkItems.${work.id}`,
  });
  const tItems = await getTranslations({ locale, namespace: 'WorkItems' });

  const othersWorks = works.filter((w) => w.id !== id);

  // Optional: real screenshots. Add `gallery: ['file.png', ...]` (files in /public/images)
  // to a work in works.ts and the section appears. `previews` is untouched.
  const gallery: string[] = 'gallery' in work ? (work.gallery as string[]) : [];

  const meta = [
    ...(tItem.raw('metadata') as { label: string; value: string[] }[]).map(
      (m) => ({
        label: m.label,
        value: m.value.join(', '),
      })
    ),
    { label: t('type'), value: tItem('type') },
    { label: t('status'), value: tItem('status') },
  ];

  return (
    <Page>
      <div className="flex flex-col gap-12 md:gap-16">
        {/* Back */}
        <Link
          href="/works"
          className="flex items-center gap-2 px-2 -ml-2 text-sm transition-colors rounded-full h-11 w-fit text-muted-foreground hover:text-primary active:opacity-70"
        >
          <ArrowLeft className="size-4" />
          {t('allWorks')}
        </Link>

        {/* Hero */}
        <section className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div
              style={{ backgroundColor: work.color }}
              className="flex items-center justify-center size-12 shrink-0 rounded-2xl"
            >
              {work.personal && work.logoIcon ? (
                <MaskedIcon
                  style={{ backgroundColor: work.textColor }}
                  icon={work.logoIcon}
                  className="size-8"
                />
              ) : (
                <span
                  style={{ color: work.textColor }}
                  className="text-xs font-semibold leading-3 text-center font-display max-w-10"
                >
                  {work.brandName}
                </span>
              )}
            </div>
            <span className={pillCn}>{tItem('category')}</span>
          </div>

          <h1 className="font-display text-4xl md:text-6xl font-extrabold leading-[1.02] tracking-tight">
            {work.brandName}
          </h1>

          <p className="max-w-xl text-base md:text-lg text-muted-foreground">
            {tItem('description')}
          </p>

          {work.personal && (
            <div className="flex flex-wrap items-center gap-3 mt-2">
              {work.link && (
                <OpenExternalLink
                  href={work.link}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 font-display font-semibold text-primary-foreground transition hover:brightness-110 active:scale-[0.98] active:opacity-80"
                >
                  {t('visitLive')}
                  <ArrowUpRight className="size-4" />
                </OpenExternalLink>
              )}
              {work.github && (
                <OpenExternalLink
                  href={work.github}
                  aria-label={t('sourceAria', { name: work.brandName })}
                  className="inline-flex items-center justify-center h-12 gap-2 px-5 font-medium transition-colors border rounded-full border-border hover:border-primary/50 hover:text-primary active:opacity-70"
                >
                  <MaskedIcon
                    className="size-4 bg-current!"
                    icon="github.svg"
                  />
                  {t('sourceCode')}
                </OpenExternalLink>
              )}
            </div>
          )}
        </section>

        {/* Cover screenshot */}
        <div className="flex flex-col gap-3">
          <div className="relative overflow-hidden border aspect-16/10 rounded-3xl border-border bg-card">
            <Image
              priority
              src={`/images/${work.coverImage}`}
              alt={t('previewAlt', { name: work.brandName })}
              fill
              sizes="(min-width: 1024px) 960px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Meta */}
        <dl className="grid grid-cols-2 py-6 gap-x-5 gap-y-6 border-y border-border md:grid-cols-3">
          {meta.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <dt className="text-sm text-muted-foreground">{item.label}</dt>
              <dd className="text-base font-semibold font-display md:text-lg">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Overview + technologies */}
        <section className="flex flex-col gap-5">
          <span className={pillCn}>{t('overviewPill')}</span>
          <h2 className={sectionTitleCn}>{t('overviewTitle')}</h2>
          <p className="max-w-xl text-base md:text-lg text-muted-foreground">
            {tItem('overview')}
          </p>

          <ol className="flex flex-col max-w-2xl mt-4 border-t border-border">
            {(
              tItem.raw('features') as { title: string; description: string }[]
            ).map((feature, i) => (
              <li
                key={feature.title}
                className="flex gap-4 py-5 border-b border-border md:gap-6"
              >
                <span className="min-w-7 pt-0.5 font-display text-sm font-medium text-primary">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-semibold font-display md:text-xl">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="flex flex-col gap-3 mt-6">
            <span className="text-sm text-muted-foreground">
              {t('technologies')}
            </span>
            <ul className="flex flex-wrap gap-2">
              {work.technologies.map((tech) => (
                <li key={tech}>
                  <Tag>{tech}</Tag>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Screens (only when real screenshots exist) */}
        {gallery.length > 0 && (
          <section className="flex flex-col gap-5">
            <span className={pillCn}>{t('screens')}</span>
            <h2 className={sectionTitleCn}>{t('closerLook')}</h2>
            <div className="flex gap-4 px-4 pb-2 -mx-4 overflow-x-auto snap-x snap-mandatory md:mx-0 md:px-0">
              {gallery.map((file, i) => (
                <div
                  key={file}
                  className="relative w-64 overflow-hidden border aspect-4/5 shrink-0 snap-start rounded-2xl border-border bg-card md:w-80"
                >
                  <Image
                    src={`/images/${file}`}
                    alt={t('screenAlt', { name: work.brandName, n: i + 1 })}
                    fill
                    sizes="320px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Other works */}
        {othersWorks.length > 0 && (
          <section className="flex flex-col gap-5">
            <span className={pillCn}>{t('more')}</span>
            <h2 className={sectionTitleCn}>{t('otherWorks')}</h2>
            <ul className="flex flex-col border-t border-border">
              {othersWorks.map((other) => (
                <li key={other.id} className="border-b border-border">
                  <Link
                    href={`/works/${other.id}`}
                    className="flex items-center gap-4 py-4 transition-colors group active:opacity-70"
                  >
                    <div
                      style={{ backgroundColor: other.color }}
                      className="flex items-center justify-center size-12 shrink-0 rounded-2xl"
                    >
                      {other.personal && other.logoIcon ? (
                        <MaskedIcon
                          style={{ backgroundColor: other.textColor }}
                          icon={other.logoIcon}
                          className="size-8"
                        />
                      ) : (
                        <span
                          style={{ color: other.textColor }}
                          className="text-xs font-semibold leading-3 text-center font-display max-w-10"
                        >
                          {other.brandName}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-col min-w-0 grow">
                      <span className="text-lg font-bold truncate transition-colors font-display group-hover:text-primary">
                        {other.brandName}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {tItems(`${other.id}.category`)}
                      </span>
                    </div>
                    <span className="grid transition-colors border rounded-full size-11 shrink-0 place-items-center border-border group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                      <MoveRight className="size-4.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </Page>
  );
}
