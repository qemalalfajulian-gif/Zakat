'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, HeartHandshake, ArrowDown, ArrowUp } from 'lucide-react';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';

export function StatsCards() {
  const firestore = useFirestore();
  const transactionsRef = useMemoFirebase(() => collection(firestore, 'zakat_transactions'), [firestore]);
  const muzakkisRef = useMemoFirebase(() => collection(firestore, 'muzakkis'), [firestore]);
  const mustahiksRef = useMemoFirebase(() => collection(firestore, 'mustahiks'), [firestore]);

  const { data: transactions } = useCollection(transactionsRef);
  const { data: muzakkis } = useCollection(muzakkisRef);
  const { data: mustahiks } = useCollection(mustahiksRef);

  const totalPenerimaan = transactions
    ?.filter((t: any) => t.type === 'revenue')
    .reduce((sum, t) => sum + t.amount, 0) || 0;

  const totalPenyaluran = transactions
    ?.filter((t: any) => t.type === 'distribution')
    .reduce((sum, t) => sum + t.amount, 0) || 0;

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
          <div className="text-2xl font-bold">{formatCurrency(totalPenerimaan)}</div>
          <p className="text-xs text-muted-foreground">Total dana zakat terkumpul</p>
        </CardContent>
      </Card>
      <Card className="hover:border-primary/50 transition-colors">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Penyaluran</CardTitle>
          <ArrowUp className="h-4 w-4 text-destructive" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(totalPenyaluran)}</div>
          <p className="text-xs text-muted-foreground">Total dana zakat disalurkan</p>
        </CardContent>
      </Card>
      <Card className="hover:border-primary/50 transition-colors">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Jumlah Muzakki</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{muzakkis?.length || 0}</div>
          <p className="text-xs text-muted-foreground">Total pembayar zakat</p>
        </CardContent>
      </Card>
      <Card className="hover:border-primary/50 transition-colors">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Jumlah Mustahik</CardTitle>
          <HeartHandshake className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{mustahiks?.length || 0}</div>
          <p className="text-xs text-muted-foreground">Total penerima zakat</p>
        </CardContent>
      </Card>
    </div>
  );
}
