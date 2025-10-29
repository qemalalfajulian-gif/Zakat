'use client';

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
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

export default function AboutPage() {
  const router = useRouter();
  const { imageUrl, isLoading } = usePublicImage('about-main');

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32 relative">
           <Button variant="outline" size="icon" className="absolute top-4 left-4 sm:top-8 sm:left-8" onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4" />
              <span className="sr-only">Kembali</span>
           </Button>
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl">Tentang SIMZAKAT Digital</h1>
              <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
                Menjembatani kedermawanan Anda dengan mereka yang membutuhkan melalui teknologi yang amanah, transparan, dan efisien.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground">
                  SIMZAKAT Digital adalah sebuah platform inovatif yang dirancang untuk merevolusi cara pengelolaan dan penyaluran dana zakat, infaq, dan sedekah (ZIS). Kami hadir untuk menjembatani antara kedermawanan para muzakki (pemberi zakat) dengan kebutuhan para mustahik (penerima zakat) secara transparan, akuntabel, dan efisien.
                </p>
                <h2 className="text-2xl font-bold font-headline">Visi Kami</h2>
                <p className="text-muted-foreground">
                  Menjadi platform pengelolaan zakat digital terdepan yang amanah, profesional, dan memberikan dampak maksimal bagi pemberdayaan umat.
                </p>
                <h2 className="text-2xl font-bold font-headline">Misi Kami</h2>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Menyediakan sistem yang mudah digunakan bagi muzakki untuk menunaikan kewajiban zakatnya.</li>
                  <li>Melakukan verifikasi dan pendataan mustahik secara cermat untuk memastikan bantuan tepat sasaran.</li>
                  <li>Menjamin transparansi penuh dalam setiap alur transaksi, mulai dari penerimaan hingga penyaluran.</li>
                  <li>Mengimplementasikan program-program pemberdayaan yang efektif untuk meningkatkan kesejahteraan mustahik.</li>
                </ul>
              </div>
              <div className="aspect-w-4 aspect-h-3 rounded-xl overflow-hidden shadow-xl">
                 {isLoading ? <Skeleton className='h-full w-full' /> : (
                    <Image
                        src={imageUrl}
                        alt="Team collaboration"
                        width={800}
                        height={600}
                        className="object-cover"
                        data-ai-hint="team discussion"
                    />
                 )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 SIMZAKAT Digital. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="/program" className="text-xs hover:underline underline-offset-4">
            Program
          </Link>
          <Link href="/layanan" className="text-xs hover:underline underline-offset-4">
            Layanan
          </Link>
          <Link href="/kolaborasi" className="text-xs hover:underline underline-offset-4">
            Kolaborasi
          </Link>
        </nav>
      </footer>
    </div>
  )
}
