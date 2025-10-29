'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';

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
        <div className="flex items-center justify-center h-48 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground">
            Tampilan daftar transaksi dinonaktifkan untuk mencegah error.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
