'use client';

import { usePathname } from 'next/navigation';
import { SidebarTrigger, useSidebar } from '@/components/ui/sidebar';
import { Building2 } from 'lucide-react';
import Link from 'next/link';

const breadcrumbMap: { [key: string]: string } = {
  '/': 'Selamat Datang',
  '/about': 'Tentang Kami',
  '/login': 'Lengkapi Data Diri',
};

export function PublicHeader() {
  const pathname = usePathname();
  const pageTitle = breadcrumbMap[pathname] || 'SIMZAKAT';
  const { isMobile, open, openMobile } = useSidebar();
  const showTrigger = isMobile || !open;

  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        {showTrigger && <SidebarTrigger className="md:hidden" />}
        <div className="flex items-center gap-2">
            {!showTrigger && (
                 <Link href="/" className="flex items-center gap-2 text-primary md:hidden">
                    <Building2 className="h-6 w-6" />
                 </Link>
            )}
            <h1 className="text-xl font-semibold font-headline">{pageTitle}</h1>
        </div>
      </div>
    </header>
  );
}
