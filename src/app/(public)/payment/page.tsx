'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Building2, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { addDocumentNonBlocking, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { collection, serverTimestamp, doc } from 'firebase/firestore';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';
import { imageSlots } from '@/lib/image-config';

// Helper function to get image URL
const usePublicImage = (imageId: string) => {
  const firestore = useFirestore();
  const docRef = useMemoFirebase(() => firestore ? doc(firestore, 'site_settings', `image_${imageId}`) : null, [firestore, imageId]);
  const { data, isLoading } = useDoc<{ imageUrl: string }>(docRef);
  const defaultUrl = imageSlots.find(slot => slot.id === imageId)?.defaultUrl || '';
  return { imageUrl: data?.imageUrl || defaultUrl, isLoading };
};

function PaymentForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  // Get data from URL
  const name = searchParams.get('name');
  const email = searchParams.get('email');
  const phone = searchParams.get('phone');
  const address = searchParams.get('address');
  const amount = searchParams.get('amount') || '0';
  const zakatType = searchParams.get('type');
  
  // Get QRIS image URL from Firestore
  const { imageUrl: qrisImageUrl, isLoading: isQrisLoading } = usePublicImage('qris-payment');

  const formatCurrency = (value: string | number) => {
    const num = Number(String(value).replace(/[^0-9]/g, ''));
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  const handleConfirmPayment = async () => {
    setIsLoading(true);

    if (!firestore || !name || !email) {
      toast({
        variant: "destructive",
        title: "Data Tidak Lengkap",
        description: "Informasi yang diperlukan untuk transaksi tidak lengkap. Silakan coba lagi.",
      });
      setIsLoading(false);
      return;
    }
    
    const unformattedAmount = Number(amount.replace(/[^0-9]/g, ''));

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
      status: 'memproses', // Set status to processing for admin verification
    };
      
    const transactionsCollection = collection(firestore, 'zakat_transactions');
    await addDocumentNonBlocking(transactionsCollection, transactionData);
    
    toast({
      title: "Pembayaran Dikonfirmasi!",
      description: "Terima kasih atas zakat Anda. Transaksi Anda sedang diproses dan menunggu verifikasi.",
      className: "bg-green-100 border-green-300 text-green-800",
      duration: 5000,
    });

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
          <CardTitle className="font-headline text-2xl">Selesaikan Pembayaran</CardTitle>
          <CardDescription>Pindai kode QRIS di bawah ini menggunakan aplikasi pembayaran favorit Anda.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex justify-center">
                {isQrisLoading ? (
                  <Skeleton className="h-[300px] w-[300px] rounded-lg" />
                ) : qrisImageUrl ? (
                    <Image 
                        src={qrisImageUrl}
                        alt="Kode Pembayaran QRIS"
                        width={300}
                        height={300}
                        className="rounded-lg border p-2"
                    />
                ) : (
                  <div className="h-[300px] w-[300px] flex items-center justify-center rounded-lg border-2 border-dashed">
                    <p className="text-sm text-muted-foreground text-center">Gambar QRIS belum diatur oleh admin.</p>
                  </div>
                )}
            </div>
             <div className="mt-4 rounded-lg border bg-muted/50 p-4 text-center">
              <p className="text-sm text-muted-foreground">Total {zakatType === 'fitrah' ? 'Zakat Fitrah' : 'Zakat Maal'}</p>
              <p className="text-2xl font-bold text-primary">{formatCurrency(amount)}</p>
            </div>
            <p className="text-xs text-center text-muted-foreground">
                Setelah melakukan pembayaran, klik tombol di bawah ini untuk mengonfirmasi.
            </p>
        </CardContent>
        <CardFooter>
            <Button className="w-full" onClick={handleConfirmPayment} disabled={isLoading || isQrisLoading || !qrisImageUrl}>
                {isLoading ? 'Memproses...' : (
                    <>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Saya Sudah Membayar
                    </>
                )}
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export default function PaymentPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PaymentForm />
        </Suspense>
    )
}

    