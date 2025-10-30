'use client';

import { useEffect, useState } from 'react';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useFirestore } from '@/firebase';
import { seedDatabase } from '@/lib/seed-data';
import { useToast } from '@/hooks/use-toast';
import { Database, Sparkles, CheckCircle, RefreshCw } from 'lucide-react';
import { StatsCards } from '@/components/dashboard/stats-cards';
import { ZakatChart } from '@/components/dashboard/zakat-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { AiReportGenerator } from '@/components/reports/ai-report-generator';
import { Button } from '@/components/ui/button';
import { clearCache } from '@/lib/client-db';


export default function DashboardPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isSeeding, setIsSeeding] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleDataChange = () => {
    setRefreshTrigger(prev => prev + 1);
  }

  const handleSeed = async () => {
    if (!firestore) return;
    setIsSeeding(true);

    try {
        const result = await seedDatabase(firestore);
        if (result.seeded) {
             toast({
                title: 'Database Diperbarui',
                description: `Berhasil menambahkan ${result.count} data contoh ke koleksi yang kosong.`,
            });
            // Clear cache for all relevant collections
            clearCache('muzakkis');
            clearCache('mustahiks');
            clearCache('zakat_transactions');
            // Trigger a refresh of components
            handleDataChange();
        } else {
             toast({
                title: 'Database Sudah Lengkap',
                description: 'Tidak ada data contoh yang ditambahkan karena semua koleksi sudah terisi.',
            });
        }
    } catch (e: any) {
        toast({
            variant: 'destructive',
            title: 'Gagal Menyiapkan Database',
            description: e.message || 'Terjadi kesalahan saat mengisi data contoh.',
        });
    } finally {
        setIsSeeding(false);
    }
  }

  return (
    <div className="flex flex-col gap-8">
      
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            Manajemen Data Contoh
          </CardTitle>
          <CardDescription>
            Gunakan tombol di bawah untuk mengisi database dengan data contoh (muzakki, mustahik, transaksi) jika koleksi kosong. Jika Anda ingin memulai dari awal, hapus semua data di halaman Pengaturan terlebih dahulu.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleSeed} disabled={isSeeding}>
            <RefreshCw className={`mr-2 h-4 w-4 ${isSeeding ? 'animate-spin' : ''}`} />
            {isSeeding ? 'Memproses...' : 'Isi Ulang Data Contoh'}
          </Button>
        </CardContent>
      </Card>
      
      <StatsCards key={`stats-${refreshTrigger}`} />
      <ZakatChart key={`chart-${refreshTrigger}`} />
      <QuickActions />
      <RecentTransactions key={`recent-${refreshTrigger}`} onDelete={handleDataChange} showAllLink />
      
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
