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
import { Skeleton } from '@/components/ui/skeleton';
import { subMonths, format } from 'date-fns';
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
  const isLoading = false; // Data is now static

  const chartData = useMemo(() => {
    // Return empty data structure for the last 6 months
    return Array(6).fill({}).map((_, index) => {
        const d = subMonths(new Date(), 5 - index);
        return {
          date: format(d, 'LLLL yyyy', { locale: id }),
          'Zakat Maal': 0,
          'Zakat Fitrah': 0,
        };
      });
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
