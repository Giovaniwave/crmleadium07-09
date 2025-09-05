'use client';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';
import { DollarSign, LayoutDashboard, Star, Users } from 'lucide-react';
import Link from 'next/link';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/leads', label: 'Leads', icon: Users },
  { href: '/financas', label: 'Finanças', icon: DollarSign },
  { href: '/experts', label: 'Experts', icon: Star },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {menuItems.map(({ href, label, icon: Icon }) => (
        <SidebarMenuItem key={href}>
          <Link href={href} legacyBehavior passHref>
            <SidebarMenuButton
              size="lg"
              isActive={pathname.startsWith(href)}
              tooltip={label}
              className="text-base"
            >
              <Icon className="size-5" />
              <span>{label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
