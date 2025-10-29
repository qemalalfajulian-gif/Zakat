'use client';

import { PublicSidebar } from '@/components/layout/public-sidebar';
import { PublicHeader } from '@/components/layout/public-header';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <div className="bg-background text-foreground">
      <SidebarProvider>
        <PublicSidebar />
        <SidebarInset>
          <PublicHeader />
          <main className="flex-1">{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
