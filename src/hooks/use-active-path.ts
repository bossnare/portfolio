import { usePathname } from '@/src/i18n/navigation';

export function useActivePath(href: string) {
  const pathname = usePathname();
  return pathname === href || pathname.startsWith(`${href}/`);
}
