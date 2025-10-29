'use client';

import { BookOpen, Stethoscope, Briefcase, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function ProgramPage() {
  const router = useRouter();

  const programs = [
    {
      icon: BookOpen,
      title: 'Program Pendidikan Cerdas',
      description: 'Kami memberikan beasiswa penuh, bantuan perlengkapan sekolah, dan program bimbingan belajar intensif untuk anak-anak dari keluarga kurang mampu. Tujuannya adalah untuk memutus mata rantai kemiskinan melalui pendidikan yang berkualitas.',
      imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      imageHint: 'students graduation',
    },
    {
      icon: Stethoscope,
      title: 'Program Sehat Sejahtera',
      description: 'Menyediakan akses pengobatan gratis di klinik mitra, layanan ambulans darurat 24 jam, serta program penyuluhan kesehatan preventif bagi masyarakat dhuafa untuk menciptakan generasi yang sehat dan produktif.',
      imageUrl: 'https://images.unsplash.com/photo-1532938912279-503d0d399182?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      imageHint: 'doctor patient',
    },
    {
      icon: Briefcase,
      title: 'Program Ekonomi Mandiri',
      description: 'Memberikan bantuan modal usaha tanpa bunga, pelatihan keterampilan wirausaha, dan pendampingan bisnis secara berkelanjutan untuk menciptakan kemandirian ekonomi bagi mustahik dan keluarganya.',
      imageUrl: 'https://images.unsplash.com/photo-1556740738-b6a63e2775df?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      imageHint: 'small business owner',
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
          <div className="mx-auto mt-16 grid max-w-6xl gap-8 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => (
              <Card key={program.title} className="flex flex-col overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
                <CardHeader className="p-0">
                  <div className="aspect-h-2 aspect-w-3">
                    <Image
                      src={program.imageUrl}
                      alt={program.title}
                      fill
                      className="object-cover"
                      data-ai-hint={program.imageHint}
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <program.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl font-bold font-headline">{program.title}</CardTitle>
                  </div>
                  <CardDescription className="text-sm text-muted-foreground flex-grow">{program.description}</CardDescription>
                </CardContent>
              </Card>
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
