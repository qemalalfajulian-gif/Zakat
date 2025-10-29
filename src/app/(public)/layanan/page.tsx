'use client';

import { Calculator, QrCode, MessageCircleQuestion, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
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
      href: '#',
      imageUrl: 'https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      imageHint: 'calculator finances',
    },
    {
      icon: QrCode,
      title: 'Pembayaran Zakat Digital',
      description: 'Tunaikan zakat, infaq, dan sedekah Anda kapan saja dan di mana saja melalui berbagai metode pembayaran digital yang cepat, aman, dan tercatat.',
      actionText: 'Tunaikan Zakat Sekarang',
      href: '/',
      imageUrl: 'https://images.unsplash.com/photo-1593431897333-ea8f9b45e076?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      imageHint: 'phone payment',
    },
    {
      icon: MessageCircleQuestion,
      title: 'Konsultasi Zakat',
      description: 'Memiliki pertanyaan seputar zakat? Tim ahli kami siap membantu memberikan penjelasan dan panduan sesuai dengan kaidah syariah.',
      actionText: 'Hubungi Kami',
      href: '/kolaborasi',
      imageUrl: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      imageHint: 'friendly discussion',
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
          <div className="mx-auto mt-16 grid max-w-6xl gap-12">
            {services.map((service, index) => (
              <div key={service.title} className="grid md:grid-cols-2 items-center gap-8 md:gap-12">
                <div className={`aspect-h-3 aspect-w-4 rounded-xl overflow-hidden shadow-lg ${index % 2 === 1 ? 'md:order-last' : ''}`}>
                    <Image
                        src={service.imageUrl}
                        alt={service.title}
                        width={600}
                        height={450}
                        className="object-cover"
                        data-ai-hint={service.imageHint}
                    />
                </div>
                <div className="flex flex-col items-start text-left">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-6">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold font-headline">{service.title}</h3>
                  <p className="text-base text-muted-foreground mt-2 flex-grow">{service.description}</p>
                  <Button variant="link" asChild className="mt-6 p-0">
                    <Link href={service.href}>{service.actionText}</Link>
                  </Button>
                </div>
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
