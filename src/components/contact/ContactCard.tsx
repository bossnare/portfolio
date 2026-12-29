'use client';

import { Mail, MessageSquare, Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { Contact } from '@/src/data/contacts';
import { useNavigation } from '@/src/hooks/use-navigation';
import { handleWait } from '@/src/utils/handle-wait';

const contactIcons = {
  mail: Mail,
  phone: Phone,
  message: MessageSquare,
};

const isWebUrl = (url: string) => /^https?:\/\//.test(url);

export function ContactCard({ contact }: { contact: Contact }) {
  const t = useTranslations('Contact');
  const { goTo } = useNavigation();
  const Icon = contactIcons[contact.icon as keyof typeof contactIcons] ?? Mail;

  const link =
    contact.key === 'email'
      ? `${contact.link}?subject=${encodeURIComponent(t('emailSubject'))}&body=${encodeURIComponent(t('emailBody'))}`
      : contact.link;

  return (
    <article className="flex flex-row gap-3 py-4 md:flex-col">
      <Icon aria-hidden="true" className="mt-0.5 text-primary size-5 md:mt-0" />
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="font-medium font-display">
            {t(`items.${contact.key}.name`)}
          </h2>
          <p className="text-sm text-muted-foreground">
            {t(`items.${contact.key}.content`)}
          </p>
        </div>
        <a
          href={link}
          {...(isWebUrl(link) && {
            target: '_blank',
            rel: 'noopener noreferrer',
          })}
          className="font-medium w-fit text-muted-foreground font-display hover:text-primary hover:underline active:underline active:text-primary dark:active:bg-[#1a1a1a]"
          onClick={(e) => {
            e.preventDefault();
            handleWait(() => goTo({ href: link, openExternal: true }), 500);
          }}
        >
          {contact.key === 'whatsapp'
            ? t(`items.${contact.key}.contactHint`)
            : contact.contact}
        </a>
      </div>
    </article>
  );
}
