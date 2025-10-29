'use client';

import { HandCoins } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-background/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <HandCoins className="h-8 w-8 text-primary" />
          <h1 className="font-headline text-2xl font-bold text-primary">SIMZAKAT</h1>
        </div>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <Link href="/" className="transition-colors hover:text-foreground/80 text-foreground/60">
            Beranda
          </Link>
          <Link href="/about" className="transition-colors hover:text-foreground/80 text-foreground">
            Tentang Kami
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        <section className="w-full py-12 sm:py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary mb-6 text-center">
                Tentang SIMZAKAT
              </h1>
              <div className="prose prose-lg mx-auto text-muted-foreground dark:prose-invert">
                <p>
                  Selamat datang di SIMZAKAT Digital, sebuah platform inovatif yang dirancang untuk merevolusi cara kita mengelola dan mendistribusikan zakat. Kami percaya bahwa teknologi dapat menjadi jembatan untuk menghubungkan kebaikan para muzakki (pembayar zakat) dengan mereka yang paling membutuhkan (mustahik) secara efisien, transparan, dan amanah.
                </p>
                <h2 className="text-2xl font-headline text-primary">Visi Kami</h2>
                <p>
                  Menjadi platform manajemen zakat digital terdepan yang memberdayakan lembaga amil zakat dan individu untuk menyalurkan kebaikan dengan dampak maksimal, berdasarkan prinsip-prinsip syariah dan tata kelola yang baik.
                </p>
                <h2 className="text-2xl font-headline text-primary">Misi Kami</h2>
                <ul>
                  <li>
                    <strong>Memudahkan Pengelolaan:</strong> Menyediakan sistem yang intuitif bagi amil untuk mendata muzakki, mustahik, serta mencatat dan melaporkan setiap transaksi zakat.
                  </li>
                  <li>
                    <strong>Meningkatkan Transparansi:</strong> Memastikan setiap dana yang terkumpul dapat dilacak penyalurannya, membangun kepercayaan antara muzakki dan lembaga.
                  </li>
                  <li>
                    <strong>Mempercepat Penyaluran:</strong> Mengoptimalkan proses distribusi zakat agar bantuan dapat sampai lebih cepat kepada mereka yang berhak.
                  </li>
                  <li>
                    <strong>Mengedukasi Masyarakat:</strong> Menyediakan informasi dan kalkulator zakat untuk meningkatkan kesadaran dan kemudahan masyarakat dalam menunaikan kewajiban zakatnya.
                  </li>
                </ul>
                <p>
                  SIMZAKAT dibangun dengan teknologi terkini untuk memastikan keamanan data dan kemudahan penggunaan. Kami berkomitmen untuk terus berinovasi demi memberikan pelayanan terbaik bagi Anda dalam menjalankan salah satu rukun Islam yang mulia ini.
                </p>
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
