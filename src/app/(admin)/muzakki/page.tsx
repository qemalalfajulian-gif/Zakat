'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, MoreHorizontal, Pencil, Trash2, Loader2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, addDoc, doc, updateDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

export type Muzakki = {
  id: string;
  name: string;
  address?: string;
  phone?: string;
  createdAt?: any;
};

export default function MuzakkiPage() {
  const [open, setOpen] = useState(false);
  const [editingMuzakki, setEditingMuzakki] = useState<Muzakki | null>(null);
  const [formValues, setFormValues] = useState<{name: string, address: string, phone: string}>({ name: '', address: '', phone: '' });
  const [isSaving, setIsSaving] = useState(false);

  const firestore = useFirestore();
  const { toast } = useToast();

  const muzakkiCollection = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'muzakkis');
  }, [firestore]);

  const { data: muzakkiData, isLoading: isLoadingData } = useCollection<Muzakki>(muzakkiCollection);

  const handleDialogOpen = (muzakki: Muzakki | null) => {
    setEditingMuzakki(muzakki);
    if (muzakki) {
      setFormValues({ name: muzakki.name, address: muzakki.address || '', phone: muzakki.phone || '' });
    } else {
      setFormValues({ name: '', address: '', phone: '' });
    }
    setOpen(true);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormValues(prev => ({ ...prev, [id]: value }));
  };
  
  const handleSave = async () => {
    if (!firestore || !formValues.name) {
      toast({ variant: 'destructive', title: 'Gagal', description: 'Nama tidak boleh kosong.' });
      return;
    };
    setIsSaving(true);
    
    const dataToSave = {
        name: formValues.name,
        address: formValues.address,
        phone: formValues.phone,
    };

    try {
        if (editingMuzakki) {
            const docRef = doc(firestore, 'muzakkis', editingMuzakki.id);
            await updateDoc(docRef, dataToSave);
            toast({ title: 'Berhasil', description: 'Data muzakki berhasil diperbarui.' });
        } else {
            await addDoc(collection(firestore, 'muzakkis'), {
                ...dataToSave,
                createdAt: serverTimestamp(),
            });
            toast({ title: 'Berhasil', description: 'Muzakki baru berhasil ditambahkan.' });
        }
        setOpen(false);
    } catch (error: any) {
        toast({ variant: 'destructive', title: 'Gagal', description: 'Terjadi kesalahan saat menyimpan data.' });
    } finally {
        setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!firestore) return;
    try {
      await deleteDoc(doc(firestore, 'muzakkis', id));
      toast({ title: 'Berhasil', description: 'Data muzakki berhasil dihapus.' });
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Gagal', description: 'Terjadi kesalahan saat menghapus data.' });
    }
  };


  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-headline">Data Muzakki</CardTitle>
            <CardDescription>Daftar semua muzakki (pembayar zakat) yang terdaftar.</CardDescription>
          </div>
          <Button onClick={() => handleDialogOpen(null)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Tambah Muzakki
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama</TableHead>
                <TableHead className="hidden md:table-cell">Alamat</TableHead>
                <TableHead className="hidden sm:table-cell">No. Telepon</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoadingData ? (
                 <TableRow>
                    <TableCell colSpan={4} className="text-center">
                        <div className="flex justify-center items-center">
                            <Loader2 className="animate-spin mr-2"/> Memuat data...
                        </div>
                    </TableCell>
                </TableRow>
              ) : muzakkiData && muzakkiData.length > 0 ? (
                muzakkiData.map((m) => (
                  <TableRow key={m.id}>
                    <TableCell className="font-medium">{m.name}</TableCell>
                    <TableCell className="hidden md:table-cell">{m.address}</TableCell>
                    <TableCell className="hidden sm:table-cell">{m.phone}</TableCell>
                    <TableCell className="text-right">
                       <AlertDialog>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Aksi</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleDialogOpen(m)}>
                              <Pencil className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <AlertDialogTrigger asChild>
                              <DropdownMenuItem className="text-destructive focus:text-destructive">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Hapus
                              </DropdownMenuItem>
                            </AlertDialogTrigger>
                          </DropdownMenuContent>
                        </DropdownMenu>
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
                                onClick={() => handleDelete(m.id)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              >
                                Hapus
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                       </AlertDialog>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center">Belum ada data muzakki.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{editingMuzakki ? 'Edit Muzakki' : 'Tambah Muzakki Baru'}</DialogTitle>
            <DialogDescription>
              {editingMuzakki ? 'Ubah informasi muzakki di bawah ini.' : 'Isi detail untuk muzakki baru.'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Nama</Label>
                <Input id="name" value={formValues.name} onChange={handleFormChange} className="col-span-3" placeholder="Nama lengkap" required/>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="address" className="text-right">Alamat</Label>
                <Input id="address" value={formValues.address} onChange={handleFormChange} className="col-span-3" placeholder="Alamat lengkap"/>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="phone" className="text-right">No. Telepon</Label>
                <Input id="phone" value={formValues.phone} onChange={handleFormChange} className="col-span-3" placeholder="Nomor telepon aktif"/>
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">Batal</Button>
              </DialogClose>
              <Button type="submit" disabled={isSaving}>
                {isSaving ? <><Loader2 className="animate-spin mr-2"/>Menyimpan...</> : 'Simpan'}
              </Button>
            </DialogFooter>
          </form>
      </DialogContent>
    </Dialog>
  );
}
