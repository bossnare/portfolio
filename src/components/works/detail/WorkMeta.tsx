import { useTranslations } from 'next-intl';
import { getFrameworks, type Work } from '@/src/data/works';

/** Key facts of a work (role, year, framework...) as a definition list. */
export function WorkMeta({ work }: { work: Work }) {
  const t = useTranslations('WorkDetail');
  const tTerms = useTranslations('WorkTerms');
  const frameworks = getFrameworks(work);

  const items = [
    { label: t('type'), value: tTerms(`type.${work.type}`) },
    { label: t('category'), value: tTerms(`category.${work.category}`) },
    {
      label: t('subcategory'),
      value: tTerms(`subcategory.${work.subcategory}`),
    },
    { label: t('scope'), value: tTerms(`scope.${work.scope}`) },
    {
      label: t('role'),
      value: work.roles.map((role) => tTerms(`role.${role}`)).join(', '),
    },
    { label: t('year'), value: String(work.year) },
    {
      label: t('framework'),
      value: frameworks.length ? frameworks.join(', ') : t('noFramework'),
    },
    { label: t('status'), value: tTerms(`status.${work.status}`) },
  ];

  return (
    <dl className="grid grid-cols-2 py-6 gap-x-5 gap-y-6 border-y border-border md:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col gap-1">
          <dt className="text-sm text-muted-foreground">{item.label}</dt>
          <dd className="text-base font-semibold font-display md:text-lg">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
