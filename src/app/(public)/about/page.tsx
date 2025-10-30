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

// Helper to get a specific image URL
const usePublicImage = (imageId: string) => {
  const firestore = useFirestore();
  const docRef = useMemoFirebase(() => firestore ? doc(firestore, 'site_settings', `image_${imageId}`) : null, [firestore, imageId]);
  const { data, isLoading } = useDoc<{ imageUrl: string }>(docRef);
  const defaultUrl = imageSlots.find(slot => slot.id === imageId)?.defaultUrl || '';
  return { imageUrl: data?.imageUrl || defaultUrl, isLoading };
};

const defaultValues = [
    { title: 'Amanah', description: 'Menjaga setiap kepercayaan yang diberikan dengan integritas dan tanggung jawab penuh.' },
    { title: 'Profesional', description: 'Mengelola dana dan program dengan standar tertinggi untuk hasil yang optimal.' },
    { title: 'Transparan', description: 'Menyediakan laporan yang jelas dan mudah diakses mengenai alur dana dan dampak program.' },
    { title: 'Inovatif', description: 'Terus berinovasi dalam teknologi dan metode untuk meningkatkan efektivitas penyaluran.' },
    { title: 'Berdampak', description: 'Fokus pada program-program berkelanjutan yang menciptakan perubahan nyata dan jangka panjang.' },
];

const defaultContent = {
    mainTitle: 'Tentang SIMZAKAT Digital',
    mainDescription: 'Menjembatani kedermawanan Anda dengan mereka yang membutuhkan melalui teknologi yang amanah, transparan, dan efisien.',
    visionMissionText: 'SIMZAKAT Digital adalah sebuah platform inovatif yang dirancang untuk merevolusi cara pengelolaan dan penyaluran dana zakat, infaq, dan sedekah (ZIS). Kami hadir untuk menjembatani antara kedermawanan para muzakki (pemberi zakat) dengan kebutuhan para mustahik (penerima zakat) secara transparan, akuntabel, dan efisien.\n\n**Visi Kami**\nMenjadi platform pengelolaan zakat digital terdepan yang amanah, profesional, dan memberikan dampak maksimal bagi pemberdayaan umat.\n\n**Misi Kami**\n* Menyediakan sistem yang mudah, cepat, dan aman bagi muzakki untuk menunaikan kewajiban ZIS.\n* Melakukan verifikasi dan pendataan mustahik secara cermat untuk memastikan bantuan tepat sasaran.\n* Menjamin transparansi penuh dalam setiap alur transaksi, mulai dari penerimaan hingga penyaluran.\n* Mengimplementasikan program-program pemberdayaan yang efektif untuk meningkatkan kesejahteraan mustahik.',
    valuesTitle: 'Nilai-Nilai Kami',
    valuesDescription: 'Prinsip yang menjadi pedoman kami dalam setiap langkah untuk menjaga amanah Anda.',
    values: defaultValues,
};


const SimpleMarkdown = ({ text }: { text: string }) => {
    const parts = text.split(/(\*\*.*?\*\*|\n)/g).filter(part => part);

    return (
        <>
            {parts.map((part, index) => {
                if (part.startsWith('**') && part.endsWith('**')) {
                    return <strong key={index} className="font-bold text-foreground">{part.slice(2, -2)}</strong>;
                }
                if (part === '\n') {
                    return <br key={index} />;
                }
                 if (part.startsWith('* ')) {
                    return <li key={index} className="ml-5 list-disc">{part.slice(2)}</li>;
                }
                return <span key={index}>{part}</span>;
            })}
        </>
    );
};


export default function AboutPage() {
  const router = useRouter();
  const firestore = useFirestore();
  
  const { imageUrl, isLoading: isImageLoading } = usePublicImage('about-main');
  const docRef = useMemoFirebase(() => firestore ? doc(firestore, 'site_settings', 'about_content') : null, [firestore]);
  const { data: contentData, isLoading: isContentLoading } = useDoc<typeof defaultContent>(docRef);
  
  const content = contentData || defaultContent;
  const isLoading = isImageLoading || isContentLoading;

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
              {isLoading ? <Skeleton className="h-12 w-3/4 mx-auto" /> : <h1 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl">{content.mainTitle}</h1>}
              {isLoading ? <Skeleton className="h-6 w-full max-w-3xl mx-auto mt-4" /> : <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">{content.mainDescription}</p>}
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 text-muted-foreground">
                {isLoading ? (
                    <div className="space-y-4">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                        <br />
                        <Skeleton className="h-6 w-1/2" />
                        <Skeleton className="h-4 w-full" />
                        <br />
                        <Skeleton className="h-6 w-1/2" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                    </div>
                ) : (
                    <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground">
                       <SimpleMarkdown text={content.visionMissionText} />
                    </div>
                )}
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
                 {isLoading ? <Skeleton className="h-10 w-1/2 mx-auto" /> : <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">{content.valuesTitle}</h2>}
                 {isLoading ? <Skeleton className="h-6 w-full max-w-2xl mx-auto mt-4" /> : <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">{content.valuesDescription}</p>}
              </div>
              <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {isLoading ? Array.from({length:5}).map((_,i) => (
                    <div key={i} className="text-center p-6 border rounded-lg bg-card space-y-2">
                        <Skeleton className="h-6 w-1/3 mx-auto" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                    </div>
                )) : content.values.map((value, i) => (
                  <div key={i} className="text-center p-6 border rounded-lg bg-card transition-all hover:shadow-lg hover:-translate-y-1">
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
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} SIMZAKAT Digital. All rights reserved.</p>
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
