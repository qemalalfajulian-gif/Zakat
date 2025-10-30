'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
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

const NewsItem = ({ title, category, date, imageId, imageHint, excerpt }) => {
    const { imageUrl, isLoading } = usePublicImage(imageId);

    return (
        <div className="grid md:grid-cols-5 gap-6 items-start">
            <div className="md:col-span-2 rounded-lg overflow-hidden relative aspect-w-4 aspect-h-3">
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
            <div className="md:col-span-3">
                <p className="text-sm text-primary font-semibold">{category}</p>
                <p className="text-xs text-muted-foreground mt-1 mb-2">{date}</p>
                <h2 className="text-xl font-bold font-headline hover:text-primary transition-colors">
                    <Link href="#">{title}</Link>
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">{excerpt}</p>
                <Button variant="link" asChild className="p-0 mt-2">
                    <Link href="#">Baca Selengkapnya</Link>
                </Button>
            </div>
        </div>
    );
};


export default function BeritaPage() {
  const router = useRouter();

  const newsItems = [
    {
      id: 1,
      title: 'Penyaluran Bantuan Pendidikan untuk 100 Anak Yatim di Desa Sukamaju',
      category: 'Program Pendidikan',
      date: '15 Juni 2024',
      imageId: 'berita-1',
      imageHint: 'children studying',
      excerpt: 'SIMZAKAT Digital berhasil menyalurkan paket bantuan pendidikan berupa seragam, buku, dan alat tulis kepada 100 anak yatim dan dhuafa...',
    },
    {
      id: 2,
      title: 'Kolaborasi dengan PT. Maju Jaya untuk Program Pemberdayaan Ekonomi UMKM',
      category: 'CSR & Kolaborasi',
      date: '10 Juni 2024',
      imageId: 'berita-2',
      imageHint: 'small business',
      excerpt: 'Sebuah langkah strategis diambil melalui kemitraan dengan PT. Maju Jaya untuk memberikan modal usaha dan pendampingan bagi 50 pelaku UMKM...',
    },
    {
      id: 3,
      title: 'Layanan Kesehatan Gratis Berhasil Melayani Lebih dari 500 Warga',
      category: 'Program Kesehatan',
      date: '05 Juni 2024',
      imageId: 'berita-3',
      imageHint: 'medical checkup',
      excerpt: 'Program pemeriksaan kesehatan dan pengobatan gratis yang diadakan di 3 lokasi berbeda mendapatkan antusiasme tinggi dari masyarakat...',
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
            <h1 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl">Berita & Kegiatan</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Ikuti perkembangan terbaru, kisah inspiratif, dan laporan transparan dari setiap kegiatan dan program yang kami jalankan.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-5xl gap-12">
            {newsItems.map((item) => (
              <NewsItem key={item.id} {...item} />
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
          <Link href="/kolaborasi" className="text-xs hover:underline underline-offset-4">
            Kolaborasi
          </Link>
        </nav>
      </footer>
    </div>
  );
}
