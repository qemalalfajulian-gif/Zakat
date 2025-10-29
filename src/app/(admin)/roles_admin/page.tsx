'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck } from 'lucide-react';

type AdminRole = {
  id: string;
  email: string;
  role: string;
  assignedAt: string;
};

export default function RolesAdminPage() {
  const firestore = useFirestore();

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

  const { data: admins, isLoading } = useCollection<AdminRole>(adminRolesQuery);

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
      </TableRow>
    ))
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
            <ShieldCheck className="h-6 w-6" />
            Admin Roles Management
        </CardTitle>
        <CardDescription>Daftar pengguna yang memiliki hak akses sebagai admin.</CardDescription>
      </CardHeader>
      <CardContent>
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
                    <Badge variant="default" className="capitalize">{admin.role}</Badge>
                  </TableCell>
                  <TableCell>{formatDate(admin.assignedAt)}</TableCell>
                  <TableCell className="font-mono text-xs">{admin.id}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="text-center h-24">
                  Belum ada admin yang terdaftar di koleksi `roles_admin`.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
         <div className="mt-4 text-sm text-muted-foreground border-l-4 border-yellow-500 bg-yellow-50 p-4">
          <p className="font-bold">Cara Menjadikan Diri Sendiri Admin:</p>
          <ol className="list-decimal list-inside mt-2 space-y-1">
            <li>Pastikan Anda sudah login ke aplikasi ini sebagai pengguna yang ingin dijadikan admin.</li>
            <li>Buka Developer Tools di browser Anda (biasanya dengan menekan F12).</li>
            <li>Salin dan tempel kode dari file `src/lib/set-admin-role.ts` ke dalam Console.</li>
            <li>Jalankan fungsi dengan mengetik `setAdminRole()` dan tekan Enter.</li>
            <li>Refresh halaman ini untuk melihat perubahan.</li>
          </ol>
        </div>
      </CardContent>
    </Card>
  );
}
