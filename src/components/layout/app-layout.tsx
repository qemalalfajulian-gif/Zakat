import { ProtectedRoute } from '@/components/auth/protected-route';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Header } from '@/components/layout/header';
import { SidebarProvider, SidebarInset, SidebarRail } from '@/components/ui/sidebar';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar collapsible="icon" />
      <SidebarRail />
      <SidebarInset>
        <ProtectedRoute>
          <Header />
          <main className="p-4 sm:p-6 lg:p-8 animate-in fade-in-0 zoom-in-95 duration-500">
            {children}
          </main>
        </ProtectedRoute>
      </SidebarInset>
    </SidebarProvider>
  );
}
