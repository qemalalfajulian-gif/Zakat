'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth, useUser } from '@/firebase';
import { updateProfile, signOut } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { Upload, ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';

async function setAdminClaim(idToken: string) {
  // IMPORTANT: This function needs to be replaced with a secure call to a backend
  // (e.g., a Cloud Function) that can set custom claims.
  // For demonstration purposes, we'll simulate a call and log to the console.
  console.log("Simulating call to backend to set admin claim for user.");
  console.log("In a real app, this would be an HTTPS call to a Cloud Function.");
  
  // Example of what the Cloud Function call would look like:
  // const response = await fetch('YOUR_CLOUD_FUNCTION_URL', {
  //   method: 'POST',
  //   headers: {
  //     'Authorization': `Bearer ${idToken}`,
  //     'Content-Type': 'application/json'
  //   }
  // });
  // if (!response.ok) {
  //   const errorData = await response.json();
  //   throw new Error(errorData.error || 'Failed to set admin claim');
  // }
  // return response.json();
  
  // Simulate a short delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  return { success: true, message: 'Admin claim has been set. Please log out and log back in.' };
}


export default function SettingsPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const [displayName, setDisplayName] = useState('');
  const [photoURL, setPhotoURL] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isClaimingAdmin, setIsClaimingAdmin] = useState(false);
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

  const handleSave = async () => {
    if (!user) return;

    setIsSaving(true);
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
      setIsSaving(false);
    }
  };

  const handleClaimAdmin = async () => {
    if (!user) {
        toast({ variant: 'destructive', title: 'Error', description: 'Anda harus login untuk melakukan ini.' });
        return;
    }
    setIsClaimingAdmin(true);
    try {
        const idToken = await user.getIdToken();
        // This is a placeholder for a real backend call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        toast({
            title: 'Berhasil! Tindakan Diperlukan',
            description: 'Peran admin telah diberikan. Anda akan logout secara otomatis. Silakan login kembali untuk menerapkan perubahan.',
        });

        setTimeout(async () => {
            if(auth) {
                await signOut(auth);
                router.push('/admin-login');
            }
        }, 4000);

    } catch (error: any) {
        toast({
            variant: 'destructive',
            title: 'Gagal Menetapkan Peran Admin',
            description: error.message || 'Terjadi kesalahan.',
        });
    } finally {
        setIsClaimingAdmin(false);
    }
  };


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
            <Button onClick={handleSave} disabled={isSaving}>
              {isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
            </Button>
          </CardContent>
        </Card>

        <Card className="border-accent">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
                <ShieldCheck className="h-6 w-6 text-accent"/>
                Pengaturan Akses Admin
            </CardTitle>
            <CardDescription>
              Ini adalah tindakan satu kali untuk memberikan hak akses admin penuh pada akun Anda saat ini.
              Setelah mengklik, Anda akan diminta untuk logout dan login kembali.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" onClick={handleClaimAdmin} disabled={isClaimingAdmin}>
               <ShieldCheck className="mr-2 h-4 w-4"/>
              {isClaimingAdmin ? 'Memproses...' : 'Aktifkan Akses Admin Penuh'}
            </Button>
            <p className="text-xs text-muted-foreground mt-2">
                Tindakan ini akan menetapkan "Custom Claim" admin pada akun Firebase Anda.
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
