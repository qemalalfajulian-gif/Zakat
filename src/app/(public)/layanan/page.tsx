'use client';

import { Calculator, QrCode, MessageCircleQuestion, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export default function LayananPage() {
  const router = useRouter();

  const services = [
    {
      icon: Calculator,
      title: 'Kalkulator Zakat',
      description: 'Hitung kewajiban zakat maal Anda dengan mudah dan akurat menggunakan kalkulator interaktif kami. Memastikan Anda menunaikan zakat sesuai dengan nishab dan haulnya.',
      actionText: 'Gunakan Kalkulator',
      href: '#', // Placeholder for calculator feature
    },
    {
      icon: QrCode,
      title: 'Pembayaran Zakat Digital',
      description: 'Tunaikan zakat, infaq, dan sedekah Anda kapan saja dan di mana saja melalui berbagai metode pembayaran digital yang cepat, aman, dan tercatat.',
      actionText: 'Tunaikan Zakat Sekarang',
      href: '/',
    },
    {
      icon: MessageCircleQuestion,
      title: 'Konsultasi Zakat',
      description: 'Memiliki pertanyaan seputar zakat? Tim ahli kami siap membantu memberikan penjelasan dan panduan sesuai dengan kaidah syariah.',
      actionText: 'Hubungi Kami',
      href: '/kolaborasi',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32 relative">
          <Button variant="outline" size="icon" className="absolute top-4 left-4 sm:top-8 sm:left-8" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Kembali</span>
          </Button>
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl">Layanan Kami</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Kami menyediakan berbagai layanan untuk memberikan kemudahan, kenyamanan, dan ketenangan bagi Anda dalam menunaikan kewajiban dan menyalurkan kedermawanan.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-1 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.title} className="flex flex-col items-center text-center p-8 rounded-xl border hover:shadow-xl transition-shadow duration-300">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-6">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-headline">{service.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 flex-grow">{service.description}</p>
                <Button variant="link" asChild className="mt-6">
                  <Link href={service.href}>{service.actionText}</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 SIMZAKAT Digital. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="/about" className="text-xs hover:underline underline-offset-4">
            Tentang Kami
          </Link>
          <Link href="/program" className="text-xs hover:underline underline-offset-4">
            Program
          </Link>
          <Link href="/berita" className="text-xs hover:underline underline-offset-4">
            Berita
          </Link>
        </nav>
      </footer>
    </div>
  );
}
