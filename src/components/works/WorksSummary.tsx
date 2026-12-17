import { works } from '@/src/data/works';
import { useTranslations } from 'next-intl';

export function WorksSummary() {
  const t = useTranslations('Works.summary');
  const projectLength = works.length;

  const items = [
    { value: `${projectLength}`, label: t('selected') },
    { value: '08+', label: t('iterations') },
    { value: '100%', label: t('care') },
  ];

  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <li
          key={item.label}
          className="p-5 border rounded-lg shadow-sm border-border bg-background/80"
        >
          <p className="text-3xl font-semibold text-foreground font-display">
            {item.value}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">{item.label}</p>
        </li>
      ))}
    </ul>
  );
}
