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
    '/images',
    '/about-editor',
]

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  const isProtected = protectedRoutes.some(p => pathname.startsWith(p));

  useEffect(() => {
    // If finished loading and there's no user on a protected route, redirect.
    if (!isUserLoading && !user && isProtected) {
      router.push('/admin-login');
    }
  }, [user, isUserLoading, router, pathname, isProtected]);

  // While loading, if on a protected route, show a loading screen.
  // This prevents child components from rendering and making premature Firestore calls.
  if (isUserLoading && isProtected) {
    return (
        <div className="flex h-screen items-center justify-center">
            <div className="text-center">
                <p>Loading...</p>
            </div>
        </div>
    );
  }

  // If not loading and no user on a protected route, render nothing (or a loader)
  // while the redirect in useEffect is happening.
  if (!user && isProtected) {
      return null;
  }

  // If loading is finished and user exists, or if the route is not protected, render children.
  return <>{children}</>;
}
