'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { useLoading } from '@/context/loading-provider';

export function RouteChangeListener() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { hideLoading, showLoading } = useLoading();

  useEffect(() => {
    // When the new route is rendered, hide the loading screen.
    hideLoading();
  }, [pathname, searchParams, hideLoading]);

  // Note: We don't use a global Link component override because Next.js 13+
  // doesn't have a stable, officially supported way to do that cleanly.
  // Instead, we can rely on the fact that any navigation will trigger
  // a re-render of this component and we can hide the loading screen.
  // The `showLoading` will be called manually on link clicks or router.push().
  // However, for a simple "show on nav start, hide on nav end" experience,
  // we can leverage Suspense boundaries or future Next.js router events.
  // For now, this hook primarily handles hiding the loader on completion.
  // Showing the loader will be handled by wrapping Link components or manual calls.
  // **Update**: A better approach is to simply hide on change, and show in a custom Link,
  // but for a simpler global solution, we can try to use a small delay.

  // Let's refine this. The most reliable way is to not show loading here, but only hide.
  // Showing should happen at the point of interaction.

  return null;
}
