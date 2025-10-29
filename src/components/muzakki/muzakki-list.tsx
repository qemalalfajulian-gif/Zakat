'use client';

import { useState, useEffect } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Pencil, Trash2, Loader2, PlusCircle } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import type { Muzakki } from '@/app/(admin)/muzakki/page';
import { useFirestore } from '@/firebase';
import { collection, getDocs, doc } from 'firebase/firestore';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useToast } from '@/hooks/use-toast';
import { Card, CardDescription, CardTitle } from '../ui/card';

interface MuzakkiListProps {
  onEdit: (muzakki: Muzakki) => void;
  onDataChange: () => void;
}

export function MuzakkiList({ onEdit, onDataChange }: MuzakkiListProps) {
  const [muzakkis, setMuzakkis] = useState<Muzakki[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const firestore = useFirestore();
  const { toast } = useToast();
  
  useEffect(() => {
    const fetchMuzakkis = async () => {
      if (!firestore) return;
      try {
        setIsLoading(true);
        const muzakkisCollection = collection(firestore, 'muzakkis');
        const snapshot = await getDocs(muzakkisCollection);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Muzakki));
        setMuzakkis(data);
      } catch (err: any) {
        setError("Gagal memuat data muzakki. " + err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMuzakkis();
  }, [firestore]);

  const handleDelete = (id: string) => {
    if (!firestore) return;
    const docRef = doc(firestore, 'muzakkis', id);
    deleteDocumentNonBlocking(docRef);
    toast({ title: 'Berhasil', description: 'Data muzakki berhasil dihapus.' });
    onDataChange();
  };

  if (isLoading) {
    return (
        <div className="flex items-center justify-center h-24">
            <Loader2 className="mr-2 h-6 w-6 animate-spin text-primary" />
            <span>Memuat data muzakki...</span>
        </div>
    );
  }

  if (error) {
    return <div className="text-center text-destructive py-10">{error}</div>
  }
  
   if (muzakkis.length === 0) {
      return (
        <div className="text-center py-10 border-2 border-dashed rounded-lg">
            <CardTitle className="text-xl font-semibold">Belum Ada Data Muzakki</CardTitle>
            <CardDescription className="mt-2 mb-4">Mulai dengan menambahkan data muzakki pertama Anda.</CardDescription>
            <Button onClick={() => onEdit(null)}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Tambah Muzakki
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
          <TableHead>Telepon</TableHead>
          <TableHead className="text-right">Aksi</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {muzakkis.map((muzakki) => (
            <TableRow key={muzakki.id}>
              <TableCell className="font-medium">{muzakki.name}</TableCell>
              <TableCell>{muzakki.address || '-'}</TableCell>
              <TableCell>{muzakki.phone || '-'}</TableCell>
              <TableCell className="text-right">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-40">
                      <Button variant="ghost" className="w-full justify-start" onClick={() => onEdit(muzakki)}>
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
                                      Tindakan ini akan menghapus data muzakki <span className='font-bold'>{muzakki.name}</span> secara permanen.
                                  </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                  <AlertDialogCancel>Batal</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => handleDelete(muzakki.id!)}>Ya, Hapus</AlertDialogAction>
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
