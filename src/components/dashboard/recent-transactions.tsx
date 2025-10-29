'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { sampleTransactions } from '@/lib/seed-data';
import { Timestamp } from 'firebase/firestore';


export type Transaction = {
  id?: string;
  name: string;
  type: 'Penerimaan' | 'Penyaluran';
  amount: number;
  transactionDate: Timestamp;
  source?: 'public' | 'internal';
};

export function RecentTransactions({ publicOnly = false, limit: queryLimit = 5 }) {
  
  const transactions: Transaction[] = sampleTransactions
    .filter(t => publicOnly ? t.source === 'public' : true)
    .slice(0, publicOnly ? undefined : queryLimit);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };
  
  const getTypeLabel = (type: 'Penerimaan' | 'Penyaluran') => {
    return type === 'Penerimaan' ? 'Penerimaan' : 'Penyaluran';
  };

  const cardTitle = publicOnly ? 'Donasi Publik Terkini (Data Internal)' : 'Transaksi Terkini (Data Internal)';
  const cardDescription = publicOnly ? 'Contoh donasi yang diterima dari halaman publik.' : `Contoh ${queryLimit} transaksi zakat terakhir.`;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline">{cardTitle}</CardTitle>
          <CardDescription>{cardDescription}</CardDescription>
        </div>
        {!publicOnly && (
            <Button asChild variant="outline" size="sm">
              <Link href="/transactions">
                Lihat Semua <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
        )}
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nama</TableHead>
              <TableHead className="hidden sm:table-cell">Tipe</TableHead>
              <TableHead className="text-right">Jumlah</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.length > 0 ? (
              transactions.map((transaction, index) => (
              <TableRow key={transaction.id || index}>
                <TableCell>
                  <div className="font-medium">{transaction.name || 'Tanpa Keterangan'}</div>
                  <div className="text-sm text-muted-foreground md:hidden">{getTypeLabel(transaction.type)}</div>
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  <Badge
                    variant={transaction.type === 'Penerimaan' ? 'secondary' : 'destructive'}
                    className="capitalize"
                  >
                    {getTypeLabel(transaction.type)}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">{formatCurrency(transaction.amount)}</TableCell>
              </TableRow>
            ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="text-center h-24">Belum ada data.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
