'use client';

import type { Contact } from '@/src/data/contacts';
import { useNavigation } from '@/src/hooks/use-navigation';
import { handleWait } from '@/src/utils/handle-wait';
import { Mail, MessageSquare, Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';

const contactIcons = {
  mail: Mail,
  phone: Phone,
  message: MessageSquare,
};

export function ContactCard({ contact }: { contact: Contact }) {
  const t = useTranslations('Contact');
  const { goTo } = useNavigation();
  const Icon = contactIcons[contact.icon as keyof typeof contactIcons] ?? Mail;
  const link =
    contact.key === 'email'
      ? `${contact.link}?subject=${encodeURIComponent(t('emailSubject'))}&body=${encodeURIComponent(t('emailBody'))}`
      : contact.link;

  return (
    <div className="flex flex-row gap-3 py-4 md:flex-col">
      <Icon className="mt-0.5 text-primary size-5 md:mt-0" />
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <span className="font-medium font-display">{t(`items.${contact.key}.name`)}</span>
          <span className="text-sm text-muted-foreground">
            {t(`items.${contact.key}.content`)}
          </span>
        </div>
        <a
          href={link}
          className="font-medium w-fit text-muted-foreground font-display hover:text-primary hover:underline active:underline active:text-primary dark:active:bg-[#1a1a1a]"
          onClick={(e) => {
            e.preventDefault();
            handleWait(
              () => goTo({ href: link, openExternal: true }),
              500
            );
          }}
        >
          {contact.contact}
        </a>
      </div>
    </div>
  );
}
