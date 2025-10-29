'use client';

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useFirestore } from '@/firebase';
import { collection, doc, serverTimestamp } from 'firebase/firestore';
import { addDocumentNonBlocking, setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { MustahikList } from '@/components/mustahik/mustahik-list';

const mustahikCategories = [
    'Fakir', 'Miskin', 'Amil', 'Mualaf', 'Riqab', 'Gharimin', 'Fisabilillah', 'Ibnu Sabil'
] as const;

const MustahikSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, { message: 'Nama harus diisi' }),
  category: z.enum(mustahikCategories, { required_error: 'Kategori harus dipilih' }),
  address: z.string().optional(),
});

export type Mustahik = z.infer<typeof MustahikSchema>;

export default function MustahikPage() {
  const [open, setOpen] = useState(false);
  const [editingMustahik, setEditingMustahik] = useState<Mustahik | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();
  const firestore = useFirestore();
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const { control, register, handleSubmit, reset, formState: { errors } } = useForm<Mustahik>({
    resolver: zodResolver(MustahikSchema),
    defaultValues: { name: '', address: '' },
  });

  const handleDialogOpen = (mustahik: Mustahik | null) => {
    setEditingMustahik(mustahik);
    if (mustahik) {
      reset(mustahik);
    } else {
      reset({ name: '', address: '', category: undefined });
    }
    setOpen(true);
  };
  
  const forceRefresh = () => setRefreshTrigger(prev => prev + 1);

  const onSubmit = (data: Mustahik) => {
    if (!firestore) return;
    setIsSaving(true);

    if (editingMustahik?.id) {
      const docRef = doc(firestore, 'mustahiks', editingMustahik.id);
      setDocumentNonBlocking(docRef, data, { merge: true });
      toast({ title: 'Berhasil', description: 'Data mustahik berhasil diperbarui.' });
    } else {
      const mustahikCollection = collection(firestore, 'mustahiks');
      addDocumentNonBlocking(mustahikCollection, { ...data, createdAt: serverTimestamp() });
      toast({ title: 'Berhasil', description: 'Mustahik baru berhasil ditambahkan.' });
    }
    
    setIsSaving(false);
    setOpen(false);
    forceRefresh(); // Force a refresh after a change
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-headline">Data Mustahik</CardTitle>
            <CardDescription>Daftar semua mustahik (penerima zakat) yang terdaftar.</CardDescription>
          </div>
          <Button onClick={() => handleDialogOpen(null)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Tambah Mustahik
          </Button>
        </CardHeader>
        <CardContent>
            <MustahikList key={refreshTrigger} onEdit={handleDialogOpen} onDataChange={forceRefresh} />
        </CardContent>
      </Card>

      <DialogContent className="sm:max-w-[425px]">
          <form onSubmit={handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle>{editingMustahik ? 'Edit Mustahik' : 'Tambah Mustahik Baru'}</DialogTitle>
              <DialogDescription>
                {editingMustahik ? 'Ubah informasi mustahik di bawah ini.' : 'Isi detail untuk mustahik baru.'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-1">
                <Label htmlFor="name">Nama</Label>
                <Input id="name" {...register('name')} />
                {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
              </div>
              <div className="space-y-1">
                <Label htmlFor="category">Kategori</Label>
                 <Controller
                    control={control}
                    name="category"
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih kategori" />
                        </SelectTrigger>
                        <SelectContent>
                          {mustahikCategories.map(cat => (
                             <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                {errors.category && <p className="text-xs text-destructive">{errors.category.message}</p>}
              </div>
              <div className="space-y-1">
                <Label htmlFor="address">Alamat</Label>
                 <div className="flex items-center gap-2">
                  <Input id="address" {...register('address')} />
                </div>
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
