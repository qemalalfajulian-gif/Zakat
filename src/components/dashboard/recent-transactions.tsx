'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, MoreHorizontal, Trash2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit, Timestamp, where, doc } from 'firebase/firestore';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';

export type Transaction = {
  id: string;
  name: string;
  type: 'Penerimaan' | 'Penyaluran';
  amount: number;
  transactionDate: Timestamp;
  source?: 'public' | 'internal';
};

export function RecentTransactions({ publicOnly = false, limit: queryLimit = 0 }) {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  const recentTransactionsQuery = useMemoFirebase(
    () => {
      if (!firestore) return null;
      const baseQuery = collection(firestore, 'zakat_transactions');
      let finalQuery = query(baseQuery, orderBy('transactionDate', 'desc'));
      
      if (publicOnly) {
        finalQuery = query(finalQuery, where('source', '==', 'public'));
      }
      if (queryLimit > 0) {
        finalQuery = query(finalQuery, limit(queryLimit));
      }
      return finalQuery;
    },
    [firestore, publicOnly, queryLimit]
  );
  
  const { data: transactions, isLoading } = useCollection<Transaction>(recentTransactionsQuery);

  const handleDelete = (id: string) => {
    if (!firestore) return;
    setIsDeleting(id);
    const docRef = doc(firestore, 'zakat_transactions', id);
    deleteDocumentNonBlocking(docRef);
    toast({ title: 'Berhasil', description: 'Transaksi telah dihapus.' });
    setIsDeleting(null);
  };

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
        <TableCell className="text-right"><Skeleton className="h-8 w-8 ml-auto" /></TableCell>
      </TableRow>
    ))
  );

  const cardTitle = publicOnly ? 'Donasi Publik Terkini' : 'Transaksi Terkini';
  const cardDescription = publicOnly ? 'Daftar donasi yang diterima dari halaman publik.' : 'Daftar 5 transaksi zakat terakhir.';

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
              <TableHead className="text-right">Aksi</TableHead>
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
                <TableCell className="text-right">
                    <AlertDialog>
                       <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-40">
                             <AlertDialogTrigger asChild>
                                <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive">
                                    <Trash2 className="mr-2 h-4 w-4" /> Hapus
                                </Button>
                             </AlertDialogTrigger>
                          </PopoverContent>
                       </Popover>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>Anda yakin?</AlertDialogTitle>
                            <AlertDialogDescription>
                                Tindakan ini tidak dapat dibatalkan. Ini akan menghapus transaksi secara permanen.
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                            <AlertDialogCancel>Batal</AlertDialogCancel>
                            <AlertDialogAction
                                onClick={() => handleDelete(transaction.id)}
                                disabled={isDeleting === transaction.id}
                            >
                                {isDeleting === transaction.id ? 'Menghapus...' : 'Ya, Hapus'}
                            </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </TableCell>
              </TableRow>
            ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="text-center h-24">Belum ada data.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
