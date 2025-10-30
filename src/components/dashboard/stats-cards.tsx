'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, HeartHandshake, ArrowDown, ArrowUp, Loader2 } from 'lucide-react';
import { useFirestore } from '@/firebase';
import { collection, getDocs, query, where,getCountFromServer } from 'firebase/firestore';
import { getCachedData } from '@/lib/client-db';
import { LoadingScreen } from '../ui/loading-screen';

export function StatsCards() {
  const firestore = useFirestore();
  const [stats, setStats] = useState({
    totalPenerimaan: 0,
    totalPenyaluran: 0,
    muzakkiCount: 0,
    mustahikCount: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!firestore) return;
      setIsLoading(true);

      try {
        const transactions = await getCachedData(firestore, 'zakat_transactions');
        const muzakkiCount = (await getCachedData(firestore, 'muzakkis')).length;
        const mustahikCount = (await getCachedData(firestore, 'mustahiks')).length;

        const { totalPenerimaan, totalPenyaluran } = transactions.reduce((acc, data) => {
          if (data.type === 'Penerimaan') {
            acc.totalPenerimaan += data.amount;
          } else if (data.type === 'Penyaluran') {
            acc.totalPenyaluran += data.amount;
          }
          return acc;
        }, { totalPenerimaan: 0, totalPenyaluran: 0 });

        setStats({
          totalPenerimaan,
          totalPenyaluran,
          muzakkiCount,
          mustahikCount,
        });

      } catch (error) {
        console.error("Failed to fetch stats:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, [firestore]);


  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };
  
  const StatCard = ({ title, value, icon: Icon, description, isCurrency = false }) => (
    <Card className="hover:border-primary/50 transition-colors">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {isLoading ? (
             <div className="h-10 flex items-center">
                <div className="relative flex h-10 w-10 items-center justify-center">
                  <div
                    className="absolute h-full w-full rounded-full bg-primary/20"
                    style={{ animation: 'pulse-fade 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}
                  />
                  <div
                    className="absolute h-full w-full rounded-full bg-primary/20"
                    style={{ animation: 'pulse-fade 2s cubic-bezier(0.4, 0, 0.6, 1) infinite', animationDelay: '1s' }}
                  />
                </div>
             </div>
        ) : (
            <>
                <div className="text-2xl font-bold">{isCurrency ? formatCurrency(value) : value}</div>
                <p className="text-xs text-muted-foreground">{description}</p>
            </>
        )}
      </CardContent>
    </Card>
  )

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard title="Total Penerimaan" value={stats.totalPenerimaan} icon={ArrowDown} description="Total dana zakat terkumpul" isCurrency />
      <StatCard title="Total Penyaluran" value={stats.totalPenyaluran} icon={ArrowUp} description="Total dana zakat disalurkan" isCurrency />
      <StatCard title="Jumlah Muzakki" value={stats.muzakkiCount} icon={Users} description="Total pembayar zakat terdaftar" />
      <StatCard title="Jumlah Mustahik" value={stats.mustahikCount} icon={HeartHandshake} description="Total penerima zakat terdaftar" />
    </div>
  );
}
