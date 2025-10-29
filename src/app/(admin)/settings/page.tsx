'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth, useUser, useFirestore, useDoc, useMemoFirebase, setDocumentNonBlocking } from '@/firebase';
import { updateProfile, signOut } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { Upload, Trash2, AlertTriangle, Image as ImageIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { deleteAllData } from '@/lib/delete-all-data';
import { doc } from 'firebase/firestore';
import { FileInput } from '@/components/ui/file-input';


export default function SettingsPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();
  const router = useRouter();

  const [displayName, setDisplayName] = useState('');
  const [photoURL, setPhotoURL] = useState('');
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [qrisImageDataUri, setQrisImageDataUri] = useState('');
  const [isSavingQris, setIsSavingQris] = useState(false);
  const [qrisFile, setQrisFile] = useState<File | null>(null);

  // Firestore reference for QRIS image setting
  const qrisDocRef = useMemoFirebase(() => firestore ? doc(firestore, 'site_settings', 'qris_image') : null, [firestore]);
  const { data: qrisSetting, isLoading: isQrisLoading } = useDoc<{ qrisImageDataUri: string }>(qrisDocRef);

  useEffect(() => {
    if (user) {
      setDisplayName(user.displayName || '');
      setPhotoURL(user.photoURL || '');
    }
  }, [user]);

  useEffect(() => {
    if (qrisSetting) {
      setQrisImageDataUri(qrisSetting.qrisImageDataUri || '');
    }
  }, [qrisSetting]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPhotoURL(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleQrisFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
        setQrisFile(file);
        const reader = new FileReader();
        reader.onloadend = () => {
            setQrisImageDataUri(reader.result as string);
        };
        reader.readAsDataURL(file);
    } else {
        toast({
            variant: 'destructive',
            title: 'File tidak valid',
            description: 'Silakan pilih file dengan format JPG atau PNG.',
        });
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleSaveProfile = async () => {
    if (!user) return;

    setIsSavingProfile(true);
    try {
      await updateProfile(user, {
        displayName: displayName,
        photoURL: photoURL,
      });
      toast({
        title: 'Profil Diperbarui',
        description: 'Informasi profil Anda telah berhasil disimpan.',
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Gagal Menyimpan',
        description: error.message || 'Terjadi kesalahan saat menyimpan profil.',
      });
    } finally {
      setIsSavingProfile(false);
    }
  };
  
  const handleSaveQris = () => {
    if (!qrisDocRef || !qrisImageDataUri) {
        toast({
            variant: 'destructive',
            title: 'Gagal Menyimpan',
            description: 'Tidak ada gambar QRIS untuk disimpan.',
        });
        return;
    };
    setIsSavingQris(true);
    setDocumentNonBlocking(qrisDocRef, { qrisImageDataUri: qrisImageDataUri }, { merge: true });
    toast({
        title: 'Gambar QRIS Diperbarui',
        description: 'Gambar QRIS baru telah berhasil disimpan.',
    });
    setIsSavingQris(false);
    setQrisFile(null); // Clear the file input state
  }

  const handleDeleteAllData = async () => {
    if (!firestore) return;
    setIsDeleting(true);
    try {
        await deleteAllData(firestore);
        toast({
            title: 'Berhasil!',
            description: 'Semua data dari koleksi telah dihapus. Silakan refresh halaman.',
        });
    } catch (error: any) {
        toast({
            variant: 'destructive',
            title: 'Gagal Menghapus Data',
            description: error.message || 'Terjadi kesalahan saat menghapus data.',
        });
    } finally {
        setIsDeleting(false);
        setDeleteConfirmation('');
    }
  }


  if (isUserLoading) {
    return (
      <div className="flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <>
       <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*"
      />
      <div className="flex flex-col gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Pengaturan Profil</CardTitle>
            <CardDescription>Ubah nama tampilan dan foto profil Anda.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-6">
              <Avatar className="h-20 w-20">
                <AvatarImage src={photoURL} />
                <AvatarFallback>{displayName?.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
              <Button variant="outline" onClick={handleUploadClick}>
                <Upload className="mr-2 h-4 w-4" />
                Unggah Foto Baru
              </Button>
            </div>
            <div className="space-y-2">
              <Label htmlFor="displayName">Nama Tampilan</Label>
              <Input
                id="displayName"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Nama Anda"
              />
            </div>
             <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                value={user?.email || ''}
                disabled
              />
            </div>
            <Button onClick={handleSaveProfile} disabled={isSavingProfile}>
              {isSavingProfile ? 'Menyimpan...' : 'Simpan Perubahan'}
            </Button>
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <ImageIcon />
                    Pengaturan Situs
                </CardTitle>
                <CardDescription>Kelola gambar dan konten yang ditampilkan di situs publik.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Gambar QRIS</Label>
                  <FileInput
                    onChange={handleQrisFileChange}
                    accept="image/png, image/jpeg"
                    fileName={qrisFile?.name}
                    disabled={isQrisLoading || isSavingQris}
                    description="Pilih file JPG atau PNG untuk QRIS."
                  />
                </div>
                {qrisImageDataUri && (
                    <div className="space-y-2">
                        <Label>Pratinjau</Label>
                        <div className="flex justify-center rounded-lg border bg-muted/50 p-4">
                            <img src={qrisImageDataUri} alt="Preview QRIS" className="max-w-xs rounded-lg border p-1" />
                        </div>
                    </div>
                )}
                <Button onClick={handleSaveQris} disabled={isSavingQris || isQrisLoading || !qrisImageDataUri}>
                    {isSavingQris ? 'Menyimpan...' : 'Simpan Gambar QRIS'}
                </Button>
            </CardContent>
        </Card>

        <Card className="border-destructive">
             <CardHeader>
                <CardTitle className="font-headline text-destructive flex items-center gap-2">
                    <AlertTriangle />
                    Zona Berbahaya
                </CardTitle>
                <CardDescription>
                    Tindakan di bawah ini bersifat permanen dan tidak dapat diurungkan.
                </CardDescription>
             </CardHeader>
             <CardContent>
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Hapus Semua Data Firestore
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Apakah Anda benar-benar yakin?</AlertDialogTitle>
                            <AlertDialogDescription>
                                Tindakan ini akan menghapus **semua** data dari koleksi `muzakkis`, `mustahiks`, dan `zakat_transactions`. Tindakan ini tidak dapat dibatalkan.
                                <br/><br/>
                                Untuk mengonfirmasi, ketik `HAPUS` di bawah ini.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                         <Input 
                            value={deleteConfirmation}
                            onChange={(e) => setDeleteConfirmation(e.target.value)}
                            placeholder="Ketik 'HAPUS' untuk konfirmasi"
                         />
                        <AlertDialogFooter>
                            <AlertDialogCancel>Batal</AlertDialogCancel>
                            <AlertDialogAction
                                onClick={handleDeleteAllData}
                                disabled={deleteConfirmation !== 'HAPUS' || isDeleting}
                            >
                                {isDeleting ? 'Menghapus...' : 'Ya, Hapus Semua Data'}
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
             </CardContent>
        </Card>

      </div>
    </>
  );
}
