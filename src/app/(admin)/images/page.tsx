'use client';

import { useState, useRef, useEffect } from 'react';
import { doc } from 'firebase/firestore';
import { useFirestore, useDoc, useMemoFirebase, setDocumentNonBlocking } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { imageSlots } from '@/lib/image-config';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Save } from 'lucide-react';
import Image from 'next/image';
import { FileInput } from '@/components/ui/file-input';

type ImageUrlData = {
  imageUrl: string;
};

function ImageSlotManager({ id, label, description, defaultUrl }: (typeof imageSlots)[0]) {
  const firestore = useFirestore();
  const { toast } = useToast();
  
  const docRef = useMemoFirebase(() => firestore ? doc(firestore, 'site_settings', `image_${id}`) : null, [firestore, id]);
  const { data, isLoading } = useDoc<ImageUrlData>(docRef);
  
  const [currentUrl, setCurrentUrl] = useState('');
  const [newImageDataUri, setNewImageDataUri] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    const initialUrl = data?.imageUrl || defaultUrl;
    setCurrentUrl(initialUrl);
  }, [data, defaultUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewImageDataUri(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (!docRef || !newImageDataUri) return;
    
    setDocumentNonBlocking(docRef, { imageUrl: newImageDataUri }, { merge: true });
    
    toast({
      title: 'Gambar Disimpan',
      description: `Gambar untuk "${label}" telah diperbarui. Mungkin perlu beberapa saat hingga perubahan terlihat.`,
    });
    // Optimistically update the current URL
    setCurrentUrl(newImageDataUri);
    setNewImageDataUri(null);
    setSelectedFile(null);
  };

  const effectiveUrl = newImageDataUri || currentUrl || defaultUrl;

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
          <Label htmlFor={`file-${id}`}>Unggah Gambar Baru (JPG/PNG)</Label>
          <FileInput 
            id={`file-${id}`}
            onChange={handleFileChange}
            accept="image/jpeg, image/png"
            fileName={selectedFile?.name}
            description="JPG, PNG"
            disabled={isLoading}
          />
        </div>
        <Button onClick={handleSave} disabled={isLoading || !newImageDataUri}>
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
            Ubah gambar yang ditampilkan di berbagai halaman situs publik dengan mengunggah file JPG atau PNG baru.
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
