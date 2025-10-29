'use client';

import { PublicSidebar } from '@/components/layout/public-sidebar';
import { PublicHeader } from '@/components/layout/public-header';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  // As there is now a dedicated /admin-login page, we dont render public layout for it
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
  if(pathname === '/admin-login') {
    return <>{children}</>;
  }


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
