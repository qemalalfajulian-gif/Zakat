
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, UserPlus, HandHeart, ArrowRightLeft, FileEdit, Image } from 'lucide-react';
import Link from 'next/link';

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Akses Cepat</CardTitle>
        <CardDescription>Jalan pintas untuk tugas yang sering dilakukan.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Button asChild variant="outline" size="lg" className="h-auto py-4 flex flex-col gap-2 transition-transform hover:scale-105">
          <Link href="/transactions/new">
            <ArrowRightLeft className="h-8 w-8 text-primary" />
            <span className="text-sm font-semibold text-center">Tambah Transaksi</span>
          </Link>
        </Button>
         <Button asChild variant="outline" size="lg" className="h-auto py-4 flex flex-col gap-2 transition-transform hover:scale-105">
          <Link href="/muzakki">
            <UserPlus className="h-8 w-8 text-primary" />
            <span className="text-sm font-semibold text-center">Data Muzakki</span>
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="h-auto py-4 flex flex-col gap-2 transition-transform hover:scale-105">
          <Link href="/mustahik">
            <HandHeart className="h-8 w-8 text-primary" />
            <span className="text-sm font-semibold text-center">Data Mustahik</span>
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="h-auto py-4 flex flex-col gap-2 transition-transform hover:scale-105">
          <Link href="/content-editor">
            <FileEdit className="h-8 w-8 text-accent" />
            <span className="text-sm font-semibold text-center">Editor Konten</span>
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
