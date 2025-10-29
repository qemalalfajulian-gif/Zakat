'use client';

import { useState, useEffect } from 'react';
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
import { subMonths, format, startOfMonth, isWithinInterval } from 'date-fns';
import { id } from 'date-fns/locale';
import { useFirestore } from '@/firebase';
import { collection, getDocs, Timestamp, query } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
import { getCachedData } from '@/lib/client-db';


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
  id: string;
  amount: number;
  zakatType: 'maal' | 'fitrah';
  transactionDate: Timestamp;
  type: 'Penerimaan' | 'Penyaluran';
};

export function ZakatChart() {
    const firestore = useFirestore();
    const [chartData, setChartData] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchChartData = async () => {
            if (!firestore) return;
            setIsLoading(true);

            // 1. Prepare the date structure for the last 6 months
            const now = new Date();
            const monthlyTotals = Array.from({ length: 6 }).map((_, index) => {
                const monthDate = subMonths(now, 5 - index);
                return {
                    date: format(monthDate, 'LLLL yyyy', { locale: id }),
                    dateObj: startOfMonth(monthDate),
                    'Zakat Maal': 0,
                    'Zakat Fitrah': 0,
                };
            });
            
            const sixMonthsAgo = startOfMonth(subMonths(now, 5));

            try {
                // 2. Fetch transactions from cache/Firestore
                const transactions = await getCachedData(firestore, 'zakat_transactions');

                // 3. Process data on the client-side
                transactions.forEach(t => {
                    if (t.transactionDate && t.type === 'Penerimaan') {
                        // The data from cache might have Timestamps or be plain objects
                        const transactionDate = t.transactionDate.toDate ? t.transactionDate.toDate() : new Date(t.transactionDate.seconds * 1000);
                        
                        // Client-side date filtering
                        if (transactionDate >= sixMonthsAgo) {
                           // Find which month this transaction belongs to
                            const monthIndex = monthlyTotals.findIndex(month => 
                                isWithinInterval(transactionDate, {
                                    start: month.dateObj,
                                    end: new Date(month.dateObj.getFullYear(), month.dateObj.getMonth() + 1, 0)
                                })
                            );

                            if (monthIndex !== -1) {
                                if (t.zakatType === 'maal') {
                                    monthlyTotals[monthIndex]['Zakat Maal'] += t.amount;
                                } else if (t.zakatType === 'fitrah') {
                                    monthlyTotals[monthIndex]['Zakat Fitrah'] += t.amount;
                                }
                            }
                        }
                    }
                });
                
                setChartData(monthlyTotals.map(({date, "Zakat Maal": zm, "Zakat Fitrah": zf}) => ({date, "Zakat Maal": zm, "Zakat Fitrah": zf})));
            } catch (error) {
                console.error("Failed to fetch chart data:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchChartData();
    }, [firestore]);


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
        <CardDescription>Penerimaan Zakat 6 Bulan Terakhir dari Firestore</CardDescription>
      </CardHeader>
      <CardContent>
          {isLoading ? (
             <div className="flex items-center justify-center min-h-[300px] w-full">
                <Loader2 className="mr-2 h-6 w-6 animate-spin text-primary" />
                <span>Memuat data grafik...</span>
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
                    content={<ChartTooltipContent indicator="dot" formatter={(value) => formatCurrency(Number(value))} />}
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
