'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';

type ZakatTransaction = {
  id: string;
  description: string;
  type: 'revenue' | 'distribution';
  amount: number;
  transactionDate: string;
}

export function RecentTransactions() {
  const firestore = useFirestore();
  const transactionsRef = useMemoFirebase(() => 
    query(collection(firestore, 'zakat_transactions'), orderBy('transactionDate', 'desc'), limit(5)), 
    [firestore]
  );
  const { data: transactions, isLoading } = useCollection<ZakatTransaction>(transactionsRef);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };
  
  const getTypeLabel = (type: 'revenue' | 'distribution') => {
    return type === 'revenue' ? 'Penerimaan' : 'Penyaluran';
  };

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
             {isLoading && (
              <TableRow>
                <TableCell colSpan={3} className="text-center">Memuat data...</TableCell>
              </TableRow>
            )}
            {!isLoading && transactions?.slice(0, 5).map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell>
                  <div className="font-medium">{transaction.description || 'Tanpa Keterangan'}</div>
                  <div className="text-sm text-muted-foreground md:hidden">{getTypeLabel(transaction.type)}</div>
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  <Badge
                    variant={transaction.type === 'revenue' ? 'secondary' : 'destructive'}
                    className="capitalize"
                  >
                    {getTypeLabel(transaction.type)}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">{formatCurrency(transaction.amount)}</TableCell>
              </TableRow>
            ))}
             {!isLoading && (!transactions || transactions.length === 0) && (
              <TableRow>
                <TableCell colSpan={3} className="text-center">Belum ada transaksi.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
