'use client';

import { useUser } from '@/firebase';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';

const protectedRoutes = [
    '/dashboard',
    '/mustahik',
    '/muzakki',
    '/reports',
    '/settings',
    '/transactions',
    '/users',
]

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isUserLoading && !user && protectedRoutes.some(p => pathname.startsWith(p))) {
      router.push('/admin-login');
    }
  }, [user, isUserLoading, router, pathname]);

  if (isUserLoading && protectedRoutes.some(p => pathname.startsWith(p))) {
    return (
        <div className="flex h-screen items-center justify-center">
            <div className="text-center">
                <p>Loading...</p>
            </div>
        </div>
    );
  }

  return <>{children}</>;
}
