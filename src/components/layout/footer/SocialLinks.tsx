import { useTranslations } from 'next-intl';
import { MaskedIcon } from '@/src/components/shared/MaskedIcon';
import { ButtonLink } from '../../ui/button-link';

const socialLinks = [
  {
    name: 'Instagram',
    icon: 'instagram.svg',
    href: 'https://instagram.com/thebossnare',
  },
  {
    name: 'Facebook',
    icon: 'facebook.svg',
    href: 'https://facebook.com/theletsgochris',
  },
  {
    name: 'WhatsApp',
    icon: 'whatsapp.svg',
    href: 'https://wa.me/261382742449',
  },
  {
    name: 'GitHub',
    icon: 'github.svg',
    href: 'https://github.com/bossnare',
  },
];

export function SocialLinks() {
  const t = useTranslations('Social');

  return (
    <ul className="flex gap-4">
      {socialLinks.map((socialLink) => (
        <li key={socialLink.icon}>
          <ButtonLink
            size="icon"
            variant="ghost"
            href={
              socialLink.name === 'WhatsApp'
                ? `${socialLink.href}?text=${encodeURIComponent(t('whatsappText'))}`
                : socialLink.href
            }
            title={socialLink.name}
            aria-label={t('sendMessage', { name: socialLink.name })}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#242424]/40 active:bg-[#242424]"
          >
            <MaskedIcon
              icon={socialLink.icon}
              className="size-5 bg-[#f5f5f5]!"
            />
          </ButtonLink>
        </li>
      ))}
    </ul>
  );
}
