'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Building2, HandHeart, ShieldCheck, Target, MapPin, BookOpen, Stethoscope, Briefcase } from 'lucide-react';
import Link from 'next/link';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

export default function PublicHomePage() {
  const [maalAmount, setMaalAmount] = useState('2500000');
  const [fitrahAmount, setFitrahAmount] = useState('45000');
  const [openDialog, setOpenDialog] = useState(false);
  const [zakatType, setZakatType] = useState<'maal' | 'fitrah'>('maal');
  const [address, setAddress] = useState('');
  const { toast } = useToast();

  const formatCurrency = (value: string | number) => {
    const num = Number(String(value).replace(/[^0-9]/g, ''));
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  const handleAmountChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: React.Dispatch<React.SetStateAction<string>>
  ) => {
    const rawValue = e.target.value.replace(/[^0-9]/g, '');
    setter(rawValue);
  };
  
  const handleTunaikanClick = (type: 'maal' | 'fitrah') => {
    setZakatType(type);
    setOpenDialog(true);
  }
  
  const handleTransactionSubmit = () => {
     // TODO: Implement actual transaction logic
    toast({
      title: "Terima Kasih!",
      description: "Data Anda telah diterima. Silakan lanjutkan pembayaran.",
    });
    setOpenDialog(false);
  }

  const handleTrackLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
            );
            const data = await response.json();
            if (data && data.display_name) {
              setAddress(data.display_name);
              toast({
                title: 'Lokasi Ditemukan',
                description: 'Alamat berhasil diambil dari lokasi Anda.',
              });
            } else {
              throw new Error('Alamat tidak ditemukan.');
            }
          } catch (error) {
            console.error('Error reverse geocoding:', error);
            setAddress(`Lat: ${latitude}, Lon: ${longitude}`);
            toast({
              variant: 'destructive',
              title: 'Gagal Mendapatkan Alamat',
              description: 'Tidak dapat mengubah koordinat menjadi alamat. Koordinat disimpan.',
            });
          }
        },
        (error) => {
          console.error('Error getting location:', error);
          toast({
            variant: 'destructive',
            title: 'Gagal Mengakses Lokasi',
            description: 'Pastikan Anda telah memberikan izin akses lokasi.',
          });
        }
      );
    } else {
      toast({
        variant: 'destructive',
        title: 'Geolocation Tidak Didukung',
        description: 'Browser Anda tidak mendukung fitur pelacakan lokasi.',
      });
    }
  };


  const QuickPickTab = ({
    amount,
    setter,
  }: {
    amount: string;
    setter: React.Dispatch<React.SetStateAction<string>>;
  }) => {
    const options = [50000, 100000, 250000, 500000];
    return (
      <Tabs defaultValue="custom" className="w-full">
        <TabsList className="grid w-full grid-cols-3 sm:grid-cols-5 h-auto">
          {options.map((opt) => (
            <TabsTrigger
              key={opt}
              value={String(opt)}
              onClick={() => setter(String(opt))}
              className="text-xs sm:text-sm"
            >
              {new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
                notation: 'compact',
              }).format(opt)}
            </TabsTrigger>
          ))}
          <TabsTrigger value="custom">Lainnya</TabsTrigger>
        </TabsList>
        <TabsContent value={String(options[0])}></TabsContent>
        <TabsContent value={String(options[1])}></TabsContent>
        <TabsContent value={String(options[2])}></TabsContent>
        <TabsContent value={String(options[3])}></TabsContent>
        <TabsContent value="custom">
          <Input
            id="amount"
            type="text"
            placeholder="Rp 0"
            value={formatCurrency(amount)}
            onChange={(e) => handleAmountChange(e, setter)}
            className="w-full text-lg h-12 mt-2 text-right font-semibold"
          />
        </TabsContent>
      </Tabs>
    );
  };

  return (
    <Dialog open={openDialog} onOpenChange={setOpenDialog}>
      <div className="flex flex-col min-h-screen">
          <section className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
              <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
                <div className="flex flex-col justify-center space-y-4">
                  <div className="space-y-2">
                    <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl xl:text-6xl/none">
                      Sucikan Harta, Tumbuhkan Berkah
                    </h1>
                    <p className="max-w-[600px] text-muted-foreground md:text-xl">
                      Tunaikan zakat Anda dengan mudah, cepat, dan amanah.
                      Salurkan kebaikan Anda kepada mereka yang membutuhkan
                      melalui SIMZAKAT.
                    </p>
                  </div>
                </div>
                <Card className="w-full max-w-md shadow-2xl">
                  <CardHeader>
                    <CardTitle>Tunaikan Zakat Anda</CardTitle>
                    <CardDescription>
                      Pilih jenis zakat dan masukkan nominalnya.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Tabs defaultValue="maal" className="w-full">
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="maal">Zakat Maal</TabsTrigger>
                        <TabsTrigger value="fitrah">Zakat Fitrah</TabsTrigger>
                      </TabsList>
                      <TabsContent value="maal" className="space-y-4 pt-4">
                        <div>
                          <Label
                            htmlFor="maal-amount"
                            className="font-semibold"
                          >
                            Jumlah Zakat Maal
                          </Label>
                          <QuickPickTab
                            amount={maalAmount}
                            setter={setMaalAmount}
                          />
                        </div>
                        <Button className="w-full" size="lg" onClick={() => handleTunaikanClick('maal')}>
                          Tunaikan Zakat Maal
                        </Button>
                      </TabsContent>
                      <TabsContent value="fitrah" className="space-y-4 pt-4">
                        <div>
                          <Label
                            htmlFor="fitrah-amount"
                            className="font-semibold"
                          >
                            Jumlah Zakat Fitrah
                          </Label>
                          <QuickPickTab
                            amount={fitrahAmount}
                            setter={setFitrahAmount}
                          />
                        </div>
                        <Button className="w-full" size="lg" onClick={() => handleTunaikanClick('fitrah')}>
                          Tunaikan Zakat Fitrah
                        </Button>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
            <div className="container px-4 md:px-6">
              <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">
                    Mengapa Berzakat Melalui SIMZAKAT?
                  </h2>
                  <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Kami memastikan setiap donasi yang Anda berikan dikelola
                    secara profesional dan disalurkan kepada yang berhak.
                  </p>
                </div>
              </div>
              <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
                <div className="grid gap-1 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <ShieldCheck className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold font-headline">
                    Amanah & Terpercaya
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Dikelola oleh lembaga yang berkompeten untuk memastikan zakat
                    Anda sampai kepada yang membutuhkan.
                  </p>
                </div>
                <div className="grid gap-1 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <Target className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold font-headline">
                    Tepat Sasaran
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Penyaluran zakat dilakukan setelah verifikasi mendalam untuk
                    memastikan mustahik yang tepat.
                  </p>
                </div>
                <div className="grid gap-1 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <HandHeart className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold font-headline">
                    Mudah & Cepat
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Proses pembayaran zakat yang sederhana dan cepat, dapat
                    dilakukan kapan saja dan di mana saja.
                  </p>
                </div>
              </div>
              <div className="mt-12 text-center">
                <Button size="lg" onClick={() => handleTunaikanClick('maal')}>Tunaikan Zakat Sekarang</Button>
              </div>
            </div>
          </section>

          <section className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
              <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">
                    Program Penyaluran Kami
                  </h2>
                  <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Dana zakat, infaq, dan sedekah yang Anda titipkan kami salurkan melalui program-program yang berdampak luas.
                  </p>
                </div>
              </div>
              <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
                <div className="grid gap-2 p-6 rounded-lg border hover:bg-card hover:shadow-lg transition-all">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
                      <BookOpen className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-bold font-headline">Bantuan Pendidikan</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Memberikan beasiswa, bantuan perlengkapan sekolah, dan program bimbingan untuk anak-anak dari keluarga kurang mampu.
                  </p>
                </div>
                <div className="grid gap-2 p-6 rounded-lg border hover:bg-card hover:shadow-lg transition-all">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
                      <Stethoscope className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-bold font-headline">Layanan Kesehatan</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Menyediakan akses pengobatan gratis, layanan ambulans, serta program kesehatan preventif bagi dhuafa.
                  </p>
                </div>
                <div className="grid gap-2 p-6 rounded-lg border hover:bg-card hover:shadow-lg transition-all">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
                      <Briefcase className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-bold font-headline">Pemberdayaan Ekonomi</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Bantuan modal usaha, pelatihan keterampilan, dan pendampingan untuk menciptakan kemandirian ekonomi bagi mustahik.
                  </p>
                </div>
              </div>
            </div>
          </section>


        <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
          <p className="text-xs text-muted-foreground">
            &copy; 2024 SIMZAKAT Digital. All rights reserved.
          </p>
          <nav className="sm:ml-auto flex gap-4 sm:gap-6">
            <Link
              href="#"
              className="text-xs hover:underline underline-offset-4"
            >
              Syarat & Ketentuan
            </Link>
            <Link
              href="#"
              className="text-xs hover:underline underline-offset-4"
            >
              Kebijakan Privasi
            </Link>
          </nav>
        </footer>
      </div>

       <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Lengkapi Data Diri Anda</DialogTitle>
          <DialogDescription>
            Silakan isi detail di bawah ini untuk melanjutkan pembayaran zakat Anda.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Nama
            </Label>
            <Input id="name" placeholder="Nama Lengkap Anda" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">
              Email
            </Label>
            <Input id="email" type="email" placeholder="email@contoh.com" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="phone" className="text-right">
              No. Telepon
            </Label>
            <Input id="phone" type="tel" placeholder="08123456789" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="address" className="text-right">
              Alamat
            </Label>
            <div className="col-span-3 flex items-center gap-2">
              <Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Alamat Anda" />
               <Button type="button" variant="outline" size="icon" onClick={handleTrackLocation}>
                  <MapPin className="h-4 w-4" />
                  <span className="sr-only">Lacak Lokasi</span>
                </Button>
            </div>
          </div>
           <div className="grid grid-cols-4 items-center gap-4 border-t pt-4 mt-2">
            <Label className="text-right font-semibold">
              Total
            </Label>
            <div className="col-span-3 text-right text-lg font-bold text-primary">
              {formatCurrency(zakatType === 'maal' ? maalAmount : fitrahAmount)}
            </div>
          </div>
        </div>
        <DialogFooter className="sm:justify-end">
           <DialogClose asChild>
            <Button type="button" variant="secondary">
              Batal
            </Button>
          </DialogClose>
          <Button type="button" onClick={handleTransactionSubmit}>
            Lanjutkan Pembayaran
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
