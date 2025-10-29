'use client';

import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';

const breadcrumbMap: { [key: string]: string } = {
  '/': 'Selamat Datang',
  '/about': 'Tentang Kami',
};

export function PublicHeader() {
  const pathname = usePathname();
  const pageTitle = breadcrumbMap[pathname] || 'SIMZAKAT';

  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="md:hidden" />
        <h1 className="text-xl font-semibold font-headline">{pageTitle}</h1>
      </div>
    </header>
  );
}
