'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useFirestore, addDocumentNonBlocking } from '@/firebase';
import { collection, serverTimestamp } from 'firebase/firestore';

export default function NewTransactionPage() {
  const [zakatType, setZakatType] = useState<'fitrah' | 'maal'>('maal');
  const [amount, setAmount] = useState('');
  const { toast } = useToast();
  const router = useRouter();
  const firestore = useFirestore();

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
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!firestore) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "Koneksi ke database gagal.",
        });
        return;
    }

    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const phone = formData.get('phone') as string;
    const email = formData.get('email') as string;
    const address = formData.get('address') as string;

    const unformattedAmount = Number(amount.replace(/[^0-9]/g, ''));

    const transactionData = {
        name,
        phone,
        email,
        address,
        amount: unformattedAmount,
        zakatType,
        type: 'Penerimaan',
        category: zakatType === 'fitrah' ? 'Zakat Fitrah' : 'Zakat Maal',
        transactionDate: serverTimestamp(),
        source: 'internal', // Admin input
        status: 'success', // Internal inputs are always successful
    };
    
    const transactionsCollection = collection(firestore, 'zakat_transactions');
    addDocumentNonBlocking(transactionsCollection, transactionData);
    
    toast({
        title: "Transaksi Berhasil",
        description: "Data transaksi zakat telah berhasil disimpan.",
    });

    router.push('/transactions');
  };

  return (
    <div className="flex flex-col gap-4">
       <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-xl font-semibold font-headline">Tambah Transaksi Zakat Baru</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Formulir Penerimaan Zakat</CardTitle>
          <CardDescription>Isi detail di bawah ini untuk mencatat penerimaan zakat baru dari seorang muzakki.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Nama Muzakki (Pembayar Zakat)</Label>
                <Input id="name" name="name" placeholder="Contoh: Abdullah" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Nomor Telepon</Label>
                <Input id="phone" name="phone" type="tel" placeholder="Contoh: 081234567890" />
              </div>
            </div>
             <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="Contoh: muzakki@email.com" />
            </div>
             <div className="space-y-2">
              <Label htmlFor="address">Alamat</Label>
              <Input id="address" name="address" placeholder="Contoh: Jl. Merdeka No. 10, Jakarta" />
            </div>

            <div className="space-y-4 rounded-lg border p-4">
                <Label>Jenis Zakat yang Dibayarkan</Label>
                <RadioGroup
                    defaultValue="maal"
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
                <Button type="submit">Simpan Transaksi</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
