'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Building2 } from 'lucide-react';
import { useAuth, useUser, initiateEmailSignIn } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const auth = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (!isUserLoading && user) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Non-blocking sign-in
    initiateEmailSignIn(auth, email, password);
    
    // We don't await here. The onAuthStateChanged listener will handle redirection.
    // To give feedback, we can show a loading state briefly or navigate optimistically.
    // For now, we'll rely on the useEffect to redirect.
    // To handle potential errors, we should listen for auth errors globally
    // or use a different mechanism if specific error handling per-page is needed.
    // A simple timeout can prevent the button from being permanently disabled on error.
    setTimeout(() => {
      // Check if still on login page after a delay, maybe show error.
      if (window.location.pathname.startsWith('/admin-login')) { 
         setIsLoading(false);
         // The global auth listener will still handle success,
         // but if it fails, the user is still on the login page.
         // We can show a generic error.
         if(!user) {
          toast({
            variant: 'destructive',
            title: 'Login Gagal',
            description: 'Email atau password salah.',
          });
         }
      }
    }, 2000); // 2-second delay
  };
  
  if (isUserLoading || user) {
    return (
        <div className="flex h-screen items-center justify-center">
            <div className="text-center">
                <p>Loading...</p>
            </div>
        </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
         <Link href="/" className="mb-4 flex justify-center items-center gap-2 text-primary">
            <Building2 className="h-8 w-8" />
            <span className="font-headline text-2xl font-semibold">SIMZAKAT</span>
          </Link>
          <CardTitle className="font-headline text-2xl">Admin Login</CardTitle>
          <CardDescription>Silakan login untuk masuk ke dasbor.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@simzakat.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Loading...' : 'Login'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
