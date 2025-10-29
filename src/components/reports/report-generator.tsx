'use client';

import { useMemo, useState, useEffect } from 'react';
import { collection, query, getDocs } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Loader2 } from 'lucide-react';

export function ReportGenerator() {
  const firestore = useFirestore();
  const [report, setReport] = useState({ totalPenerimaan: 0, totalPenyaluran: 0, transactionCount: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [dataSource, setDataSource] = useState('Menginisialisasi...');

  useEffect(() => {
    const fetchReportData = async () => {
      if (!firestore) return;
      
      setIsLoading(true);
      setDataSource('Firestore');
      
      try {
        const transactionsCollection = collection(firestore, 'zakat_transactions');
        const snapshot = await getDocs(query(transactionsCollection));
        
        const calculatedReport = snapshot.docs.reduce(
          (acc: any, doc: any) => {
            const t = doc.data();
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
        setReport(calculatedReport);
      } catch (error) {
        console.error("Failed to generate report from Firestore:", error);
        setDataSource('Error');
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchReportData();

  }, [firestore]);


  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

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
        {isLoading ? (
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
