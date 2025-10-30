'use client';

import { Users, Building, GraduationCap, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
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

export default function KolaborasiPage() {
  const router = useRouter();
  const { imageUrl, isLoading } = usePublicImage('kolaborasi-hero');

  const collaborationTypes = [
    {
      icon: Users,
      title: 'Individu & Komunitas',
      description: 'Jadilah relawan, galang dana untuk program spesifik, atau sebarkan informasi tentang pentingnya zakat. Setiap kontribusi Anda sangat berarti.',
    },
    {
      icon: Building,
      title: 'Perusahaan (CSR)',
      description: 'Salurkan dana CSR Anda melalui program-program kami yang terukur dan berdampak. Tingkatkan citra positif perusahaan sambil membantu sesama.',
    },
    {
      icon: GraduationCap,
      title: 'Institusi Pendidikan & Media',
      description: 'Bekerja sama dalam program edukasi, penelitian, atau liputan media untuk meningkatkan literasi zakat di masyarakat.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <div className="relative">
            <div className="absolute inset-0 -z-10 h-[50vh]">
                {isLoading ? <Skeleton className='h-full w-full' /> : (
                  <Image
                      src={imageUrl}
                      alt="Volunteers working together"
                      fill
                      className="object-cover"
                      data-ai-hint="volunteers community"
                  />
                )}
                <div className="absolute inset-0 bg-black/60" />
            </div>
            <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32 relative text-center">
                 <Button variant="outline" size="icon" className="absolute top-4 left-4 sm:top-8 sm:left-8 bg-background/50" onClick={() => router.back()}>
                    <ArrowLeft className="h-4 w-4" />
                    <span className="sr-only">Kembali</span>
                </Button>
                <div className="mx-auto max-w-3xl text-white">
                    <h1 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl">Mari Berkolaborasi dalam Kebaikan</h1>
                    <p className="mt-4 text-lg text-background/80">
                    Kami percaya kekuatan terbesar datang dari kebersamaan. SIMZAKAT Digital membuka pintu seluas-luasnya bagi berbagai pihak untuk bersinergi dan memperluas jangkauan manfaat.
                    </p>
                </div>
            </div>
        </div>

        <div className="py-16 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                 <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">Bentuk Kolaborasi</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        Kebaikan dapat diwujudkan dalam berbagai bentuk. Temukan cara Anda untuk berkontribusi.
                    </p>
                </div>
                <div className="mx-auto mt-8 grid max-w-5xl gap-8 sm:grid-cols-1 md:grid-cols-3">
                    {collaborationTypes.map((type) => (
                    <div key={type.title} className="flex flex-col items-center text-center p-6 rounded-lg border bg-card hover:shadow-lg transition-shadow">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                        <type.icon className="h-8 w-8 text-primary" />
                        </div>
                        <h3 className="text-lg font-bold font-headline">{type.title}</h3>
                        <p className="text-sm text-muted-foreground mt-2">{type.description}</p>
                    </div>
                    ))}
                </div>
                <div className="mx-auto mt-16 max-w-3xl text-center p-8 bg-secondary rounded-lg">
                    <h2 className="text-2xl font-bold font-headline">Siap Menjadi Bagian dari Perubahan?</h2>
                    <p className="mt-2 text-muted-foreground">Hubungi tim kemitraan kami untuk mendiskusikan ide dan peluang kolaborasi lebih lanjut.</p>
                    <Button size="lg" className="mt-6" asChild>
                        <a href="mailto:kemitraan@simzakat.com">Email: kemitraan@simzakat.com</a>
                    </Button>
                </div>
            </div>
        </div>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} SIMZAKAT Digital. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="/layanan" className="text-xs hover:underline underline-offset-4">
            Layanan
          </Link>
          <Link href="/program" className="text-xs hover:underline underline-offset-4">
            Program
          </Link>
           <Link href="/csr" className="text-xs hover:underline underline-offset-4">
            CSR
          </Link>
        </nav>
      </footer>
    </div>
  );
}
