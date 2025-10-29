'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DonationsPage() {

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Donasi Publik</CardTitle>
        <CardDescription>Daftar transaksi zakat yang diterima dari pengunjung website publik.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center h-48 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground">
            Tampilan daftar donasi dinonaktifkan untuk mencegah error.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
