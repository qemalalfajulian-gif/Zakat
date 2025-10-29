'use client';

import { Scale, ShieldCheck, FileText, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export default function TataKelolaPage() {
  const router = useRouter();

  const principles = [
    {
      icon: Scale,
      title: 'Transparansi',
      description: 'Setiap donasi dan penyalurannya dicatat dan dapat diakses publik. Kami menyediakan laporan keuangan dan dampak secara berkala.',
    },
    {
      icon: ShieldCheck,
      title: 'Akuntabilitas',
      description: 'Kami bertanggung jawab penuh atas setiap amanah yang dititipkan. Sistem kami diawasi oleh dewan pengawas syariah dan diaudit secara independen.',
    },
    {
      icon: FileText,
      title: 'Profesionalisme',
      description: 'Dikelola oleh tim yang kompeten dan berpengalaman di bidangnya untuk memastikan efisiensi dan efektivitas pengelolaan dana ZIS.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <div className="relative bg-secondary">
          <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32 relative">
            <Button variant="outline" size="icon" className="absolute top-4 left-4 sm:top-8 sm:left-8 bg-background/50" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Kembali</span>
            </Button>
             <div className="absolute inset-0 -z-10">
                <Image
                    src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2232&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Handshake over documents"
                    fill
                    className="object-cover"
                    data-ai-hint="business agreement"
                />
                 <div className="absolute inset-0 bg-black/50" />
            </div>
            <div className="mx-auto max-w-3xl text-center text-white">
                <h1 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl">Tata Kelola & Kepatuhan Syariah</h1>
                <p className="mt-4 text-lg text-background/80">
                Menjaga amanah adalah prioritas utama kami. Kami berkomitmen pada prinsip-prinsip Good Corporate Governance (GCG) dan kepatuhan syariah dalam setiap aspek operasional.
                </p>
            </div>
          </div>
        </div>

        <div className="container px-4 md:px-6 py-16">
            <div className="mx-auto grid max-w-5xl gap-10 sm:grid-cols-1 md:grid-cols-3">
                {principles.map((principle) => (
                <div key={principle.title} className="flex flex-col items-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <principle.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold font-headline">{principle.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2">{principle.description}</p>
                </div>
                ))}
            </div>
            <div className="text-center mt-16">
                <p className="text-muted-foreground">Lihat laporan tahunan kami untuk informasi lebih detail.</p>
                <Button variant="outline" className="mt-4" disabled>
                Laporan Tahunan 2023 (Segera Hadir)
                </Button>
            </div>
        </div>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 SIMZAKAT Digital. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="/program" className="text-xs hover:underline underline-offset-4">
            Program
          </Link>
          <Link href="/berita" className="text-xs hover:underline underline-offset-4">
            Berita
          </Link>
           <Link href="/about" className="text-xs hover:underline underline-offset-4">
            Tentang Kami
          </Link>
        </nav>
      </footer>
    </div>
  );
}
