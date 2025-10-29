'use client';

import { useEffect, useState } from 'react';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useFirestore } from '@/firebase';
import { seedDatabase } from '@/lib/seed-data';
import { useToast } from '@/hooks/use-toast';
import { Database, Sparkles, CheckCircle } from 'lucide-react';
import { StatsCards } from '@/components/dashboard/stats-cards';
import { ZakatChart } from '@/components/dashboard/zakat-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { AiReportGenerator } from '@/components/reports/ai-report-generator';


export default function DashboardPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isSeeding, setIsSeeding] = useState(true);
  const [seedingMessage, setSeedingMessage] = useState('Memeriksa dan menyiapkan database...');
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    let isMounted = true;
    const autoSeed = async () => {
      if (!firestore) return;

      try {
        await seedDatabase(firestore);
        if (isMounted) {
            setSeedingMessage('Data contoh berhasil dimuat. Aplikasi siap digunakan.');
            toast({
            title: 'Database Siap',
            description: 'Data contoh telah berhasil ditambahkan ke database.',
            });
        }
      } catch (e: any) {
        if (isMounted) {
            if (e.message.includes('already contains data')) {
                setSeedingMessage('Database sudah terisi. Tidak ada tindakan yang diperlukan.');
            } else {
                setSeedingMessage(`Gagal menyiapkan database: ${e.message}`);
                toast({
                    variant: 'destructive',
                    title: 'Gagal Menyiapkan Database',
                    description: e.message || 'Terjadi kesalahan saat mengisi data contoh.',
                });
            }
        }
      } finally {
        if (isMounted) {
            setIsSeeding(false);
        }
      }
    };

    autoSeed();

    return () => {
        isMounted = false;
    }
  }, [firestore, toast]);
  
  const handleDataChange = () => {
    setRefreshTrigger(prev => prev + 1);
  }

  return (
    <div className="flex flex-col gap-8">
      
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            Status Database
          </CardTitle>
          <CardDescription>
            Proses pengisian data contoh (muzakki, mustahik, dan transaksi) berjalan otomatis saat aplikasi pertama kali dimuat.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
              {isSeeding ? (
                <Database className="h-5 w-5 text-primary animate-pulse" />
              ) : (
                <CheckCircle className="h-5 w-5 text-green-600" />
              )}
              <p className="text-sm text-muted-foreground font-medium">{seedingMessage}</p>
          </div>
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
