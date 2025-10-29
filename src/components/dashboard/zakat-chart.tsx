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
import { subMonths, startOfMonth, format, isSameMonth } from 'date-fns';
import { id } from 'date-fns/locale';
import { sampleTransactions } from '@/lib/seed-data';
import { Timestamp } from 'firebase/firestore';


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

type Transaction = {
  amount: number;
  zakatType: 'maal' | 'fitrah';
  transactionDate: Timestamp;
  type: 'Penerimaan' | 'Penyaluran';
};

export function ZakatChart() {
  const chartData = useMemo(() => {
    const monthlyTotals = Array(6).fill(0).map((_, index) => {
        const monthDate = subMonths(new Date(), 5 - index);
        return {
          date: format(monthDate, 'LLLL yyyy', { locale: id }),
          'Zakat Maal': 0,
          'Zakat Fitrah': 0,
        };
      });

    sampleTransactions.forEach(t => {
      if (t.transactionDate && t.type === 'Penerimaan') {
        const transactionDate = t.transactionDate.toDate();
        const monthIndex = monthlyTotals.findIndex(month => isSameMonth(new Date(month.date), transactionDate));
        if (monthIndex !== -1) {
           if (t.zakatType === 'maal') {
              monthlyTotals[monthIndex]['Zakat Maal'] += t.amount;
           } else if (t.zakatType === 'fitrah') {
              monthlyTotals[monthIndex]['Zakat Fitrah'] += t.amount;
           }
        }
      }
    });

    return monthlyTotals;
  }, []);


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
        <CardTitle className="font-headline">Grafik Penerimaan Zakat (Data Internal)</CardTitle>
        <CardDescription>Penerimaan Zakat 6 Bulan Terakhir (data internal)</CardDescription>
      </CardHeader>
      <CardContent>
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
                content={<ChartTooltipContent indicator="dot" formatter={(value) => formatCurrency(Number(value))} />}
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="Zakat Maal" fill="var(--color-Zakat Maal)" radius={4} />
              <Bar dataKey="Zakat Fitrah" fill="var(--color-Zakat Fitrah)" radius={4} />
            </BarChart>
          </ChartContainer>
      </CardContent>
    </Card>
  );
}
