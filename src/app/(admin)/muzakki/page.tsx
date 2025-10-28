'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useFirestore, useCollection, addDocumentNonBlocking, updateDocumentNonBlocking, deleteDocumentNonBlocking, useMemoFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';

// Definisikan tipe Muzakki
type Muzakki = {
  id: string;
  name: string;
  address: string;
  phone: string;
  email?: string;
};

// Komponen Form Muzakki untuk Tambah/Edit
function MuzakkiForm({ muzakki, onSave, onClose }: { muzakki?: Muzakki | null, onSave: (data: Omit<Muzakki, 'id'>) => void, onClose: () => void }) {
  const [name, setName] = useState(muzakki?.name || '');
  const [address, setAddress] = useState(muzakki?.address || '');
  const [phone, setPhone] = useState(muzakki?.phone || '');
  const [email, setEmail] = useState(muzakki?.email || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ name, address, phone, email });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Nama</Label>
        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="address">Alamat</Label>
        <Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">No. Telepon</Label>
        <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose}>Batal</Button>
        <Button type="submit">Simpan</Button>
      </DialogFooter>
    </form>
  );
}

export default function MuzakkiPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [alertDialog, setAlertDialog] = useState<{ open: boolean, muzakkiId?: string }>({ open: false });
  const [editingMuzakki, setEditingMuzakki] = useState<Muzakki | null>(null);

  const firestore = useFirestore();
  const muzakkisRef = useMemoFirebase(() => collection(firestore, 'muzakkis'), [firestore]);
  const { data: muzakkis, isLoading } = useCollection<Muzakki>(muzakkisRef);

  const handleAddClick = () => {
    setEditingMuzakki(null);
    setDialogOpen(true);
  };

  const handleEditClick = (muzakki: Muzakki) => {
    setEditingMuzakki(muzakki);
    setDialogOpen(true);
  };

  const handleDeleteClick = (muzakkiId: string) => {
    setAlertDialog({ open: true, muzakkiId });
  };

  const handleSave = (data: Omit<Muzakki, 'id'>) => {
    if (editingMuzakki) {
      // Update
      const docRef = doc(firestore, 'muzakkis', editingMuzakki.id);
      updateDocumentNonBlocking(docRef, data);
    } else {
      // Create
      addDocumentNonBlocking(muzakkisRef, { ...data, createdAt: new Date().toISOString() });
    }
    setDialogOpen(false);
    setEditingMuzakki(null);
  };
  
  const confirmDelete = () => {
    if (alertDialog.muzakkiId) {
      const docRef = doc(firestore, 'muzakkis', alertDialog.muzakkiId);
      deleteDocumentNonBlocking(docRef);
    }
    setAlertDialog({ open: false });
  };

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-headline">Data Muzakki</CardTitle>
            <CardDescription>Daftar semua muzakki (pembayar zakat) yang terdaftar.</CardDescription>
          </div>
          <Button onClick={handleAddClick}>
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
              {isLoading && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center">Memuat data...</TableCell>
                </TableRow>
              )}
              {!isLoading && muzakkis?.map((m) => (
                <TableRow key={m.id}>
                  <TableCell className="font-medium">{m.name}</TableCell>
                  <TableCell className="hidden md:table-cell">{m.address}</TableCell>
                  <TableCell className="hidden sm:table-cell">{m.phone}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => handleEditClick(m)}>
                          <Pencil className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDeleteClick(m.id)} className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Hapus
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      {/* Dialog for Add/Edit Muzakki */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{editingMuzakki ? 'Edit Muzakki' : 'Tambah Muzakki Baru'}</DialogTitle>
          </DialogHeader>
          <MuzakkiForm 
            muzakki={editingMuzakki} 
            onSave={handleSave} 
            onClose={() => setDialogOpen(false)} 
          />
        </DialogContent>
      </Dialog>

      {/* Alert Dialog for Delete Confirmation */}
      <AlertDialog open={alertDialog.open} onOpenChange={(open) => setAlertDialog({ open })}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Anda yakin ingin menghapus?</AlertDialogTitle>
            <AlertDialogDescription>
              Tindakan ini tidak dapat dibatalkan. Ini akan menghapus data muzakki secara permanen.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive hover:bg-destructive/90">Hapus</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
