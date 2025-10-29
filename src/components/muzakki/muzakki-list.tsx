'use client';

import { useState } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { deleteDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useToast } from '@/hooks/use-toast';
import type { Muzakki } from '@/app/(admin)/muzakki/page';

interface MuzakkiListProps {
  onEdit: (muzakki: Muzakki) => void;
}

export function MuzakkiList({ onEdit }: MuzakkiListProps) {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  const muzakkiQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'muzakkis'), orderBy('name', 'asc'));
  }, [firestore]);

  const { data: muzakkis, isLoading } = useCollection<Muzakki>(muzakkiQuery);

  const handleDelete = (id: string) => {
    if (!firestore) return;
    setIsDeleting(id);
    const docRef = doc(firestore, 'muzakkis', id);
    deleteDocumentNonBlocking(docRef);
    toast({ title: 'Berhasil', description: 'Data muzakki telah dihapus.' });
    setIsDeleting(null);
  };

  const renderSkeleton = () =>
    Array.from({ length: 3 }).map((_, i) => (
      <TableRow key={i}>
        <TableCell>
          <Skeleton className="h-5 w-24" />
        </TableCell>
        <TableCell>
          <Skeleton className="h-5 w-32" />
        </TableCell>
        <TableCell>
          <Skeleton className="h-5 w-20" />
        </TableCell>
        <TableCell className="text-right">
          <Skeleton className="h-8 w-8 ml-auto" />
        </TableCell>
      </TableRow>
    ));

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
        {isLoading
          ? renderSkeleton()
          : muzakkis && muzakkis.length > 0
          ? muzakkis.map((muzakki) => (
              <TableRow key={muzakki.id}>
                <TableCell className="font-medium">{muzakki.name}</TableCell>
                <TableCell>{muzakki.address || '-'}</TableCell>
                <TableCell>{muzakki.phone || '-'}</TableCell>
                <TableCell className="text-right">
                  <AlertDialog>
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
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" /> Hapus
                          </Button>
                        </AlertDialogTrigger>
                      </PopoverContent>
                    </Popover>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Anda yakin?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Tindakan ini tidak dapat dibatalkan. Ini akan menghapus data muzakki secara permanen.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Batal</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDelete(muzakki.id)}
                          disabled={isDeleting === muzakki.id}
                        >
                          {isDeleting === muzakki.id ? 'Menghapus...' : 'Ya, Hapus'}
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </TableCell>
              </TableRow>
            ))
          : <TableRow><TableCell colSpan={4} className="h-24 text-center">Belum ada data muzakki.</TableCell></TableRow>}
      </TableBody>
    </Table>
  );
}
