'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Calculator, QrCode, MessageCircleQuestion, ArrowLeft } from 'lucide-react';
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

const ServiceSection = ({ icon, title, description, actionText, href, imageId, imageHint, isReversed = false }) => {
    const { imageUrl, isLoading } = usePublicImage(imageId);
    const Icon = icon;

    return (
        <div className="grid md:grid-cols-2 items-center gap-8 md:gap-12">
            <div className={`aspect-h-3 aspect-w-4 rounded-xl overflow-hidden shadow-lg relative ${isReversed ? 'md:order-last' : ''}`}>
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
            <div className="flex flex-col items-start text-left">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-6">
                    <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold font-headline">{title}</h3>
                <p className="text-base text-muted-foreground mt-2 flex-grow">{description}</p>
                <Button variant="link" asChild className="mt-6 p-0">
                    <Link href={href}>{actionText}</Link>
                </Button>
            </div>
        </div>
    );
};


export default function LayananPage() {
  const router = useRouter();

  const services = [
    {
      icon: Calculator,
      title: 'Kalkulator Zakat',
      description: 'Hitung kewajiban zakat maal Anda dengan mudah dan akurat menggunakan kalkulator interaktif kami. Memastikan Anda menunaikan zakat sesuai dengan nishab dan haulnya.',
      actionText: 'Gunakan Kalkulator',
      href: '#',
      imageId: 'layanan-kalkulator',
      imageHint: 'calculator finances',
    },
    {
      icon: QrCode,
      title: 'Pembayaran Zakat Digital',
      description: 'Tunaikan zakat, infaq, dan sedekah Anda kapan saja dan di mana saja melalui berbagai metode pembayaran digital yang cepat, aman, dan tercatat.',
      actionText: 'Tunaikan Zakat Sekarang',
      href: '/',
      imageId: 'layanan-pembayaran',
      imageHint: 'phone payment',
    },
    {
      icon: MessageCircleQuestion,
      title: 'Konsultasi Zakat',
      description: 'Memiliki pertanyaan seputar zakat? Tim ahli kami siap membantu memberikan penjelasan dan panduan sesuai dengan kaidah syariah.',
      actionText: 'Hubungi Kami',
      href: '/kolaborasi',
      imageId: 'layanan-konsultasi',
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
              <ServiceSection 
                key={service.title}
                {...service}
                isReversed={index % 2 === 1}
              />
            ))}
          </div>
        </div>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} SIMZAKAT Digital. All rights reserved.</p>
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
