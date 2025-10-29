'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, HeartHandshake, ArrowDown, ArrowUp } from 'lucide-react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

export function StatsCards() {
  const firestore = useFirestore();

  const transactionsQuery = useMemoFirebase(
    () => firestore && query(collection(firestore, 'zakat_transactions')),
    [firestore]
  );
  const muzakkiQuery = useMemoFirebase(
    () => firestore && query(collection(firestore, 'muzakkis')),
    [firestore]
  );
  const mustahikQuery = useMemoFirebase(
    () => firestore && query(collection(firestore, 'mustahiks')),
    [firestore]
  );

  const { data: transactions, isLoading: isLoadingTransactions } = useCollection(transactionsQuery);
  const { data: muzakki, isLoading: isLoadingMuzakki } = useCollection(muzakkiQuery);
  const { data: mustahik, isLoading: isLoadingMustahik } = useCollection(mustahikQuery);

  const totalPenerimaan = transactions
    ?.filter((t) => t.type === 'Penerimaan')
    .reduce((sum, t) => sum + t.amount, 0) || 0;

  const totalPenyaluran = transactions
    ?.filter((t) => t.type === 'Penyaluran')
    .reduce((sum, t) => sum + t.amount, 0) || 0;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const isLoading = isLoadingTransactions || isLoadingMuzakki || isLoadingMustahik;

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
          {isLoading ? <Skeleton className="h-8 w-1/4" /> : <div className="text-2xl font-bold">{muzakki?.length || 0}</div>}
          <p className="text-xs text-muted-foreground">Total pembayar zakat</p>
        </CardContent>
      </Card>
      <Card className="hover:border-primary/50 transition-colors">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Jumlah Mustahik</CardTitle>
          <HeartHandshake className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          {isLoading ? <Skeleton className="h-8 w-1/4" /> : <div className="text-2xl font-bold">{mustahik?.length || 0}</div>}
          <p className="text-xs text-muted-foreground">Total penerima zakat</p>
        </CardContent>
      </Card>
    </div>
  );
}
