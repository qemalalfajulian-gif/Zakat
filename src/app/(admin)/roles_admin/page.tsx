'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShieldCheck, ClipboardCopy, AlertTriangle } from 'lucide-react';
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

  const handleSetAdmin = () => {
    try {
        setAdminRole();
    } catch (e: any) {
        toast({
            variant: 'destructive',
            title: 'Gagal Menjalankan Skrip',
            description: e.message || 'Terjadi kesalahan. Coba salin manual dari `set-admin-role.ts`.'
        })
    }
  }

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
            <div className="mb-4 text-sm text-red-700 bg-red-100 p-4 rounded-lg flex gap-2 items-start">
                <AlertTriangle className="h-5 w-5 flex-shrink-0" />
                <div>
                    <p className="font-bold">Gagal Mengambil Data Admin</p>
                    <p>Ini terjadi karena Aturan Keamanan Firestore menolak akses. Untuk memperbaikinya, Anda harus menjadikan diri Anda admin terlebih dahulu menggunakan panduan di bawah.</p>
                </div>
            </div>
        )}

        <div className="mb-6 rounded-lg border border-yellow-500 bg-yellow-50 p-4">
          <h3 className="font-bold text-lg flex items-center gap-2"><AlertTriangle className="text-yellow-600"/>Langkah Penting: Jadikan Diri Anda Admin</h3>
          <p className="text-sm mt-2">
            Sistem ini memerlukan dokumen di koleksi `roles_admin` untuk memberikan izin akses ke data lain. Jika Anda melihat error atau tabel di bawah ini kosong, Anda harus memberikan peran admin untuk akun Anda.
          </p>
          <p className="text-sm mt-2">
            Klik tombol di bawah ini. Skrip akan mencoba memberikan peran admin ke akun Anda yang sedang login.
          </p>
          <Button onClick={handleSetAdmin} className="mt-4">
            <ShieldCheck className="mr-2 h-4 w-4" />
            Jadikan Saya Admin Sekarang
          </Button>
           <p className="text-xs text-muted-foreground mt-2">
            Tindakan ini akan membuat dokumen baru di `roles_admin` dengan UID Anda. <strong>Setelah mengklik, refresh halaman ini.</strong>
          </p>
        </div>
        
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
                  Belum ada admin yang terdaftar di koleksi `roles_admin`. Ikuti langkah di atas.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
