'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Building2 } from 'lucide-react';
import { useAuth, useUser } from '@/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { LoadingScreen } from '@/components/ui/loading-screen';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { useFirestore, setDocumentNonBlocking } from '@/firebase';
import type { User } from 'firebase/auth';

const ADMIN_EMAIL = 'admin@simzakat.com';
const ADMIN_PASSWORD = 'admin123';

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(true);
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (isUserLoading) {
      return; // Wait until user status is resolved
    }
    if (user) {
      router.push('/dashboard');
      return;
    }

    const autoLogin = async () => {
      if (!auth || !firestore) return;
      
      try {
        // Try to log in with the main admin account
        await signInWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_PASSWORD);
        router.push('/dashboard');
      } catch (error: any) {
        // If the admin account doesn't exist, create it
        if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
          try {
            const userCredential = await createUserWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_PASSWORD);
            const adminRoleRef = doc(firestore, 'roles_admin', userCredential.user.uid);
            await setDoc(adminRoleRef, {
                email: userCredential.user.email,
                role: 'admin',
                assignedAt: serverTimestamp(),
                id: userCredential.user.uid,
            });
            toast({ title: 'Akun Admin Dibuat', description: 'Akun admin utama telah berhasil dibuat. Anda akan diarahkan secara otomatis.' });
            router.push('/dashboard');
          } catch (creationError: any) {
            toast({ variant: 'destructive', title: 'Pembuatan Akun Gagal', description: creationError.message });
            setIsLoading(false);
          }
        } else {
            toast({ variant: 'destructive', title: 'Login Otomatis Gagal', description: error.message });
            setIsLoading(false);
        }
      }
    };

    autoLogin();

  }, [user, isUserLoading, router, auth, firestore, toast]);
  
  if (isLoading || isUserLoading || user) {
    return <LoadingScreen />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
         <Link href="/" className="mb-4 flex justify-center items-center gap-2 text-primary">
            <Building2 className="h-8 w-8" />
            <span className="font-headline text-2xl font-semibold">SIMZAKAT</span>
          </Link>
          <CardTitle className="font-headline text-2xl">Dasbor Admin</CardTitle>
          <CardDescription>Mencoba login otomatis...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center items-center h-24">
            <LoadingScreen />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
