'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Building2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();

  const amount = searchParams.get('amount') || '0';
  const type = searchParams.get('type');

  const formatCurrency = (value: string | number) => {
    const num = Number(String(value).replace(/[^0-9]/g, ''));
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically handle the form data, e.g., send it to a backend.
    // For now, we'll just show a toast and redirect.
    toast({
      title: "Terima Kasih!",
      description: "Data Anda telah diterima. Silakan lanjutkan ke pembayaran.",
    });
    // Redirect to a hypothetical payment page or back home
    router.push('/');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
       <Button variant="outline" size="icon" className="absolute top-4 left-4" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
       </Button>
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <Link href="/" className="mb-4 flex justify-center items-center gap-2 text-primary">
            <Building2 className="h-8 w-8" />
            <span className="font-headline text-2xl font-semibold">SIMZAKAT</span>
          </Link>
          <CardTitle className="font-headline text-2xl">Lengkapi Data Diri</CardTitle>
          <CardDescription>Isi detail di bawah ini untuk melanjutkan pembayaran zakat Anda.</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nama Lengkap</Label>
              <Input id="name" placeholder="Nama Anda" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="email@contoh.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">No. Telepon</Label>
              <Input id="phone" type="tel" placeholder="08123456789" />
            </div>
             <div className="space-y-2">
              <Label htmlFor="address">Alamat</Label>
              <Input id="address" placeholder="Alamat lengkap Anda" />
            </div>
             <div className="mt-4 rounded-lg border bg-muted/50 p-4 text-center">
              <p className="text-sm text-muted-foreground">Total {type === 'fitrah' ? 'Zakat Fitrah' : 'Zakat Maal'}</p>
              <p className="text-2xl font-bold text-primary">{formatCurrency(amount)}</p>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full">
              Lanjutkan Pembayaran
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}


export default function PublicLoginPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <LoginForm />
        </Suspense>
    )
}
