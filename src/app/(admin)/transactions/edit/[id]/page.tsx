'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { useFirestore, setDocumentNonBlocking, useDoc, useMemoFirebase } from '@/firebase';
import { doc, Timestamp } from 'firebase/firestore';
import type { Transaction } from '@/components/dashboard/recent-transactions';
import { Skeleton } from '@/components/ui/skeleton';
import { clearCache } from '@/lib/client-db';

export default function EditTransactionPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  
  const firestore = useFirestore();
  const { toast } = useToast();

  const docRef = useMemoFirebase(() => (firestore && id ? doc(firestore, 'zakat_transactions', id) : null), [firestore, id]);
  const { data: transaction, isLoading: isDocLoading } = useDoc<Transaction>(docRef);

  const [zakatType, setZakatType] = useState<'fitrah' | 'maal'>('maal');
  const [amount, setAmount] = useState('');
  const [formData, setFormData] = useState({
      name: '',
      phone: '',
      email: '',
      address: '',
  });

  useEffect(() => {
      if (transaction) {
          setZakatType(transaction.zakatType === 'fitrah' ? 'fitrah' : 'maal');
          setAmount(String(transaction.amount));
          setFormData({
              name: transaction.name,
              phone: transaction.email || '',
              email: transaction.email || '',
              address: (transaction as any).address || '',
          });
      }
  }, [transaction]);

  const formatCurrency = (value: string) => {
    if (!value) return '';
    const num = value.replace(/[^0-9]/g, '');
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Number(num));
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^0-9]/g, '');
    setAmount(rawValue);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({...prev, [name]: value}));
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!firestore || !id) {
        toast({ variant: "destructive", title: "Error", description: "Koneksi ke database gagal." });
        return;
    }

    const unformattedAmount = Number(amount.replace(/[^0-9]/g, ''));

    const transactionData = {
        ...formData,
        amount: unformattedAmount,
        zakatType,
        category: zakatType === 'fitrah' ? 'Zakat Fitrah' : 'Zakat Maal',
    };
    
    const transactionRef = doc(firestore, 'zakat_transactions', id);
    setDocumentNonBlocking(transactionRef, transactionData, { merge: true });
    
    toast({
        title: "Transaksi Diperbarui",
        description: "Data transaksi zakat telah berhasil diperbarui.",
    });

    clearCache('zakat_transactions');
    router.push('/transactions');
  };

  if (isDocLoading) {
      return (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
                <Skeleton className="h-10 w-10" />
                <Skeleton className="h-7 w-64" />
            </div>
            <Card>
                <CardHeader>
                    <Skeleton className="h-8 w-1/2" />
                    <Skeleton className="h-4 w-3/4" />
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Skeleton className="h-14 w-full" />
                        <Skeleton className="h-14 w-full" />
                    </div>
                    <Skeleton className="h-14 w-full" />
                    <Skeleton className="h-14 w-full" />
                    <Skeleton className="h-32 w-full" />
                    <div className="flex justify-end gap-2">
                        <Skeleton className="h-10 w-24" />
                        <Skeleton className="h-10 w-28" />
                    </div>
                </CardContent>
            </Card>
          </div>
      )
  }

  if (!transaction) {
      return (
        <div className="text-center py-10">
            <h1 className="text-2xl font-bold">Transaksi Tidak Ditemukan</h1>
            <p className="text-muted-foreground">Tidak dapat menemukan transaksi dengan ID yang diberikan.</p>
            <Button onClick={() => router.back()} className="mt-4">Kembali</Button>
        </div>
      )
  }


  return (
    <div className="flex flex-col gap-4">
       <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-xl font-semibold font-headline">Edit Transaksi Zakat</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Formulir Edit Transaksi</CardTitle>
          <CardDescription>Ubah detail di bawah ini untuk memperbarui data transaksi.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Nama Muzakki (Pembayar Zakat)</Label>
                <Input id="name" name="name" placeholder="Contoh: Abdullah" required value={formData.name} onChange={handleInputChange}/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Nomor Telepon</Label>
                <Input id="phone" name="phone" type="tel" placeholder="Contoh: 081234567890" value={formData.phone} onChange={handleInputChange}/>
              </div>
            </div>
             <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="Contoh: muzakki@email.com" value={formData.email} onChange={handleInputChange}/>
            </div>
             <div className="space-y-2">
              <Label htmlFor="address">Alamat</Label>
              <Input id="address" name="address" placeholder="Contoh: Jl. Merdeka No. 10, Jakarta" value={formData.address} onChange={handleInputChange}/>
            </div>

            <div className="space-y-4 rounded-lg border p-4">
                <Label>Jenis Zakat yang Dibayarkan</Label>
                <RadioGroup
                    value={zakatType}
                    className="flex flex-col gap-4 sm:flex-row"
                    onValueChange={(value: 'fitrah' | 'maal') => setZakatType(value)}
                    >
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="maal" id="maal" />
                        <Label htmlFor="maal" className="font-normal leading-tight">Zakat Maal (Harta)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="fitrah" id="fitrah" />
                        <Label htmlFor="fitrah" className="font-normal leading-tight">Zakat Fitrah</Label>
                    </div>
                </RadioGroup>
                 <div className="space-y-2">
                    <Label htmlFor="amount">Jumlah Zakat</Label>
                    <Input 
                        id="amount" 
                        name="amount" 
                        type="text" 
                        placeholder="Rp 0" 
                        value={formatCurrency(amount)}
                        onChange={handleAmountChange}
                        required
                    />
                </div>
            </div>

            <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => router.back()}>Batal</Button>
                <Button type="submit">Simpan Perubahan</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
