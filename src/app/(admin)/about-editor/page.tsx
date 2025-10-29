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
import { Save } from 'lucide-react';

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
    visionMissionTitle: 'Visi & Misi Kami',
    visionMissionText: `**Visi:** Menjadi platform pengelolaan zakat digital terdepan yang amanah, profesional, dan memberikan dampak maksimal bagi pemberdayaan umat.\n\n**Misi:**\n- Menyediakan sistem yang mudah, cepat, dan aman bagi muzakki untuk menunaikan kewajiban ZIS.\n- Melakukan verifikasi dan pendataan mustahik secara cermat untuk memastikan bantuan tepat sasaran.\n- Menjamin transparansi penuh dalam setiap alur transaksi, mulai dari penerimaan hingga penyaluran.\n- Mengimplementasikan program-program pemberdayaan yang efektif untuk meningkatkan kesejahteraan mustahik.`,
    valuesTitle: 'Nilai-Nilai Kami',
    valuesDescription: 'Prinsip yang menjadi pedoman kami dalam setiap langkah untuk menjaga amanah Anda.',
    values: defaultValues,
};


type AboutContentData = typeof defaultContent;

export default function AboutEditorPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  
  const docRef = useMemoFirebase(() => firestore ? doc(firestore, 'site_settings', 'about_content') : null, [firestore]);
  const { data: firestoreData, isLoading } = useDoc<AboutContentData>(docRef);
  
  const [content, setContent] = useState<AboutContentData>(defaultContent);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (firestoreData) {
      setContent(firestoreData);
    }
  }, [firestoreData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setContent(prev => ({ ...prev, [name]: value }));
  };
  
  const handleValueChange = (index: number, field: 'title' | 'description', value: string) => {
    const newValues = [...content.values];
    newValues[index][field] = value;
    setContent(prev => ({...prev, values: newValues}));
  };

  const handleSave = async () => {
    if (!docRef) return;
    setIsSaving(true);
    try {
        await setDocumentNonBlocking(docRef, content, { merge: true });
        toast({
        title: 'Konten Disimpan',
        description: `Konten halaman "Tentang Kami" telah diperbarui.`,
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

  if (isLoading) {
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
          <CardTitle className="font-headline">Editor Halaman "Tentang Kami"</CardTitle>
          <CardDescription>
            Ubah teks dan konten yang ditampilkan di halaman publik "Tentang Kami".
          </CardDescription>
        </CardHeader>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle>Bagian Utama</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="mainTitle">Judul Utama</Label>
                <Input id="mainTitle" name="mainTitle" value={content.mainTitle} onChange={handleInputChange} />
            </div>
             <div className="space-y-2">
                <Label htmlFor="mainDescription">Deskripsi Utama</Label>
                <Textarea id="mainDescription" name="mainDescription" value={content.mainDescription} onChange={handleInputChange} rows={3}/>
            </div>
        </CardContent>
      </Card>

       <Card>
        <CardHeader>
            <CardTitle>Visi & Misi</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="visionMissionText">Teks Visi & Misi</Label>
                <Textarea id="visionMissionText" name="visionMissionText" value={content.visionMissionText} onChange={handleInputChange} rows={10}/>
                 <p className="text-xs text-muted-foreground">Anda bisa menggunakan markdown untuk format tebal (`**teks**`).</p>
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle>Bagian Nilai-Nilai Kami</CardTitle>
             <CardDescription>
                Edit judul, deskripsi, dan 5 nilai utama yang ditampilkan.
            </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
             <div className="space-y-2">
                <Label htmlFor="valuesTitle">Judul Bagian Nilai</Label>
                <Input id="valuesTitle" name="valuesTitle" value={content.valuesTitle} onChange={handleInputChange} />
            </div>
             <div className="space-y-2">
                <Label htmlFor="valuesDescription">Deskripsi Bagian Nilai</Label>
                <Input id="valuesDescription" name="valuesDescription" value={content.valuesDescription} onChange={handleInputChange} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t">
                {content.values.map((valueItem, index) => (
                    <div key={index} className="p-4 border rounded-lg space-y-4 bg-muted/20">
                         <div className="space-y-2">
                            <Label htmlFor={`value-title-${index}`}>Judul Nilai Ke-{index + 1}</Label>
                            <Input id={`value-title-${index}`} value={valueItem.title} onChange={(e) => handleValueChange(index, 'title', e.target.value)} />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor={`value-desc-${index}`}>Deskripsi Nilai Ke-{index + 1}</Label>
                            <Textarea id={`value-desc-${index}`} value={valueItem.description} onChange={(e) => handleValueChange(index, 'description', e.target.value)} rows={3} />
                        </div>
                    </div>
                ))}
            </div>
        </CardContent>
      </Card>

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
