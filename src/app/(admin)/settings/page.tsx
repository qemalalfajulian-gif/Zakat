'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth, useUser, useFirestore } from '@/firebase';
import { updateProfile } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { Upload, Trash2, AlertTriangle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { deleteAllData } from '@/lib/delete-all-data';
import { LoadingScreen } from '@/components/ui/loading-screen';
import { clearCache } from '@/lib/client-db';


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
  
  useEffect(() => {
    if (user) {
      setDisplayName(user.displayName || '');
      setPhotoURL(user.photoURL || '');
    }
  }, [user]);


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


  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleSaveProfile = async () => {
    if (!user || !auth?.currentUser) return;

    setIsSavingProfile(true);
    try {
      await updateProfile(auth.currentUser, {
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
  
  const handleDeleteAllData = async () => {
    if (!firestore) return;
    setIsDeleting(true);
    try {
        await deleteAllData(firestore);
        // Clear local cache for all collections after deletion
        clearCache('muzakkis');
        clearCache('mustahiks');
        clearCache('zakat_transactions');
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
    return <LoadingScreen />;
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
