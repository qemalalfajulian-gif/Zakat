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
    '/roles_admin',
    '/donations',
]

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const isProtected = protectedRoutes.some(p => pathname.startsWith(p));
    if (!isUserLoading && !user && isProtected) {
      router.push('/admin-login');
    }
  }, [user, isUserLoading, router, pathname]);

  const isProtected = protectedRoutes.some(p => pathname.startsWith(p));
  if (isUserLoading && isProtected) {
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
