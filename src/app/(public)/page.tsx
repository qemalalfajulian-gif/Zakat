import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, ArrowRight, ShieldCheck, Zap, HeartHandshake, BookOpen, HandCoins } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function PublicHomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-background/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <HandCoins className="h-8 w-8 text-primary" />
          <h1 className="font-headline text-2xl font-bold text-primary">SIMZAKAT</h1>
        </div>
        <Button asChild variant="outline">
          <Link href="/login">
            Masuk <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full bg-primary/5 py-12 sm:py-16 lg:py-24">
          <div className="container mx-auto px-4 grid md:grid-cols-2 items-center gap-12">
            <div className="animate-in fade-in-0 slide-in-from-left-12 duration-1000">
              <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary mb-4">
                Sucikan Harta, Tumbuhkan Kebaikan.
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl mb-6">
                Platform digital terpercaya untuk menunaikan Zakat, Infaq, dan Sedekah dengan mudah, transparan, dan berdampak.
              </p>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                 <ShieldCheck className="text-accent h-5 w-5"/> Terverifikasi & Amanah
              </div>
            </div>
            
            <div className="animate-in fade-in-0 slide-in-from-right-12 duration-1000">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="font-headline">Tunaikan Zakat Anda</CardTitle>
                  <CardDescription>Pilih jenis zakat yang ingin Anda tunaikan.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="maal" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="maal">Zakat Maal</TabsTrigger>
                      <TabsTrigger value="fitrah">Zakat Fitrah</TabsTrigger>
                    </TabsList>
                    <TabsContent value="maal" className="mt-4 space-y-4">
                      <p className="text-sm text-muted-foreground">
                        Zakat Maal adalah zakat atas harta yang dimiliki. Tunaikan 2.5% dari total harta Anda yang telah mencapai nisab dan haul.
                      </p>
                      <div>
                        <Label htmlFor="maal-amount" className="sr-only">Jumlah Zakat Maal</Label>
                        <Input id="maal-amount" type="number" placeholder="Rp 1.000.000" />
                      </div>
                      <Button className="w-full" size="lg">Tunaikan Zakat Maal</Button>
                    </TabsContent>
                    <TabsContent value="fitrah" className="mt-4 space-y-4">
                      <p className="text-sm text-muted-foreground">
                        Zakat Fitrah wajib dikeluarkan sebelum shalat Idul Fitri. Besarannya setara dengan 3,5 liter atau 2,5 kg makanan pokok per jiwa.
                      </p>
                      <div>
                        <Label htmlFor="fitrah-amount" className="sr-only">Jumlah Zakat Fitrah</Label>
                        <Input id="fitrah-amount" type="number" placeholder="Rp 45.000" />
                      </div>
                      <Button className="w-full" size="lg">Tunaikan Zakat Fitrah</Button>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 sm:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center font-headline mb-12">Kenapa Memilih SIMZAKAT?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center hover:shadow-lg transition-shadow border-0 bg-secondary/50">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
                    <ShieldCheck className="h-8 w-8" />
                  </div>
                  <CardTitle className="pt-4">Amanah & Transparan</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Lacak setiap transaksi zakat Anda dari penerimaan hingga penyaluran dengan laporan yang jelas.</CardDescription>
                </CardContent>
              </Card>
              <Card className="text-center hover:shadow-lg transition-shadow border-0 bg-secondary/50">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
                    <Zap className="h-8 w-8" />
                  </div>
                  <CardTitle className="pt-4">Mudah & Cepat</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Pengelolaan dan pembayaran zakat secara digital untuk efisiensi dan kemudahan maksimal.</CardDescription>
                </CardContent>
              </Card>
              <Card className="text-center hover:shadow-lg transition-shadow border-0 bg-secondary/50">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
                    <HeartHandshake className="h-8 w-8" />
                  </div>
                  <CardTitle className="pt-4">Tepat Sasaran</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Dikelola secara profesional untuk memastikan setiap dana sampai kepada mereka yang berhak menerima.</CardDescription>
                </CardContent>
              </Card>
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
