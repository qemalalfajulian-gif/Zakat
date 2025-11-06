'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { User, LogOut } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useLoading } from '@/context/loading-provider';

const breadcrumbMap: { [key: string]: string | ((pathname: string) => string) } = {
  '/dashboard': 'Dashboard',
  '/muzakki': 'Manajemen Muzakki',
  '/mustahik': 'Manajemen Mustahik',
  '/transactions': 'Manajemen Transaksi',
  '/transactions/new': 'Tambah Transaksi Baru',
  '/transactions/edit': (pathname: string) => {
    const id = pathname.split('/').pop();
    return `Edit Transaksi`;
  },
  '/donations': 'Donasi Publik',
  '/reports': 'Laporan',
  '/settings': 'Pengaturan',
  '/images': 'Gambar Situs',
  '/about-editor': 'Editor Tentang Kami',
  '/content-editor': 'Editor Konten Publik',
};

const getPageTitle = (pathname: string) => {
  for (const key in breadcrumbMap) {
    if (pathname.startsWith(key)) {
      const value = breadcrumbMap[key];
      if (typeof value === 'function') {
        return value(pathname);
      }
      return value;
    }
  }
  return 'SIMZAKAT';
};


export function Header() {
  const pathname = usePathname();
  const pageTitle = getPageTitle(pathname);
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { showLoading } = useLoading();

  useEffect(() => {
    // If auth state is resolved and there is no user, redirect to login.
    if (!isUserLoading && !user) {
      router.replace('/admin-login');
    }
  }, [user, isUserLoading, router]);


  const handleLogout = async () => {
    if (auth) {
      showLoading();
      await signOut(auth);
      // After sign out, the useEffect above will trigger the redirect.
      // Forcing a hard refresh can also help clear state.
      window.location.href = '/admin-login';
    }
  };
  
  const getInitials = (name?: string | null) => {
    if (!name) return user?.email?.charAt(0).toUpperCase() || '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  // While checking auth or if there's no user, show a loading state
  // to prevent flicker of the dashboard content.
  if (isUserLoading || !user) {
    // This uses the global loading screen
    return null;
  }

  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="md:hidden" />
        <h1 className="text-xl font-semibold font-headline">{pageTitle}</h1>
      </div>
      <div className="flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-10 w-10 rounded-full">
              <Avatar className="h-10 w-10">
                <AvatarImage src={user?.photoURL || undefined} alt={user?.displayName || 'User Avatar'} />
                <AvatarFallback>{getInitials(user?.displayName)}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{user?.displayName || 'Pengguna'}</p>
                <p className="text-xs leading-none text-muted-foreground">{user?.email}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push('/settings')}>
              <User className="mr-2 h-4 w-4" />
              <span>Profil</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Keluar</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
