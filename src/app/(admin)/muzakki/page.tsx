'use client';

import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, MoreHorizontal, Pencil, Trash2, MapPin } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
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
import { useToast } from '@/hooks/use-toast';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, doc, setDoc, addDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

const MuzakkiSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, { message: 'Nama harus diisi' }),
  address: z.string().optional(),
  phone: z.string().optional(),
});

export type Muzakki = z.infer<typeof MuzakkiSchema>;

export default function MuzakkiPage() {
  const [open, setOpen] = useState(false);
  const [editingMuzakki, setEditingMuzakki] = useState<Muzakki | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  const firestore = useFirestore();

  const { control, register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<Muzakki>({
    resolver: zodResolver(MuzakkiSchema),
    defaultValues: {
      name: '',
      address: '',
      phone: '',
    },
  });
  
  const address = watch('address');

  const muzakkiQuery = useMemoFirebase(
    () => firestore ? query(collection(firestore, 'muzakkis'), orderBy('name')) : null,
    [firestore]
  );
  const { data: muzakkiData, isLoading, error } = useCollection<Muzakki>(muzakkiQuery);

  const handleDialogOpen = (muzakki: Muzakki | null) => {
    setEditingMuzakki(muzakki);
    if (muzakki) {
      reset(muzakki);
    } else {
      reset({ name: '', address: '', phone: '' });
    }
    setOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!firestore || !id) return;
    try {
      await deleteDoc(doc(firestore, 'muzakkis', id));
      toast({
        title: 'Muzakki Dihapus',
        description: 'Data muzakki telah berhasil dihapus.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Gagal Menghapus',
        description: 'Terjadi kesalahan saat menghapus data.',
      });
    }
  };

  const onSubmit = async (data: Muzakki) => {
    if (!firestore) return;
    setIsSaving(true);
    try {
      if (editingMuzakki?.id) {
        // Update
        const docRef = doc(firestore, 'muzakkis', editingMuzakki.id);
        await setDoc(docRef, data, { merge: true });
        toast({ title: 'Berhasil', description: 'Data muzakki berhasil diperbarui.' });
      } else {
        // Create
        const muzakkiCollection = collection(firestore, 'muzakkis');
        await addDoc(muzakkiCollection, { ...data, createdAt: serverTimestamp() });
        toast({ title: 'Berhasil', description: 'Muzakki baru berhasil ditambahkan.' });
      }
      setOpen(false);
    } catch (e: any) {
      toast({ variant: 'destructive', title: 'Gagal Menyimpan', description: e.message });
    } finally {
      setIsSaving(false);
    }
  };
  
  const handleTrackLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
            );
            const data = await response.json();
            if (data && data.display_name) {
              setValue('address', data.display_name, { shouldValidate: true });
              toast({
                title: 'Lokasi Ditemukan',
                description: 'Alamat berhasil diambil dari lokasi Anda.',
              });
            } else {
              throw new Error('Alamat tidak ditemukan.');
            }
          } catch (error) {
            console.error('Error reverse geocoding:', error);
            setValue('address', `Lat: ${latitude}, Lon: ${longitude}`);
            toast({
              variant: 'destructive',
              title: 'Gagal Mendapatkan Alamat',
              description: 'Tidak dapat mengubah koordinat menjadi alamat. Koordinat disimpan.',
            });
          }
        },
        (error) => {
          console.error('Error getting location:', error);
          toast({
            variant: 'destructive',
            title: 'Gagal Mengakses Lokasi',
            description: 'Pastikan Anda telah memberikan izin akses lokasi.',
          });
        }
      );
    } else {
      toast({
        variant: 'destructive',
        title: 'Geolocation Tidak Didukung',
        description: 'Browser Anda tidak mendukung fitur pelacakan lokasi.',
      });
    }
  };

  const renderSkeleton = () => (
    Array.from({ length: 5 }).map((_, i) => (
      <TableRow key={i}>
        <TableCell><Skeleton className="h-5 w-32" /></TableCell>
        <TableCell className="hidden md:table-cell"><Skeleton className="h-5 w-48" /></TableCell>
        <TableCell className="hidden sm:table-cell"><Skeleton className="h-5 w-24" /></TableCell>
        <TableCell className="text-right"><Skeleton className="h-8 w-8 ml-auto" /></TableCell>
      </TableRow>
    ))
  );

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
              {isLoading ? renderSkeleton() : error ? (
                <TableRow><TableCell colSpan={4} className="text-center text-destructive">Gagal memuat data: {error.message}</TableCell></TableRow>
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
                                onClick={() => handleDelete(m.id!)}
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
                  <TableCell colSpan={4} className="text-center h-24">Belum ada data muzakki.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>{editingMuzakki ? 'Edit Muzakki' : 'Tambah Muzakki Baru'}</DialogTitle>
            <DialogDescription>
              {editingMuzakki ? 'Ubah informasi muzakki di bawah ini.' : 'Isi detail untuk muzakki baru.'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-1">
              <Label htmlFor="name">Nama</Label>
              <Input id="name" {...register('name')} />
               {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
            </div>
            <div className="space-y-1">
              <Label htmlFor="address">Alamat</Label>
              <div className="col-span-3 flex items-center gap-2">
                <Input id="address" {...register('address')} value={address ?? ''} />
                <Button type="button" variant="outline" size="icon" onClick={handleTrackLocation}>
                  <MapPin className="h-4 w-4" />
                  <span className="sr-only">Lacak Lokasi</span>
                </Button>
              </div>
            </div>
            <div className="space-y-1">
              <Label htmlFor="phone">No. Telepon</Label>
              <Input id="phone" {...register('phone')} />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="secondary" onClick={() => setOpen(false)}>Batal</Button>
            <Button type="submit" disabled={isSaving}>{isSaving ? 'Menyimpan...' : 'Simpan'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
