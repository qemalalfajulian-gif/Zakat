'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';

export default function TransactionsPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline">Manajemen Transaksi</CardTitle>
          <CardDescription>Catat dan kelola semua transaksi penerimaan dan penyaluran zakat.</CardDescription>
        </div>
        <Button asChild>
          <Link href="/transactions/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Tambah Transaksi
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <RecentTransactions />
      </CardContent>
    </Card>
  );
}
