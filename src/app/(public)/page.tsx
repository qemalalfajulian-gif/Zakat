'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, ShieldCheck, HandCoins, Target, Zap } from 'lucide-react';
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from '@/components/ui/input';

const ZakatCalculator = ({ type }: { type: 'maal' | 'fitrah' }) => {
  const [activeTab, setActiveTab] = useState('0');
  const [customAmount, setCustomAmount] = useState('');

  const options = type === 'maal'
    ? [50000, 100000, 250000]
    : [45000, 50000, 55000];

  const formatCurrency = (value: number | string) => {
    if (!value) return '';
    const num = Number(String(value).replace(/[^0-9]/g, ''));
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(num);
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^0-9]/g, '');
    setCustomAmount(rawValue);
  };

  const getActiveAmount = () => {
    if (activeTab === 'custom') {
      return customAmount;
    }
    const selectedOption = options[parseInt(activeTab, 10)];
    return selectedOption ? String(selectedOption) : '';
  };
  
  return (
    <div className="space-y-4">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          {options.map((amount, index) => (
            <TabsTrigger key={index} value={String(index)} className="text-xs sm:text-sm">
              {formatCurrency(amount)}
            </TabsTrigger>
          ))}
          <TabsTrigger value="custom" className="text-xs sm:text-sm">Lainnya</TabsTrigger>
        </TabsList>
        {options.map((_, index) => (
           <TabsContent key={index} value={String(index)} />
        ))}
        <TabsContent value="custom">
            <Input 
                id={`${type}-amount-custom`}
                type="text" 
                placeholder="Masukkan nominal lain"
                value={formatCurrency(customAmount)}
                onChange={handleCustomAmountChange}
                className="mt-2 text-center"
            />
        </TabsContent>
      </Tabs>
      <Button className="w-full" size="lg" disabled={!getActiveAmount()}>
         Tunaikan {type === 'maal' ? 'Zakat Maal' : 'Zakat Fitrah'} - {formatCurrency(getActiveAmount()) || '...'}
      </Button>
    </div>
  );
};


export default function PublicHomePage() {
  
  return (
    <div className="flex flex-col min-h-screen bg-background">
       <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-background/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <HandCoins className="h-8 w-8 text-primary" />
          <h1 className="font-headline text-2xl font-bold text-primary">SIMZAKAT</h1>
        </div>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link href="/" className="transition-colors hover:text-foreground/80 text-foreground">
            Beranda
          </Link>
          <Link href="/about" className="transition-colors hover:text-foreground/80 text-foreground/60">
            Tentang Kami
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full bg-primary/5 py-12 sm:py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center mb-12">
               <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary mb-4 animate-in fade-in-0 slide-in-from-top-12 duration-1000">
                Tunaikan Zakat, Sucikan Hati
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto animate-in fade-in-0 slide-in-from-top-12 duration-1000 delay-200">
                Pilih jenis zakat yang ingin Anda tunaikan. Mudah, cepat, dan amanah.
              </p>
            </div>
            
            <div className="animate-in fade-in-0 slide-in-from-bottom-12 duration-1000 delay-300">
              <Card className="shadow-lg max-w-2xl mx-auto">
                <CardContent className="p-4 sm:p-6">
                  <Tabs defaultValue="maal" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="maal">Zakat Maal</TabsTrigger>
                      <TabsTrigger value="fitrah">Zakat Fitrah</TabsTrigger>
                    </TabsList>
                    <TabsContent value="maal" className="mt-6">
                       <p className="text-sm text-center text-muted-foreground mb-4">
                        Zakat Maal adalah zakat atas harta yang dimiliki. Tunaikan 2.5% dari total harta Anda yang telah mencapai nisab dan haul.
                      </p>
                      <ZakatCalculator type="maal" />
                    </TabsContent>
                    <TabsContent value="fitrah" className="mt-6">
                       <p className="text-sm text-center text-muted-foreground mb-4">
                        Zakat Fitrah wajib dikeluarkan sebelum shalat Idul Fitri. Besarannya setara dengan 3,5 liter makanan pokok per jiwa.
                      </p>
                      <ZakatCalculator type="fitrah" />
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
               <div className="flex items-center justify-center gap-3 text-sm text-muted-foreground mt-6">
                 <ShieldCheck className="text-accent h-5 w-5"/> Terverifikasi & Amanah
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-12 sm:py-16 lg:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary mb-4">
                Mengapa Berzakat Melalui SIMZAKAT?
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Kami berkomitmen untuk mengelola dan menyalurkan zakat Anda dengan profesional, transparan, dan tepat sasaran kepada mereka yang berhak menerima.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="flex flex-col items-center text-center p-6 border rounded-lg hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-4">
                  <ShieldCheck className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-headline font-semibold mb-2">Amanah & Terpercaya</h3>
                <p className="text-muted-foreground">Dikelola oleh lembaga resmi yang menjunjung tinggi transparansi dan akuntabilitas dalam setiap transaksi.</p>
              </div>
              <div className="flex flex-col items-center text-center p-6 border rounded-lg hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-4">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-headline font-semibold mb-2">Penyaluran Tepat Sasaran</h3>
                <p className="text-muted-foreground">Zakat Anda disalurkan langsung kepada mustahik yang telah terverifikasi kebutuhannya.</p>
              </div>
              <div className="flex flex-col items-center text-center p-6 border rounded-lg hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-4">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-headline font-semibold mb-2">Mudah & Cepat</h3>
                <p className="text-muted-foreground">Tunaikan zakat kapan saja dan di mana saja hanya dengan beberapa klik melalui platform digital kami.</p>
              </div>
            </div>
             <div className="text-center mt-12">
                <Button size="lg">
                    Tunaikan Zakat Sekarang
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-muted text-muted-foreground py-6">
        <div className="container mx-auto text-center">
          <p>&copy; 2024 SIMZAKAT Digital. Semua Hak Cipta Dilindungi.</p>
        </div>
      </footer>
    </div>
  );
}
