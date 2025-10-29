'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit, Timestamp } from 'firebase/firestore';

export type Transaction = {
  id: string;
  name: string;
  type: 'Penerimaan' | 'Penyaluran';
  amount: number;
  transactionDate: Timestamp;
};

export function RecentTransactions() {
  const firestore = useFirestore();

  const recentTransactionsQuery = useMemoFirebase(
    () => {
      if (!firestore) return null;
      return query(
        collection(firestore, 'zakat_transactions'),
        orderBy('transactionDate', 'desc'),
        limit(5)
      );
    },
    [firestore]
  );
  
  const { data: transactions, isLoading } = useCollection<Transaction>(recentTransactionsQuery);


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

  const renderSkeleton = () => (
    Array.from({ length: 5 }).map((_, i) => (
      <TableRow key={i}>
        <TableCell><Skeleton className="h-5 w-24" /></TableCell>
        <TableCell className="hidden sm:table-cell"><Skeleton className="h-6 w-28" /></TableCell>
        <TableCell className="text-right"><Skeleton className="h-5 w-20 ml-auto" /></TableCell>
      </TableRow>
    ))
  );

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline">Transaksi Terkini</CardTitle>
          <CardDescription>Daftar 5 transaksi zakat terakhir.</CardDescription>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href="/transactions">
            Lihat Semua <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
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
            {isLoading ? renderSkeleton() : transactions && transactions.length > 0 ? (
              transactions.map((transaction) => (
              <TableRow key={transaction.id}>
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
                <TableCell colSpan={3} className="text-center h-24">Belum ada transaksi.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
