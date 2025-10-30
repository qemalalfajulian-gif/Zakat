'use client';

import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, Stethoscope, Briefcase, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { doc } from 'firebase/firestore';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { Skeleton } from '@/components/ui/skeleton';
import { imageSlots } from '@/lib/image-config';

// Helper function to get image URL
const usePublicImage = (imageId: string) => {
  const firestore = useFirestore();
  const docRef = useMemoFirebase(() => firestore ? doc(firestore, 'site_settings', `image_${imageId}`) : null, [firestore, imageId]);
  const { data, isLoading } = useDoc<{ imageUrl: string }>(docRef);
  const defaultUrl = imageSlots.find(slot => slot.id === imageId)?.defaultUrl || '';
  return { imageUrl: data?.imageUrl || defaultUrl, isLoading };
};

const ProgramCard = ({ icon, title, description, imageId, imageHint }) => {
    const { imageUrl, isLoading } = usePublicImage(imageId);
    const Icon = icon;
    return (
        <Card className="flex flex-col overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
            <CardHeader className="p-0">
                <div className="aspect-h-2 aspect-w-3 relative">
                    {isLoading ? <Skeleton className='h-full w-full' /> : (
                        <Image
                            src={imageUrl}
                            alt={title}
                            fill
                            className="object-cover"
                            data-ai-hint={imageHint}
                        />
                    )}
                </div>
            </CardHeader>
            <CardContent className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-4 mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                        <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl font-bold font-headline">{title}</CardTitle>
                </div>
                <CardDescription className="text-sm text-muted-foreground flex-grow">{description}</CardDescription>
            </CardContent>
        </Card>
    );
}

export default function ProgramPage() {
  const router = useRouter();

  const programs = [
    {
      icon: BookOpen,
      title: 'Program Pendidikan Cerdas',
      description: 'Kami memberikan beasiswa penuh, bantuan perlengkapan sekolah, dan program bimbingan belajar intensif untuk anak-anak dari keluarga kurang mampu. Tujuannya adalah untuk memutus mata rantai kemiskinan melalui pendidikan yang berkualitas.',
      imageId: 'program-pendidikan',
      imageHint: 'students graduation',
    },
    {
      icon: Stethoscope,
      title: 'Program Sehat Sejahtera',
      description: 'Menyediakan akses pengobatan gratis di klinik mitra, layanan ambulans darurat 24 jam, serta program penyuluhan kesehatan preventif bagi masyarakat dhuafa untuk menciptakan generasi yang sehat dan produktif.',
      imageId: 'program-kesehatan',
      imageHint: 'doctor patient',
    },
    {
      icon: Briefcase,
      title: 'Program Ekonomi Mandiri',
      description: 'Memberikan bantuan modal usaha tanpa bunga, pelatihan keterampilan wirausaha, dan pendampingan bisnis secara berkelanjutan untuk menciptakan kemandirian ekonomi bagi mustahik dan keluarganya.',
      imageId: 'program-ekonomi',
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
            {programs.map((program, i) => (
              <ProgramCard
                key={program.title}
                icon={program.icon}
                title={program.title}
                description={program.description}
                imageId={program.imageId}
                imageHint={program.imageHint}
              />
            ))}
          </div>
        </div>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} SIMZAKAT Digital. All rights reserved.</p>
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
