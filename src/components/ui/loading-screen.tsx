'use client';

import { useState, useEffect } from 'react';
import { Building2 } from 'lucide-react';

export function LoadingScreen() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Render nothing on the server, and only render the loading screen on the client.
  if (!isClient) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[9999] flex h-screen w-full flex-col items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="relative flex h-24 w-24 items-center justify-center">
        <div
          className="absolute h-full w-full rounded-full bg-primary/50"
          style={{ animation: 'pulse-fade 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}
        />
        <div
          className="absolute h-full w-full rounded-full bg-primary/50"
          style={{ animation: 'pulse-fade 2s cubic-bezier(0.4, 0, 0.6, 1) infinite', animationDelay: '1s' }}
        />
        <Building2 className="h-10 w-10 text-primary" />
      </div>
      <p className="mt-4 text-sm font-medium text-muted-foreground">Memuat...</p>
    </div>
  );
}
