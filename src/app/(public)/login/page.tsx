'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Building2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { addDocumentNonBlocking, useFirestore } from '@/firebase';
import { collection, serverTimestamp } from 'firebase/firestore';


function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const firestore = useFirestore();
  const [isLoading, setIsLoading] = useState(false);

  const amount = searchParams.get('amount') || '0';
  const zakatType = searchParams.get('type');

  const formatCurrency = (value: string | number) => {
    const num = Number(String(value).replace(/[^0-9]/g, ''));
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const address = formData.get('address') as string;
    
    const unformattedAmount = Number(amount.replace(/[^0-9]/g, ''));

    if (firestore) {
      const transactionData = {
        name: name,
        email: email,
        phone: phone,
        address: address,
        amount: unformattedAmount,
        zakatType: zakatType === 'fitrah' ? 'fitrah' : 'maal',
        type: 'Penerimaan',
        category: zakatType === 'fitrah' ? 'Zakat Fitrah' : 'Zakat Maal',
        transactionDate: serverTimestamp(),
        source: 'public', // To identify public donations
      };
      
      const transactionsCollection = collection(firestore, 'zakat_transactions');
      addDocumentNonBlocking(transactionsCollection, transactionData);

    }

    toast({
      title: "Terima Kasih Atas Zakat Anda!",
      description: "Data Anda telah diterima dan transaksi sedang diproses.",
    });

    // Redirect to home page after submission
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
              <Input id="name" name="name" placeholder="Nama Anda" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="email@contoh.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">No. Telepon</Label>
              <Input id="phone" name="phone" type="tel" placeholder="08123456789" />
            </div>
             <div className="space-y-2">
              <Label htmlFor="address">Alamat</Label>
              <Input id="address" name="address" placeholder="Alamat lengkap Anda" />
            </div>
             <div className="mt-4 rounded-lg border bg-muted/50 p-4 text-center">
              <p className="text-sm text-muted-foreground">Total {zakatType === 'fitrah' ? 'Zakat Fitrah' : 'Zakat Maal'}</p>
              <p className="text-2xl font-bold text-primary">{formatCurrency(amount)}</p>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Memproses...' : 'Lanjutkan Pembayaran'}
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
