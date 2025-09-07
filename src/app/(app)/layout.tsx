
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
  SidebarFooter,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import type { ReactNode } from 'react';
import Image from 'next/image';
import { Header } from '@/components/layout/header';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
      <SidebarProvider>
        <Sidebar collapsible="icon">
          <SidebarHeader className="flex items-center justify-center p-4">
            <Link href="/dashboard" className="flex items-center">
              <Image
                src="https://i.ibb.co/XfwSQ84z/logoofic-removebg-preview.png"
                width={132}
                height={33}
                alt="LeadFlow Logo"
                className="shrink-0 object-contain group-data-[collapsible=icon]:hidden"
              />
               <Image
                src="https://i.ibb.co/hJxTM1kc/logoiconesa-removebg-preview.png"
                width={40}
                height={40}
                alt="LeadFlow Icon"
                className="shrink-0 object-contain hidden group-data-[collapsible=icon]:block"
              />
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarNav />
          </SidebarContent>
          <SidebarFooter className="group-data-[collapsible=icon]:hidden p-4 text-center text-xs text-sidebar-foreground/60">
            <p>&copy; {new Date().getFullYear()} Leadium. Todos os direitos reservados.</p>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <Header />
          <main className="flex-1 overflow-y-auto bg-gray-50/50">
            {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
  );
}
