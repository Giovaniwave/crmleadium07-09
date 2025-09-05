import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
  SidebarFooter,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { Bell, Settings } from 'lucide-react';
import type { ReactNode } from 'react';
import Image from 'next/image';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link href="/dashboard" className="flex items-center gap-3">
            <SidebarMenuButton
              size="lg"
              className="pointer-events-none w-full !bg-transparent !p-0"
              asChild
            >
              <div className="flex items-center gap-2">
                <Image
                  src="https://i.ibb.co/k4kFzD4/Inserir-um-t-tulo-2-removebg-preview.png"
                  width={36}
                  height={36}
                  alt="LeadFlow Logo"
                  className="shrink-0"
                />
                <span className="text-2xl font-semibold">LeadFlow</span>
              </div>
            </SidebarMenuButton>
          </Link>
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
