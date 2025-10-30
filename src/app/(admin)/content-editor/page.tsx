
'use client';

import { useState, useEffect } from 'react';
import { doc } from 'firebase/firestore';
import { useFirestore, useDoc, useMemoFirebase, setDocumentNonBlocking } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { Save, FileEdit } from 'lucide-react';
import { contentConfig, getDefaultContent } from '@/lib/content-config';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';


const pageId = 'home'; // For now, we only edit the 'home' page

export default function ContentEditorPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  
  const docRef = useMemoFirebase(() => firestore ? doc(firestore, 'site_settings', `content_${pageId}`) : null, [firestore]);
  const { data: firestoreData, isLoading } = useDoc<any>(docRef);
  
  const [content, setContent] = useState<any>(() => getDefaultContent(pageId));
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (firestoreData) {
      // Merge firestore data with defaults to ensure new fields are present
      const defaultContent = getDefaultContent(pageId);
      const mergedContent = { ...defaultContent };
      for (const sectionId in defaultContent) {
          if (firestoreData[sectionId]) {
              mergedContent[sectionId] = { ...defaultContent[sectionId], ...firestoreData[sectionId] };
          }
      }
      setContent(mergedContent);
    }
  }, [firestoreData]);

  const handleInputChange = (sectionId: string, valueId: string, value: string) => {
    setContent((prev: any) => ({
        ...prev,
        [sectionId]: {
            ...prev[sectionId],
            [valueId]: value
        }
    }));
  };
  
  const handleSave = async () => {
    if (!docRef) return;
    setIsSaving(true);
    try {
        await setDocumentNonBlocking(docRef, content, { merge: true });
        toast({
        title: 'Konten Disimpan',
        description: `Konten untuk Halaman Beranda telah diperbarui.`,
        });
    } catch(e: any) {
        toast({
            variant: "destructive",
            title: "Gagal Menyimpan",
            description: e.message,
        })
    } finally {
        setIsSaving(false);
    }
  };
  
  const pageConfig = contentConfig.find(p => p.id === pageId);

  if (isLoading || !pageConfig) {
      return (
          <div className="space-y-6">
              <Skeleton className="w-1/2 h-8" />
              <Skeleton className="w-3/4 h-6" />
              <div className="space-y-4">
                <Skeleton className="w-full h-24" />
                <Skeleton className="w-full h-40" />
                <Skeleton className="w-full h-64" />
              </div>
          </div>
      )
  }

  return (
    <div className="flex flex-col gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <FileEdit />
            Editor Konten Situs Publik
          </CardTitle>
          <CardDescription>
            Ubah teks dan konten yang ditampilkan di halaman publik Anda. Saat ini hanya tersedia untuk Halaman Beranda.
          </CardDescription>
        </CardHeader>
      </Card>
      
       <Tabs defaultValue={pageConfig.sections[0].id} className="w-full">
            <ScrollArea className="w-full whitespace-nowrap rounded-lg">
                <TabsList>
                    {pageConfig.sections.map(section => (
                        <TabsTrigger key={section.id} value={section.id}>
                            {section.title}
                        </TabsTrigger>
                    ))}
                </TabsList>
                <ScrollBar orientation="horizontal" />
            </ScrollArea>
            
            <div className="mt-6">
                {pageConfig.sections.map(section => (
                    <TabsContent key={section.id} value={section.id}>
                        <Card>
                            <CardHeader>
                                <CardTitle>{section.title}</CardTitle>
                                <CardDescription>{section.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {section.values.map(valueItem => (
                                    <div key={valueItem.id} className="space-y-2">
                                        <Label htmlFor={`${section.id}-${valueItem.id}`}>{valueItem.label}</Label>
                                        {valueItem.type === 'string' ? (
                                            <Input 
                                                id={`${section.id}-${valueItem.id}`}
                                                value={content[section.id]?.[valueItem.id] || ''}
                                                onChange={(e) => handleInputChange(section.id, valueItem.id, e.target.value)}
                                            />
                                        ) : (
                                            <Textarea 
                                                id={`${section.id}-${valueItem.id}`}
                                                value={content[section.id]?.[valueItem.id] || ''}
                                                onChange={(e) => handleInputChange(section.id, valueItem.id, e.target.value)}
                                                rows={4}
                                            />
                                        )}
                                        {valueItem.description && <p className="text-xs text-muted-foreground">{valueItem.description}</p>}
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </TabsContent>
                ))}
            </div>
        </Tabs>


      <div className="sticky bottom-0 bg-background/80 backdrop-blur-sm p-4 border-t -mx-8 -mb-8">
        <div className="container mx-auto flex justify-end">
             <Button onClick={handleSave} disabled={isSaving}>
              <Save className="mr-2 h-4 w-4" />
              {isSaving ? 'Menyimpan...' : 'Simpan Semua Perubahan'}
            </Button>
        </div>
      </div>

    </div>
  );
}

    