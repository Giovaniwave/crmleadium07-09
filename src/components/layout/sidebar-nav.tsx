'use client';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';
import { Home, Users, DollarSign, Award } from 'lucide-react';
import Link from 'next/link';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/leads', label: 'Leads', icon: Users },
  { href: '/financas', label: 'Finanças', icon: DollarSign },
  { href: '/experts', label: 'Experts', icon: Award },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {menuItems.map(({ href, label, icon: Icon }) => (
        <SidebarMenuItem key={href}>
          <Link href={href}>
            <SidebarMenuButton
              size="lg"
              isActive={pathname.startsWith(href)}
              tooltip={label}
              className="pl-[10%]"
            >
              <Icon className="size-6" />
              <span className="text-lg">{label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
