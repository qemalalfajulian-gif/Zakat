'use client';

import { useMemo } from 'react';
import { collection, query, where } from 'firebase/firestore';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Loader2 } from 'lucide-react';
import { sampleTransactions } from '@/lib/seed-data';

export function ReportGenerator() {
  const firestore = useFirestore();
  const transactionsCollection = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'zakat_transactions');
  }, [firestore]);
  
  // Baca dari data internal jika firestore belum siap atau sebagai fallback
  const { data: transactions, isLoading } = useCollection(transactionsCollection);

  const report = useMemo(() => {
    const dataToProcess = transactions || sampleTransactions;
    if (!dataToProcess) return { totalPenerimaan: 0, totalPenyaluran: 0, transactionCount: 0 };

    return dataToProcess.reduce(
      (acc: any, t: any) => {
        if (t.type === 'Penerimaan') {
          acc.totalPenerimaan += t.amount;
        } else if (t.type === 'Penyaluran') {
          acc.totalPenyaluran += t.amount;
        }
        acc.transactionCount += 1;
        return acc;
      },
      { totalPenerimaan: 0, totalPenyaluran: 0, transactionCount: 0 }
    );
  }, [transactions]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };
  
  const dataSource = transactions ? 'Firestore' : 'Data Internal';

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
            <FileText />
            Laporan Ringkas
        </CardTitle>
        <CardDescription>
            Ringkasan total penerimaan dan penyaluran dana zakat.
            Sumber data saat ini: <span className="font-bold text-primary">{dataSource}</span>.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading && !transactions ? (
          <div className="flex items-center justify-center gap-2 h-24">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
            <span className="text-muted-foreground">Memuat laporan...</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20">
                <p className="text-sm font-medium text-green-700 dark:text-green-400">Total Penerimaan</p>
                <p className="text-2xl font-bold text-green-800 dark:text-green-300">{formatCurrency(report.totalPenerimaan)}</p>
            </div>
             <div className="p-4 rounded-lg bg-red-50 dark:bg-red-900/20">
                <p className="text-sm font-medium text-red-700 dark:text-red-400">Total Penyaluran</p>
                <p className="text-2xl font-bold text-red-800 dark:text-red-300">{formatCurrency(report.totalPenyaluran)}</p>
            </div>
             <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                <p className="text-sm font-medium text-blue-700 dark:text-blue-400">Jumlah Transaksi</p>
                <p className="text-2xl font-bold text-blue-800 dark:text-blue-300">{report.transactionCount}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
