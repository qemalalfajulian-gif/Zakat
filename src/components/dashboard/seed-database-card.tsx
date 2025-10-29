'use client';

import { useState } from 'react';
import { useFirestore } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Database, Sparkles, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { seedDatabase } from '@/lib/seed-data';

export function SeedDatabaseCard() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isSeeding, setIsSeeding] = useState(false);
  const [showCard, setShowCard] = useState(true); // Control visibility locally

  const handleSeed = async () => {
    if (!firestore) return;
    setIsSeeding(true);
    try {
      await seedDatabase(firestore);
      toast({
        title: 'Database Terisi!',
        description: 'Data contoh berhasil ditambahkan ke Firestore. Silakan refresh halaman.',
      });
      setShowCard(false); // Hide card after successful seeding
    } catch (e: any) {
      toast({
        variant: 'destructive',
        title: 'Gagal Menambahkan Data',
        description: e.message || 'Terjadi kesalahan saat mengisi database.',
      });
    } finally {
      setIsSeeding(false);
    }
  };

  // Render the card by default and hide it on success.
  // This avoids the Firestore call that was causing permission errors.
  if (!showCard) {
    return null;
  }

  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          Mulai Cepat dengan Data Contoh
        </CardTitle>
        <CardDescription>
          Database Anda mungkin kosong. Klik tombol di bawah untuk mengisinya dengan data contoh (muzakki, mustahik, dan transaksi) agar aplikasi berfungsi penuh.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <Button onClick={handleSeed} disabled={isSeeding}>
            <Database className="mr-2 h-4 w-4" />
            {isSeeding ? 'Menambahkan Data...' : 'Isi Database Sekarang'}
          </Button>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
            <p>Tindakan ini hanya akan berjalan jika database kosong.</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
