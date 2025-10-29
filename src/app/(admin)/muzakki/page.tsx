'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useFirestore } from '@/firebase';
import { collection, doc, serverTimestamp } from 'firebase/firestore';
import { addDocumentNonBlocking, setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { MuzakkiList } from '@/components/muzakki/muzakki-list';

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
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<Muzakki>({
    resolver: zodResolver(MuzakkiSchema),
    defaultValues: {
      name: '',
      address: '',
      phone: '',
    },
  });

  const forceRefresh = () => setRefreshTrigger(prev => prev + 1);

  const handleDialogOpen = (muzakki: Muzakki | null) => {
    setEditingMuzakki(muzakki);
    if (muzakki) {
      reset(muzakki);
    } else {
      reset({ name: '', address: '', phone: '' });
    }
    setOpen(true);
  };

  const onSubmit = (data: Muzakki) => {
    if (!firestore) return;
    setIsSaving(true);
    
    if (editingMuzakki?.id) {
      // Update
      const docRef = doc(firestore, 'muzakkis', editingMuzakki.id);
      setDocumentNonBlocking(docRef, data, { merge: true });
      toast({ title: 'Berhasil', description: 'Data muzakki berhasil diperbarui.' });
    } else {
      // Create
      const muzakkiCollection = collection(firestore, 'muzakkis');
      addDocumentNonBlocking(muzakkiCollection, { ...data, createdAt: serverTimestamp() });
      toast({ title: 'Berhasil', description: 'Muzakki baru berhasil ditambahkan.' });
    }

    setIsSaving(false);
    setOpen(false);
    forceRefresh(); // Force a refresh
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
            <MuzakkiList key={refreshTrigger} onEdit={handleDialogOpen} onDataChange={forceRefresh}/>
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
                <Input id="address" {...register('address')} />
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
