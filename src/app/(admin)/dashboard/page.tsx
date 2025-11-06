'use client';

import { useState } from 'react';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { StatsCards } from '@/components/dashboard/stats-cards';
import { ZakatChart } from '@/components/dashboard/zakat-chart';
import { AiReportGenerator } from '@/components/reports/ai-report-generator';
import { clearCache } from '@/lib/client-db';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';

export default function DashboardPage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleDataChange = () => {
    // Clear cache for all relevant collections
    clearCache('muzakkis');
    clearCache('mustahiks');
    clearCache('zakat_transactions');
    setRefreshTrigger(prev => prev + 1);
  }

  return (
    <div className="flex flex-col gap-8">
      
      <StatsCards key={`stats-${refreshTrigger}`} />
      <ZakatChart key={`chart-${refreshTrigger}`} />
      <QuickActions />
      <RecentTransactions key={`recent-${refreshTrigger}`} onDataChange={handleDataChange} showAllLink />
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Laporan Berbasis AI dari File</CardTitle>
          <CardDescription>
            Unggah file data (misalnya, XML) untuk menghasilkan laporan ringkas secara otomatis menggunakan AI.
            AI akan mencoba menganalisis konten file untuk mengekstrak total penerimaan, penyaluran, dan jumlah transaksi.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AiReportGenerator />
        </CardContent>
      </Card>
    </div>
  );
}
