'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where, orderBy, Timestamp } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

type PublicDonation = {
  id: string;
  name: string;
  email: string;
  amount: number;
  zakatType: 'maal' | 'fitrah';
  transactionDate: Timestamp;
};

export default function DonationsPage() {
  const firestore = useFirestore();

  const donationsQuery = useMemoFirebase(
    () => {
      if (!firestore) return null;
      return query(
        collection(firestore, 'zakat_transactions'),
        where('source', '==', 'public'),
        orderBy('transactionDate', 'desc')
      );
    },
    [firestore]
  );

  const { data: donations, isLoading } = useCollection<PublicDonation>(donationsQuery);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (timestamp: Timestamp | null) => {
    if (!timestamp) return 'Tanggal tidak tersedia';
    return timestamp.toDate().toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderSkeleton = () => (
    Array.from({ length: 5 }).map((_, i) => (
      <TableRow key={i}>
        <TableCell><Skeleton className="h-5 w-32" /></TableCell>
        <TableCell><Skeleton className="h-5 w-40" /></TableCell>
        <TableCell className="hidden sm:table-cell"><Skeleton className="h-5 w-24" /></TableCell>
        <TableCell className="hidden md:table-cell"><Skeleton className="h-5 w-48" /></TableCell>
        <TableCell className="text-right"><Skeleton className="h-5 w-28 ml-auto" /></TableCell>
      </TableRow>
    ))
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Donasi Publik</CardTitle>
        <CardDescription>Daftar transaksi zakat yang diterima dari pengunjung website publik.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nama Donatur</TableHead>
              <TableHead>Email</TableHead>
              <TableHead className="hidden sm:table-cell">Jenis Zakat</TableHead>
              <TableHead className="hidden md:table-cell">Tanggal</TableHead>
              <TableHead className="text-right">Jumlah</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              renderSkeleton()
            ) : donations && donations.length > 0 ? (
              donations.map((donation) => (
                <TableRow key={donation.id}>
                  <TableCell className="font-medium">{donation.name}</TableCell>
                  <TableCell>{donation.email}</TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant="secondary" className="capitalize">{donation.zakatType}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {formatDate(donation.transactionDate)}
                  </TableCell>
                  <TableCell className="text-right">{formatCurrency(donation.amount)}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center h-24">
                  Belum ada donasi publik yang tercatat.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
