'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, MoreHorizontal, Pencil, Trash2, Loader2, CheckCircle, RefreshCw, AlertTriangle } from 'lucide-react';
import { useFirestore, setDocumentNonBlocking } from '@/firebase';
import { collection, getDocs, Timestamp, query, where, orderBy, limit as firestoreLimit, doc, Query } from 'firebase/firestore';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { getCachedData, clearCache } from '@/lib/client-db';
import { deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useRouter } from 'next/navigation';

export type Transaction = {
  id?: string;
  name: string;
  type: 'Penerimaan' | 'Penyaluran';
  category: string;
  amount: number;
  transactionDate: Timestamp;
  source?: 'public' | 'internal';
  muzakkiId?: string;
  mustahikId?: string;
  email?: string;
  status?: 'pending' | 'success' | 'memproses';
  zakatType: 'maal' | 'fitrah';
};

export function RecentTransactions({ publicOnly = false, limit: queryLimit = 5, showAllLink = true, onDelete }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const firestore = useFirestore();
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    const fetchTransactions = async () => {
      if (!firestore) return;

      try {
        setIsLoading(true);
        let fetchedTransactions = await getCachedData(firestore, 'zakat_transactions');

        if (publicOnly) {
          fetchedTransactions = fetchedTransactions.filter(t => t.source === 'public');
        }

        fetchedTransactions.sort((a, b) => {
            const dateA = a.transactionDate.toDate ? a.transactionDate.toDate() : new Date(a.transactionDate.seconds * 1000);
            const dateB = b.transactionDate.toDate ? b.transactionDate.toDate() : new Date(b.transactionDate.seconds * 1000);
            return dateB.getTime() - dateA.getTime();
        });
        
        setTransactions(fetchedTransactions.slice(0, queryLimit));
      } catch (err: any) {
        let errorMessage = 'Gagal memuat transaksi. ' + err.message;
        setError(errorMessage);
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTransactions();
  }, [firestore, publicOnly, queryLimit]);

  const handleDelete = (id: string) => {
    if (!firestore) return;
    const docRef = doc(firestore, 'zakat_transactions', id);
    deleteDocumentNonBlocking(docRef);
    clearCache('zakat_transactions');
    setTransactions(prev => prev.filter(t => t.id !== id));
    toast({
      title: 'Berhasil',
      description: 'Transaksi telah dihapus.',
    });
    if (onDelete) {
      onDelete(id);
    }
  };

  const handleStatusChange = (id: string, status: 'pending' | 'success' | 'memproses') => {
     if (!firestore) return;
     const docRef = doc(firestore, 'zakat_transactions', id);
     setDocumentNonBlocking(docRef, { status: status }, { merge: true });
     clearCache('zakat_transactions');
     setTransactions(prev => prev.map(t => t.id === id ? { ...t, status } : t));
     
     toast({
      title: 'Status Diperbarui',
      description: `Status transaksi telah diubah menjadi ${status}.`,
    });
  }
  
  const handleEdit = (id: string) => {
    router.push(`/transactions/edit/${id}`);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };
  
  const formatDate = (timestamp: Timestamp) => {
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp.seconds * 1000);
    if (isNaN(date.getTime())) return 'Tanggal tidak valid';
    return date.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });
  }

  const getStatusBadge = (status?: 'pending' | 'success' | 'memproses') => {
    switch (status) {
      case 'success':
        return <Badge className="bg-green-100 text-green-800 border-green-200 hover:bg-green-100">Berhasil</Badge>;
      case 'memproses':
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-100">Memproses</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100">Tertunda</Badge>;
      default:
        return <Badge variant="secondary">Tidak Diketahui</Badge>;
    }
  };
  
  const cardTitle = publicOnly ? 'Donasi Publik' : 'Transaksi Terkini';
  const cardDescription = publicOnly ? 'Daftar donasi yang diterima dari halaman publik.' : `Menampilkan ${transactions.length} transaksi zakat terakhir.`;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline">{cardTitle}</CardTitle>
          <CardDescription>{cardDescription}</CardDescription>
        </div>
        {showAllLink && !publicOnly && (
            <Button asChild variant="outline" size="sm">
              <Link href="/transactions">
                Lihat Semua <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
        )}
      </CardHeader>
      <CardContent>
        {isLoading ? (
             <div className="flex items-center justify-center h-24">
                <Loader2 className="mr-2 h-6 w-6 animate-spin text-primary" />
                <span>Memuat data transaksi...</span>
            </div>
        ) : error ? (
            <div className="text-destructive-foreground bg-destructive p-4 rounded-md text-sm">{error}</div>
        ) : (
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Nama & Tanggal</TableHead>
                <TableHead className="hidden md:table-cell">Status</TableHead>
                <TableHead className="hidden sm:table-cell">Tipe</TableHead>
                <TableHead className="hidden lg:table-cell">Kategori</TableHead>
                <TableHead className="text-right">Jumlah</TableHead>
                {!publicOnly && <TableHead className="text-right">Aksi</TableHead>}
                </TableRow>
            </TableHeader>
            <TableBody>
                {transactions.length > 0 ? (
                transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                    <TableCell>
                    <div className="font-medium">{transaction.name || 'Hamba Allah'}</div>
                    <div className="text-sm text-muted-foreground">
                        {transaction.transactionDate ? formatDate(transaction.transactionDate) : 'Tanggal tidak tersedia'}
                    </div>
                    </TableCell>
                     <TableCell className="hidden md:table-cell">
                        {getStatusBadge(transaction.status)}
                     </TableCell>
                    <TableCell className="hidden sm:table-cell">
                    <Badge
                        variant={transaction.type === 'Penerimaan' ? 'secondary' : 'destructive'}
                        className="capitalize"
                    >
                        {transaction.type}
                    </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">{transaction.category}</TableCell>
                    <TableCell className="text-right">{formatCurrency(transaction.amount)}</TableCell>
                    {!publicOnly && (
                      <TableCell className="text-right">
                          <Popover>
                              <PopoverTrigger asChild>
                                  <Button variant="ghost" size="icon">
                                      <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                              </PopoverTrigger>
                              <PopoverContent className="w-48 p-2">
                                  <AlertDialog>
                                      <AlertDialogTrigger asChild>
                                        <Button variant="ghost" className="w-full justify-start text-sm p-2">
                                            <CheckCircle className="mr-2 h-4 w-4" /> Ubah Status
                                        </Button>
                                      </AlertDialogTrigger>
                                      <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>Ubah Status Transaksi</AlertDialogTitle>
                                            <AlertDialogDescription>
                                                Verifikasi pembayaran dan ubah status transaksi untuk <span className="font-bold">{transaction.name}</span>.
                                            </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <div className="py-4 space-y-2">
                                            <p className="text-sm text-muted-foreground">Pilih status baru:</p>
                                            <Button 
                                                variant="outline"
                                                className="w-full justify-start"
                                                onClick={() => handleStatusChange(transaction.id!, 'success')}
                                            >
                                                <CheckCircle className="mr-2 h-4 w-4 text-green-500"/>
                                                Tandai sebagai Berhasil
                                            </Button>
                                            <Button 
                                                variant="outline"
                                                className="w-full justify-start"
                                                onClick={() => handleStatusChange(transaction.id!, 'memproses')}
                                            >
                                                <RefreshCw className="mr-2 h-4 w-4 text-blue-500"/>
                                                Tandai sebagai Memproses
                                            </Button>
                                            <Button 
                                                variant="outline"
                                                className="w-full justify-start"
                                                onClick={() => handleStatusChange(transaction.id!, 'pending')}
                                            >
                                                <AlertTriangle className="mr-2 h-4 w-4 text-yellow-500"/>
                                                Tandai sebagai Tertunda
                                            </Button>
                                        </div>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel>Tutup</AlertDialogCancel>
                                        </AlertDialogFooter>
                                      </AlertDialogContent>
                                  </AlertDialog>
                                  <Button variant="ghost" className="w-full justify-start text-sm p-2" onClick={() => handleEdit(transaction.id!)}>
                                      <Pencil className="mr-2 h-4 w-4" /> Edit
                                  </Button>
                                  <AlertDialog>
                                      <AlertDialogTrigger asChild>
                                          <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive text-sm p-2">
                                              <Trash2 className="mr-2 h-4 w-4" /> Hapus
                                          </Button>
                                      </AlertDialogTrigger>
                                      <AlertDialogContent>
                                          <AlertDialogHeader>
                                              <AlertDialogTitle>Anda yakin?</AlertDialogTitle>
                                              <AlertDialogDescription>
                                                  Tindakan ini akan menghapus data transaksi secara permanen.
                                              </AlertDialogDescription>
                                          </AlertDialogHeader>
                                          <AlertDialogFooter>
                                              <AlertDialogCancel>Batal</AlertDialogCancel>
                                              <AlertDialogAction onClick={() => handleDelete(transaction.id!)}>Ya, Hapus</AlertDialogAction>
                                          </AlertDialogFooter>
                                      </AlertDialogContent>
                                  </AlertDialog>
                              </PopoverContent>
                          </Popover>
                      </TableCell>
                    )}
                </TableRow>
                ))
                ) : (
                <TableRow>
                    <TableCell colSpan={publicOnly ? 4 : 6} className="text-center h-24">Belum ada data transaksi.</TableCell>
                </TableRow>
                )}
            </TableBody>
            </Table>
        )}
      </CardContent>
    </Card>
  );
}
