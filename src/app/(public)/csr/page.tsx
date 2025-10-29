'use client';

import { Building, TrendingUp, BarChart, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export default function CsrPage() {
  const router = useRouter();

  const benefits = [
    {
      icon: Building,
      title: 'Penyaluran Tepat Sasaran',
      description: 'Kami memastikan dana CSR Anda sampai kepada mustahik yang paling membutuhkan melalui proses verifikasi dan asesmen yang ketat.',
    },
    {
      icon: TrendingUp,
      title: 'Dampak Berkelanjutan',
      description: 'Program kami dirancang tidak hanya untuk bantuan sementara, tetapi untuk pemberdayaan jangka panjang yang meningkatkan kesejahteraan mustahik.',
    },
    {
      icon: BarChart,
      title: 'Pelaporan Transparan',
      description: 'Dapatkan laporan dampak yang terukur dan transparan, menunjukkan bagaimana kontribusi perusahaan Anda telah membuat perbedaan nyata.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <div className="relative">
            <div className="absolute inset-0 -z-10 h-[50vh]">
                <Image
                    src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Corporate professionals"
                    fill
                    className="object-cover"
                    data-ai-hint="business meeting"
                />
                <div className="absolute inset-0 bg-black/60" />
            </div>
            <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32 relative text-center">
                 <Button variant="outline" size="icon" className="absolute top-4 left-4 sm:top-8 sm:left-8 bg-background/50" onClick={() => router.back()}>
                    <ArrowLeft className="h-4 w-4" />
                    <span className="sr-only">Kembali</span>
                </Button>
                <div className="mx-auto max-w-3xl text-white">
                    <h1 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl">Manajemen CSR Perusahaan</h1>
                    <p className="mt-4 text-lg text-background/80">
                    Maksimalkan dampak sosial perusahaan Anda. Kami menawarkan solusi profesional untuk mengelola dan menyalurkan dana Corporate Social Responsibility (CSR) Anda secara akuntabel, transparan, dan berdampak.
                    </p>
                </div>
            </div>
        </div>

        <div className="py-16 bg-background">
          <div className="container mx-auto px-4 md:px-6">
              <div className="mx-auto grid max-w-5xl gap-10 sm:grid-cols-1 md:grid-cols-3">
                {benefits.map((benefit) => (
                  <div key={benefit.title} className="flex flex-col items-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                      <benefit.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold font-headline">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2">{benefit.description}</p>
                  </div>
                ))}
              </div>
              <div className="text-center mt-16">
                <Button size="lg" onClick={() => router.push('/kolaborasi')}>
                  Hubungi Kami untuk Kolaborasi CSR
                </Button>
              </div>
          </div>
        </div>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 SIMZAKAT Digital. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="/program" className="text-xs hover:underline underline-offset-4">
            Program Kami
          </Link>
          <Link href="/layanan" className="text-xs hover:underline underline-offset-4">
            Layanan
          </Link>
           <Link href="/about" className="text-xs hover:underline underline-offset-4">
            Tentang Kami
          </Link>
        </nav>
      </footer>
    </div>
  );
}
