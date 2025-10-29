'use client';

import { BookOpen, Stethoscope, Briefcase, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export default function ProgramPage() {
  const router = useRouter();

  const programs = [
    {
      icon: BookOpen,
      title: 'Program Pendidikan Cerdas',
      description: 'Kami memberikan beasiswa penuh, bantuan perlengkapan sekolah, dan program bimbingan belajar intensif untuk anak-anak dari keluarga kurang mampu. Tujuannya adalah untuk memutus mata rantai kemiskinan melalui pendidikan yang berkualitas.',
    },
    {
      icon: Stethoscope,
      title: 'Program Sehat Sejahtera',
      description: 'Menyediakan akses pengobatan gratis di klinik mitra, layanan ambulans darurat 24 jam, serta program penyuluhan kesehatan preventif bagi masyarakat dhuafa untuk menciptakan generasi yang sehat dan produktif.',
    },
    {
      icon: Briefcase,
      title: 'Program Ekonomi Mandiri',
      description: 'Memberikan bantuan modal usaha tanpa bunga, pelatihan keterampilan wirausaha, dan pendampingan bisnis secara berkelanjutan untuk menciptakan kemandirian ekonomi bagi mustahik dan keluarganya.',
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
            <h1 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl">Program Unggulan Kami</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Dana zakat, infaq, dan sedekah yang Anda amanahkan kami salurkan melalui program-program yang berdampak luas dan berkelanjutan bagi para mustahik.
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => (
              <div key={program.title} className="grid gap-4 p-6 rounded-lg border hover:bg-card hover:shadow-lg transition-all animate-in fade-in-0 zoom-in-95 duration-300">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <program.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold font-headline">{program.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 SIMZAKAT Digital. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="/tata-kelola" className="text-xs hover:underline underline-offset-4">
            Tata Kelola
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
