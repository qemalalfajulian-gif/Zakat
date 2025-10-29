'use client';

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CheckCircle, Target } from "lucide-react";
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
  
  const values = [
    { title: 'Amanah', description: 'Menjaga setiap kepercayaan yang diberikan dengan integritas dan tanggung jawab penuh.' },
    { title: 'Profesional', description: 'Mengelola dana dan program dengan standar tertinggi untuk hasil yang optimal.' },
    { title: 'Transparan', description: 'Menyediakan laporan yang jelas dan mudah diakses mengenai alur dana dan dampak program.' },
    { title: 'Inovatif', description: 'Terus berinovasi dalam teknologi dan metode untuk meningkatkan efektivitas penyaluran.' },
    { title: 'Berdampak', description: 'Fokus pada program-program berkelanjutan yang menciptakan perubahan nyata dan jangka panjang.' },
  ];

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
                 <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 flex-shrink-0">
                      <Target className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold font-headline">Visi Kami</h2>
                      <p className="text-muted-foreground mt-1">
                        Menjadi platform pengelolaan zakat digital terdepan yang amanah, profesional, dan memberikan dampak maksimal bagi pemberdayaan umat.
                      </p>
                    </div>
                  </div>
                   <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 flex-shrink-0">
                      <CheckCircle className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold font-headline">Misi Kami</h2>
                       <ul className="list-disc list-inside space-y-2 text-muted-foreground mt-2">
                        <li>Menyediakan sistem yang mudah, cepat, dan aman bagi muzakki untuk menunaikan kewajiban ZIS.</li>
                        <li>Melakukan verifikasi dan pendataan mustahik secara cermat untuk memastikan bantuan tepat sasaran.</li>
                        <li>Menjamin transparansi penuh dalam setiap alur transaksi, mulai dari penerimaan hingga penyaluran.</li>
                        <li>Mengimplementasikan program-program pemberdayaan yang efektif untuk meningkatkan kesejahteraan mustahik.</li>
                      </ul>
                    </div>
                  </div>
                </div>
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
             <div className="mt-24">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">Nilai-Nilai Kami</h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                  Prinsip yang menjadi pedoman kami dalam setiap langkah untuk menjaga amanah Anda.
                </p>
              </div>
              <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {values.map((value, i) => (
                  <div key={i} className="text-center p-6 border rounded-lg bg-card animate-in fade-in-0 zoom-in-95 duration-500" style={{ animationDelay: `${i * 100}ms`}}>
                    <h3 className="text-xl font-bold font-headline text-primary">{value.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
                  </div>
                ))}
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
