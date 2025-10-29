'use client';

import { useMemo } from 'react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where, Timestamp } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { subMonths, format, startOfMonth, endOfMonth } from 'date-fns';
import { id } from 'date-fns/locale';

const chartConfig = {
  'Zakat Maal': {
    label: 'Zakat Maal',
    color: 'hsl(var(--chart-1))',
  },
  'Zakat Fitrah': {
    label: 'Zakat Fitrah',
    color: 'hsl(var(--chart-2))',
  },
} satisfies ChartConfig;

export function ZakatChart() {
  const firestore = useFirestore();

  const sixMonthsAgo = useMemo(() => subMonths(new Date(), 6), []);

  const transactionsQuery = useMemoFirebase(
    () => {
      if (!firestore) return null;
      return query(
        collection(firestore, 'zakat_transactions'),
        where('type', '==', 'Penerimaan'),
        where('transactionDate', '>=', sixMonthsAgo)
      );
    },
    [firestore, sixMonthsAgo]
  );
  
  const { data: transactions, isLoading } = useCollection<{
    amount: number;
    category: 'Zakat Fitrah' | 'Zakat Maal';
    transactionDate: Timestamp;
  }>(transactionsQuery);

  const chartData = useMemo(() => {
    if (!transactions) {
      return Array(6).fill({}).map((_, index) => {
        const d = subMonths(new Date(), 5 - index);
        return {
          date: format(d, 'LLLL yyyy', { locale: id }),
          'Zakat Maal': 0,
          'Zakat Fitrah': 0,
        };
      });
    }

    const monthlyTotals = new Map<string, { 'Zakat Maal': number; 'Zakat Fitrah': number }>();

    // Initialize last 6 months
    for (let i = 5; i >= 0; i--) {
      const date = subMonths(new Date(), i);
      const monthKey = format(date, 'yyyy-MM');
      monthlyTotals.set(monthKey, { 'Zakat Maal': 0, 'Zakat Fitrah': 0 });
    }

    transactions.forEach(t => {
      if (t.transactionDate && (t.category === 'Zakat Maal' || t.category === 'Zakat Fitrah')) {
        const monthKey = format(t.transactionDate.toDate(), 'yyyy-MM');
        if (monthlyTotals.has(monthKey)) {
          const current = monthlyTotals.get(monthKey)!;
          current[t.category] += t.amount;
        }
      }
    });

    return Array.from(monthlyTotals.entries()).map(([monthKey, totals]) => {
      const [year, month] = monthKey.split('-');
      const date = new Date(Number(year), Number(month) - 1);
       return {
         date: format(date, 'LLLL yyyy', { locale: id }),
         ...totals
       }
    });
  }, [transactions]);


  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      notation: 'compact',
      compactDisplay: 'short',
    }).format(value);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Grafik Penerimaan Zakat</CardTitle>
        <CardDescription>Penerimaan Zakat 6 Bulan Terakhir</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex h-[300px] w-full items-center justify-center">
            <Skeleton className="h-full w-full" />
          </div>
        ) : (
          <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
            <BarChart data={chartData} accessibilityLayer>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <YAxis tickFormatter={(value) => formatCurrency(Number(value))} />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" formatter={(value, name) => formatCurrency(Number(value))} />}
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="Zakat Maal" fill="var(--color-Zakat Maal)" radius={4} />
              <Bar dataKey="Zakat Fitrah" fill="var(--color-Zakat Fitrah)" radius={4} />
            </BarChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
}
