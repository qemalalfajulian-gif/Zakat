'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, HeartHandshake, ArrowDown, ArrowUp } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';

type Transaction = {
  type: 'Penerimaan' | 'Penyaluran';
  amount: number;
};

export function StatsCards() {
  const firestore = useFirestore();

  const transactionsQuery = useMemoFirebase(
    () => firestore ? collection(firestore, 'zakat_transactions') : null,
    [firestore]
  );
  const { data: transactionsData, isLoading: transactionsLoading } = useCollection<Transaction>(transactionsQuery);

  const muzakkiQuery = useMemoFirebase(
    () => firestore ? collection(firestore, 'muzakkis') : null,
    [firestore]
  );
  const { data: muzakkiData, isLoading: muzakkiLoading } = useCollection(muzakkiQuery);

  const mustahikQuery = useMemoFirebase(
    () => firestore ? collection(firestore, 'mustahiks') : null,
    [firestore]
  );
  const { data: mustahikData, isLoading: mustahikLoading } = useCollection(mustahikQuery);
  
  const isLoading = transactionsLoading || muzakkiLoading || mustahikLoading;

  const { totalPenerimaan, totalPenyaluran } = useMemo(() => {
    if (!transactionsData) return { totalPenerimaan: 0, totalPenyaluran: 0 };
    return transactionsData.reduce((acc, curr) => {
      if (curr.type === 'Penerimaan') {
        acc.totalPenerimaan += curr.amount;
      } else if (curr.type === 'Penyaluran') {
        acc.totalPenyaluran += curr.amount;
      }
      return acc;
    }, { totalPenerimaan: 0, totalPenyaluran: 0 });
  }, [transactionsData]);

  const muzakkiCount = useMemo(() => muzakkiData?.length ?? 0, [muzakkiData]);
  const mustahikCount = useMemo(() => mustahikData?.length ?? 0, [mustahikData]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card className="hover:border-primary/50 transition-colors">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Penerimaan</CardTitle>
          <ArrowDown className="h-4 w-4 text-accent" />
        </CardHeader>
        <CardContent>
          {isLoading ? <Skeleton className="h-8 w-3/4" /> : <div className="text-2xl font-bold">{formatCurrency(totalPenerimaan)}</div>}
          <p className="text-xs text-muted-foreground">Total dana zakat terkumpul</p>
        </CardContent>
      </Card>
      <Card className="hover:border-primary/50 transition-colors">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Penyaluran</CardTitle>
          <ArrowUp className="h-4 w-4 text-destructive" />
        </CardHeader>
        <CardContent>
          {isLoading ? <Skeleton className="h-8 w-3/4" /> : <div className="text-2xl font-bold">{formatCurrency(totalPenyaluran)}</div>}
          <p className="text-xs text-muted-foreground">Total dana zakat disalurkan</p>
        </CardContent>
      </Card>
      <Card className="hover:border-primary/50 transition-colors">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Jumlah Muzakki</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          {isLoading ? <Skeleton className="h-8 w-1/4" /> : <div className="text-2xl font-bold">{muzakkiCount}</div>}
          <p className="text-xs text-muted-foreground">Total pembayar zakat</p>
        </CardContent>
      </Card>
      <Card className="hover:border-primary/50 transition-colors">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Jumlah Mustahik</CardTitle>
          <HeartHandshake className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          {isLoading ? <Skeleton className="h-8 w-1/4" /> : <div className="text-2xl font-bold">{mustahikCount}</div>}
          <p className="text-xs text-muted-foreground">Total penerima zakat</p>
        </CardContent>
      </Card>
    </div>
  );
}
