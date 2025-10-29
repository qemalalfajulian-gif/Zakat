'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShieldCheck, AlertTriangle } from 'lucide-react';
import { setAdminRole } from '@/lib/set-admin-role';
import { useToast } from '@/hooks/use-toast';

type AdminRole = {
  id: string;
  email: string;
  role: string;
  assignedAt: string;
};

export default function RolesAdminPage() {
  const firestore = useFirestore();
  const { toast } = useToast();

  const adminRolesQuery = useMemoFirebase(
    () => {
      if (!firestore) return null;
      return query(
        collection(firestore, 'roles_admin'),
        orderBy('assignedAt', 'desc')
      );
    },
    [firestore]
  );

  const { data: admins, isLoading, error } = useCollection<AdminRole>(adminRolesQuery);

  const handleSetAdmin = async () => {
    try {
      await setAdminRole();
      toast({
        title: 'Peran Admin Diberikan!',
        description: 'Anda telah berhasil menjadikan diri Anda admin. Silakan refresh halaman ini untuk melihat perubahan.',
      });
      // Optionally trigger a page reload after a short delay
      setTimeout(() => window.location.reload(), 2000);
    } catch (e: any) {
      toast({
        variant: 'destructive',
        title: 'Gagal Menjalankan Skrip',
        description: e.message || 'Terjadi kesalahan. Pastikan Anda sudah login.'
      });
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderSkeleton = () => (
    Array.from({ length: 3 }).map((_, i) => (
      <TableRow key={i}>
        <TableCell><Skeleton className="h-5 w-40" /></TableCell>
        <TableCell><Skeleton className="h-5 w-24" /></TableCell>
        <TableCell><Skeleton className="h-5 w-48" /></TableCell>
        <TableCell><Skeleton className="h-5 w-32" /></TableCell>
      </TableRow>
    ))
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
            <ShieldCheck className="h-6 w-6" />
            Manajemen Peran Admin
        </CardTitle>
        <CardDescription>Daftar pengguna yang memiliki hak akses sebagai admin di koleksi `roles_admin`.</CardDescription>
      </CardHeader>
      <CardContent>
        {error && (
            <div className="mb-6 rounded-lg border border-destructive/50 bg-destructive/10 p-4">
                <h3 className="font-bold text-lg flex items-center gap-2 text-destructive"><AlertTriangle className="text-destructive"/>Akses Ditolak: Jadikan Diri Anda Admin</h3>
                <p className="text-sm mt-2 text-destructive-foreground">
                    Sistem mendeteksi Anda tidak memiliki izin untuk melihat daftar admin. Ini terjadi karena Aturan Keamanan Firestore memerlukan dokumen di koleksi `roles_admin` untuk memberikan izin akses.
                </p>
                <p className="text-sm mt-2 text-destructive-foreground">
                    Klik tombol di bawah ini untuk memberikan peran admin ke akun Anda yang sedang login. Ini adalah tindakan satu kali yang akan menyelesaikan masalah izin akses di seluruh aplikasi.
                </p>
                <Button onClick={handleSetAdmin} className="mt-4" variant="destructive">
                    <ShieldCheck className="mr-2 h-4 w-4" />
                    Jadikan Saya Admin Sekarang
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                    Tindakan ini akan membuat dokumen baru di `roles_admin` dengan UID Anda. <strong>Setelah mengklik, halaman akan di-refresh secara otomatis dalam beberapa detik.</strong>
                </p>
            </div>
        )}
        
        <h3 className="font-headline text-lg mb-2">Daftar Admin Saat Ini</h3>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Email Pengguna</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Ditetapkan Pada</TableHead>
              <TableHead>User ID</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              renderSkeleton()
            ) : admins && admins.length > 0 ? (
              admins.map((admin) => (
                <TableRow key={admin.id}>
                  <TableCell className="font-medium">{admin.email}</TableCell>
                  <TableCell>
                    <Badge variant="default" className="capitalize bg-primary">{admin.role}</Badge>
                  </TableCell>
                  <TableCell>{formatDate(admin.assignedAt)}</TableCell>
                  <TableCell className="font-mono text-xs">{admin.id}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="text-center h-24">
                  {error ? 'Akses ditolak. Ikuti langkah di atas untuk memberikan akses admin.' : 'Belum ada admin yang terdaftar. Jika Anda admin pertama, gunakan tombol di atas.'}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
