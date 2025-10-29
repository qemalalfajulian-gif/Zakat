'use client';

import { useState, useEffect } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Pencil, Trash2, Loader2, PlusCircle } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import type { Mustahik } from '@/app/(admin)/mustahik/page';
import { Badge } from '@/components/ui/badge';
import { useFirestore } from '@/firebase';
import { collection, getDocs, doc } from 'firebase/firestore';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useToast } from '@/hooks/use-toast';
import { Card, CardDescription, CardTitle } from '../ui/card';

interface MustahikListProps {
  onEdit: (mustahik: Mustahik) => void;
  onDataChange: () => void;
}

export function MustahikList({ onEdit, onDataChange }: MustahikListProps) {
  const [mustahiks, setMustahiks] = useState<Mustahik[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const firestore = useFirestore();
  const { toast } = useToast();

  useEffect(() => {
    const fetchMustahiks = async () => {
      if (!firestore) return;
      try {
        setIsLoading(true);
        const mustahiksCollection = collection(firestore, 'mustahiks');
        const snapshot = await getDocs(mustahiksCollection);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Mustahik));
        setMustahiks(data);
      } catch (err: any) {
        setError("Gagal memuat data mustahik. " + err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMustahiks();
  }, [firestore]);

  const handleDelete = (id: string) => {
    if (!firestore) return;
    const docRef = doc(firestore, 'mustahiks', id);
    deleteDocumentNonBlocking(docRef);
    toast({ title: 'Berhasil', description: 'Data mustahik berhasil dihapus.' });
    onDataChange();
  };
  
  if (isLoading) {
    return (
        <div className="flex items-center justify-center h-24">
            <Loader2 className="mr-2 h-6 w-6 animate-spin text-primary" />
            <span>Memuat data mustahik...</span>
        </div>
    );
  }

  if (error) {
    return <div className="text-center text-destructive py-10">{error}</div>
  }
  
  if (mustahiks.length === 0) {
      return (
        <div className="text-center py-10 border-2 border-dashed rounded-lg">
            <CardTitle className="text-xl font-semibold">Belum Ada Data Mustahik</CardTitle>
            <CardDescription className="mt-2 mb-4">Mulai dengan menambahkan data mustahik pertama Anda.</CardDescription>
            <Button onClick={() => onEdit(null)}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Tambah Mustahik
            </Button>
        </div>
      )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Nama</TableHead>
          <TableHead>Alamat</TableHead>
          <TableHead>Kategori</TableHead>
          <TableHead className="text-right">Aksi</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {mustahiks.map((mustahik) => (
            <TableRow key={mustahik.id}>
              <TableCell className="font-medium">{mustahik.name}</TableCell>
              <TableCell>{mustahik.address || '-'}</TableCell>
              <TableCell><Badge variant="outline">{mustahik.category}</Badge></TableCell>
              <TableCell className="text-right">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-40">
                      <Button variant="ghost" className="w-full justify-start" onClick={() => onEdit(mustahik)}>
                        <Pencil className="mr-2 h-4 w-4" /> Edit
                      </Button>
                      <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive">
                                <Trash2 className="mr-2 h-4 w-4" /> Hapus
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                              <AlertDialogHeader>
                                  <AlertDialogTitle>Anda yakin?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                      Tindakan ini akan menghapus data mustahik <span className='font-bold'>{mustahik.name}</span> secara permanen.
                                  </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                  <AlertDialogCancel>Batal</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => handleDelete(mustahik.id!)}>Ya, Hapus</AlertDialogAction>
                              </AlertDialogFooter>
                          </AlertDialogContent>
                      </AlertDialog>
                    </PopoverContent>
                  </Popover>
              </TableCell>
            </TableRow>
          ))}
      </TableBody>
    </Table>
  );
}
