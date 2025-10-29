'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';

export default function DonationsPage() {

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Donasi Publik</CardTitle>
        <CardDescription>Daftar transaksi zakat yang diterima dari pengunjung website publik.</CardDescription>
      </CardHeader>
      <CardContent>
        <RecentTransactions publicOnly />
      </CardContent>
    </Card>
  );
}
