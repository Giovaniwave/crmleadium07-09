import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
  SidebarFooter,
  SidebarMenuButton,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { Bell, Settings } from 'lucide-react';
import type { ReactNode } from 'react';
import Image from 'next/image';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader className="flex items-center justify-between p-4">
          <Link href="/dashboard" className="flex items-center justify-start">
            <Image
              src="https://i.ibb.co/XfwSQ84z/logoofic-removebg-preview.png"
              width={132}
              height={33}
              alt="LeadFlow Logo"
              className="shrink-0 object-contain"
            />
          </Link>
          <SidebarTrigger className="group-data-[collapsible=icon]:block hidden" />
        </SidebarHeader>
        <SidebarContent>
          <SidebarNav />
        </SidebarContent>
        <SidebarFooter className="group-data-[collapsible=icon]:hidden">
          <div className="flex items-center gap-2">
            <Bell className="size-5" />
            <span>Notifications</span>
          </div>
          <div className="flex items-center gap-2">
            <Settings className="size-5" />
            <span>Settings</span>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <main className="flex-1 overflow-y-auto bg-gray-50/50">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
