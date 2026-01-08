// sidebarMenu.ts

import { SidebarItem } from '@/components/core/sidebar';

export const sidebarMenu: SidebarItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    href: '/dashboard',
    icon: 'activity',
  },
  {
    id: 'profile',
    label: 'Profile',
    href: '/settings/profile',
    icon: 'aperture',
  },
  {
    id: 'security',
    label: 'Security',
    href: '/settings/security',
    icon: 'codepen',
  },
];
