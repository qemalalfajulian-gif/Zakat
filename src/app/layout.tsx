import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';
import { LoadingProvider } from '@/context/loading-provider';
import { RouteChangeListener } from '@/components/route-change-listener';
import { Suspense } from 'react';


export const metadata: Metadata = {
  title: 'SIMZAKAT Digital',
  description: 'Sistem Informasi Manajemen Zakat',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=PT+Sans:wght@400;700&family=Source+Code+Pro:monospace&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <FirebaseClientProvider>
            <LoadingProvider>
              <Suspense>
                <RouteChangeListener />
              </Suspense>
              {children}
            </LoadingProvider>
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
