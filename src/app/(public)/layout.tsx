'use client';

import { PublicSidebar } from '@/components/layout/public-sidebar';
import { PublicHeader } from '@/components/layout/public-header';
import { SidebarProvider, SidebarInset, SidebarRail } from '@/components/ui/sidebar';

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider>
        <PublicSidebar collapsible="icon" />
        <SidebarRail />
        <SidebarInset>
          <PublicHeader />
          <main className="flex-1">{children}</main>
        </SidebarInset>
    </SidebarProvider>
  );
}
