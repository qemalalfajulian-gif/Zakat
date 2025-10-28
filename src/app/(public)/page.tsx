import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, ArrowRight, ShieldCheck, Zap, HeartHandshake } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function PublicHomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Building2 className="h-8 w-8 text-primary" />
          <h1 className="font-headline text-2xl font-semibold text-primary">SIMZAKAT Digital</h1>
        </div>
        <Button asChild>
          <Link href="/login">
            Login ke Dashboard <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[60vh] w-full">
          <Image
            src="https://picsum.photos/seed/1/1200/800"
            alt="Kegiatan penyaluran zakat"
            fill
            priority
            className="object-cover"
            data-ai-hint="social activity"
          />
          <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-center text-white p-4">
            <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4 animate-in fade-in-0 slide-in-from-top-12 duration-1000">
              Menyalurkan Kebaikan, Memberdayakan Umat
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mb-8 animate-in fade-in-0 slide-in-from-top-16 duration-1000 delay-200">
              SIMZAKAT Digital adalah platform terpercaya untuk mengelola dan menyalurkan zakat, infaq, dan sedekah Anda secara transparan dan efisien.
            </p>
            <Button size="lg" asChild className="animate-in fade-in-0 zoom-in-95 duration-1000 delay-300">
              <Link href="/login">Mulai Berzakat Sekarang</Link>
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 sm:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center font-headline mb-12">Kenapa Memilih SIMZAKAT Digital?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
                    <ShieldCheck className="h-8 w-8" />
                  </div>
                  <CardTitle className="pt-4">Transparan</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Lacak setiap transaksi zakat Anda dari penerimaan hingga penyaluran dengan mudah.</CardDescription>
                </CardContent>
              </Card>
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
                    <Zap className="h-8 w-8" />
                  </div>
                  <CardTitle className="pt-4">Efisien</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Pengelolaan data muzakki, mustahik, dan laporan secara digital untuk efisiensi maksimal.</CardDescription>
                </CardContent>
              </Card>
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
                    <HeartHandshake className="h-8 w-8" />
                  </div>
                  <CardTitle className="pt-4">Terpercaya</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Dikelola oleh amil yang profesional dan amanah untuk memastikan zakat sampai kepada yang berhak.</CardDescription>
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
