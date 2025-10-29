'use client';

import { useState } from 'react';
import { doc } from 'firebase/firestore';
import { useFirestore, useDoc, useMemoFirebase, setDocumentNonBlocking } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { imageSlots } from '@/lib/image-config';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Save } from 'lucide-react';
import Image from 'next/image';

type ImageUrlData = {
  imageUrl: string;
};

function ImageSlotManager({ id, label, description, defaultUrl }: (typeof imageSlots)[0]) {
  const firestore = useFirestore();
  const { toast } = useToast();
  
  const docRef = useMemoFirebase(() => firestore ? doc(firestore, 'site_settings', `image_${id}`) : null, [firestore, id]);
  const { data, isLoading } = useDoc<ImageUrlData>(docRef);
  
  const [currentUrl, setCurrentUrl] = useState('');
  const [newUrl, setNewUrl] = useState('');

  useState(() => {
    if (data) {
      setCurrentUrl(data.imageUrl);
      setNewUrl(data.imageUrl);
    } else {
      setCurrentUrl(defaultUrl);
      setNewUrl(defaultUrl);
    }
  }, [data, defaultUrl]);

  const handleSave = () => {
    if (!docRef) return;
    setDocumentNonBlocking(docRef, { imageUrl: newUrl }, { merge: true });
    toast({
      title: 'Gambar Disimpan',
      description: `URL gambar untuk "${label}" telah diperbarui.`,
    });
  };

  const effectiveUrl = currentUrl || defaultUrl;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-lg">{label}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading ? (
          <Skeleton className="w-full h-40 rounded-md" />
        ) : (
          <div className="w-full aspect-video relative rounded-md overflow-hidden border">
            <Image src={effectiveUrl} alt={`Preview for ${label}`} fill className="object-cover" />
          </div>
        )}
        <div className="space-y-2">
          <Label htmlFor={`url-${id}`}>URL Gambar Baru</Label>
          <Input
            id={`url-${id}`}
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            placeholder="https://images.unsplash.com/..."
            disabled={isLoading}
          />
        </div>
        <Button onClick={handleSave} disabled={isLoading || newUrl === currentUrl}>
          <Save className="mr-2 h-4 w-4" />
          Simpan
        </Button>
      </CardContent>
    </Card>
  );
}


export default function ImagesPage() {
  return (
    <div className="flex flex-col gap-8">
       <Card className='bg-secondary'>
        <CardHeader>
          <CardTitle className="font-headline">Manajemen Gambar Situs Publik</CardTitle>
          <CardDescription>
            Ubah gambar yang ditampilkan di berbagai halaman situs publik dengan menyediakan URL gambar baru. 
            Anda bisa mendapatkan URL dari situs seperti <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className='underline text-primary'>Unsplash</a> dengan mengklik kanan gambar dan memilih "Copy Image Address".
          </CardDescription>
        </CardHeader>
      </Card>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {imageSlots.map((slot) => (
          <ImageSlotManager key={slot.id} {...slot} />
        ))}
      </div>
    </div>
  );
}
