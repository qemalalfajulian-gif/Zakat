'use client';

import { useState, useEffect } from 'react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Line, LineChart, Area, AreaChart, Pie, PieChart, Cell } from 'recharts';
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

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

type ChartType = 'bar' | 'line' | 'area' | 'pie';

type Transaction = {
  id: string;
  amount: number;
  zakatType: 'maal' | 'fitrah';
  transactionDate: Timestamp;
  type: 'Penerimaan' | 'Penyaluran';
};

export function ZakatChart() {
    const firestore = useFirestore();
    const [monthlyData, setMonthlyData] = useState<any[]>([]);
    const [pieData, setPieData] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [chartType, setChartType] = useState<ChartType>('bar');

    useEffect(() => {
        const fetchChartData = async () => {
            if (!firestore) return;
            setIsLoading(true);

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
            let totalMaal = 0;
            let totalFitrah = 0;

            try {
                const transactionsCollection = collection(firestore, 'zakat_transactions');
                const snapshot = await getDocs(query(transactionsCollection));
                const transactions = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Transaction[];

                transactions.forEach(t => {
                    if (t.transactionDate && t.type === 'Penerimaan') {
                        const transactionDate = t.transactionDate.toDate ? t.transactionDate.toDate() : new Date(t.transactionDate.seconds * 1000);
                        
                        if (transactionDate >= sixMonthsAgo) {
                            if (t.zakatType === 'maal') {
                                totalMaal += t.amount;
                            } else if (t.zakatType === 'fitrah') {
                                totalFitrah += t.amount;
                            }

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
                
                setMonthlyData(monthlyTotals.map(({date, "Zakat Maal": zm, "Zakat Fitrah": zf}) => ({date, "Zakat Maal": zm, "Zakat Fitrah": zf})));
                setPieData([
                    { name: 'Zakat Maal', value: totalMaal, fill: 'var(--color-Zakat Maal)' },
                    { name: 'Zakat Fitrah', value: totalFitrah, fill: 'var(--color-Zakat Fitrah)' }
                ]);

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

  const renderChart = () => {
    switch(chartType) {
        case 'line':
            return (
                <LineChart data={monthlyData} accessibilityLayer>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="date" tickLine={false} tickMargin={10} axisLine={false} tickFormatter={(value) => value.slice(0, 3)} />
                    <YAxis tickFormatter={(value) => formatCurrency(Number(value))} />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" formatter={(value) => formatCurrency(Number(value))} />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Line dataKey="Zakat Maal" type="monotone" stroke="var(--color-Zakat Maal)" strokeWidth={2} dot={false} />
                    <Line dataKey="Zakat Fitrah" type="monotone" stroke="var(--color-Zakat Fitrah)" strokeWidth={2} dot={false} />
                </LineChart>
            );
        case 'area':
             return (
                <AreaChart data={monthlyData} accessibilityLayer>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="date" tickLine={false} tickMargin={10} axisLine={false} tickFormatter={(value) => value.slice(0, 3)} />
                    <YAxis tickFormatter={(value) => formatCurrency(Number(value))} />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" formatter={(value) => formatCurrency(Number(value))} />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Area dataKey="Zakat Maal" type="natural" fill="var(--color-Zakat Maal)" fillOpacity={0.4} stroke="var(--color-Zakat Maal)" stackId="a" />
                    <Area dataKey="Zakat Fitrah" type="natural" fill="var(--color-Zakat Fitrah)" fillOpacity={0.4} stroke="var(--color-Zakat Fitrah)" stackId="a" />
                </AreaChart>
            );
        case 'pie':
             return (
                <PieChart>
                    <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel formatter={(value) => formatCurrency(Number(value))} />} />
                    <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={120} labelLine={false} label={({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
                        const RADIAN = Math.PI / 180;
                        const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
                        const x = cx + radius * Math.cos(-midAngle * RADIAN);
                        const y = cy + radius * Math.sin(-midAngle * RADIAN);
                        return (
                          <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
                            {`${(percent * 100).toFixed(0)}%`}
                          </text>
                        );
                      }}>
                        {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                    </Pie>
                    <ChartLegend content={<ChartLegendContent />} />
                </PieChart>
             );
        case 'bar':
        default:
            return (
                <BarChart data={monthlyData} accessibilityLayer>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="date" tickLine={false} tickMargin={10} axisLine={false} tickFormatter={(value) => value.slice(0, 3)} />
                    <YAxis tickFormatter={(value) => formatCurrency(Number(value))} />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" formatter={(value) => formatCurrency(Number(value))} />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Bar dataKey="Zakat Maal" fill="var(--color-Zakat Maal)" radius={4} />
                    <Bar dataKey="Zakat Fitrah" fill="var(--color-Zakat Fitrah)" radius={4} />
                </BarChart>
            );
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle className="font-headline">Grafik Penerimaan Zakat</CardTitle>
            <CardDescription>Penerimaan Zakat 6 Bulan Terakhir</CardDescription>
        </div>
        <Select value={chartType} onValueChange={(value) => setChartType(value as ChartType)}>
            <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Pilih Grafik" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="bar">Batang</SelectItem>
                <SelectItem value="line">Garis</SelectItem>
                <SelectItem value="area">Area</SelectItem>
                <SelectItem value="pie">Pai</SelectItem>
            </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
          {isLoading ? (
             <div className="flex items-center justify-center min-h-[300px] w-full">
                <Loader2 className="mr-2 h-6 w-6 animate-spin text-primary" />
                <span>Memuat data grafik...</span>
            </div>
          ) : (
             <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
                {renderChart()}
            </ChartContainer>
          )}
      </CardContent>
    </Card>
  );
}
