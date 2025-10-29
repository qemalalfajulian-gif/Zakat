'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, ShieldCheck, HandCoins } from 'lucide-react';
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
        <Button asChild>
          <Link href="/login">
            Masuk <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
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
      </main>

      <footer className="bg-muted text-muted-foreground py-6">
        <div className="container mx-auto text-center">
          <p>&copy; 2024 SIMZAKAT Digital. Semua Hak Cipta Dilindungi.</p>
        </div>
      </footer>
    </div>
  );
}
