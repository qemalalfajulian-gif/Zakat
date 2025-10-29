'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, HeartHandshake, ArrowDown, ArrowUp } from 'lucide-react';
import { sampleMuzakkis, sampleMustahiks, sampleTransactions } from '@/lib/seed-data';

export function StatsCards() {
  const { totalPenerimaan, totalPenyaluran } = useMemo(() => {
    return sampleTransactions.reduce((acc, curr) => {
      if (curr.type === 'Penerimaan') {
        acc.totalPenerimaan += curr.amount;
      } else if (curr.type === 'Penyaluran') {
        acc.totalPenyaluran += curr.amount;
      }
      return acc;
    }, { totalPenerimaan: 0, totalPenyaluran: 0 });
  }, []);

  const muzakkiCount = sampleMuzakkis.length;
  const mustahikCount = sampleMustahiks.length;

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
          <p className="text-xs text-muted-foreground">Total dana zakat terkumpul (data internal)</p>
        </CardContent>
      </Card>
      <Card className="hover:border-primary/50 transition-colors">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Penyaluran</CardTitle>
          <ArrowUp className="h-4 w-4 text-destructive" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(totalPenyaluran)}</div>
          <p className="text-xs text-muted-foreground">Total dana zakat disalurkan (data internal)</p>
        </CardContent>
      </Card>
      <Card className="hover:border-primary/50 transition-colors">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Jumlah Muzakki</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{muzakkiCount}</div>
          <p className="text-xs text-muted-foreground">Total pembayar zakat (data internal)</p>
        </CardContent>
      </Card>
      <Card className="hover:border-primary/50 transition-colors">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Jumlah Mustahik</CardTitle>
          <HeartHandshake className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{mustahikCount}</div>
          <p className="text-xs text-muted-foreground">Total penerima zakat (data internal)</p>
        </CardContent>
      </Card>
    </div>
  );
}
