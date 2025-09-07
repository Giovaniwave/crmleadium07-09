'use client';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ClipboardList,
  Landmark,
  Users,
} from 'lucide-react';
import Link from 'next/link';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/leads', label: 'Leads', icon: ClipboardList },
  { href: '/financas', label: 'Finanças', icon: Landmark },
  { href: '/experts', label: 'Experts', icon: Users },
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
              className="pl-[10%] group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:pl-0"
            >
              <Icon className="size-7 group-data-[collapsible=icon]:size-5" />
              <span className="text-lg group-data-[collapsible=icon]:hidden">{label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
