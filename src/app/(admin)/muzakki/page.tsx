'use client';

import { useState } from 'react';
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
import { muzakki as staticMuzakki } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

export type Muzakki = {
  id: string;
  name: string;
  address?: string;
  phone?: string;
};

export default function MuzakkiPage() {
  const [open, setOpen] = useState(false);
  const [editingMuzakki, setEditingMuzakki] = useState<Muzakki | null>(null);
  const [muzakkiData, setMuzakkiData] = useState<Muzakki[]>(staticMuzakki);
  const [address, setAddress] = useState('');
  const { toast } = useToast();

  const handleDialogOpen = (muzakki: Muzakki | null) => {
    setEditingMuzakki(muzakki);
    setAddress(muzakki?.address || '');
    setOpen(true);
  };

  const handleDelete = (id: string) => {
    setMuzakkiData(muzakkiData.filter(m => m.id !== id));
  };
  
  const handleTrackLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            // Using a free, no-key reverse geocoding service (Nominatim)
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
            );
            const data = await response.json();
            if (data && data.display_name) {
              setAddress(data.display_name);
              toast({
                title: 'Lokasi Ditemukan',
                description: 'Alamat berhasil diambil dari lokasi Anda.',
              });
            } else {
              throw new Error('Alamat tidak ditemukan.');
            }
          } catch (error) {
            console.error('Error reverse geocoding:', error);
            setAddress(`Lat: ${latitude}, Lon: ${longitude}`);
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
              {muzakkiData && muzakkiData.length > 0 ? (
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
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">Nama</Label>
              <Input id="name" defaultValue={editingMuzakki?.name} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="address" className="text-right">Alamat</Label>
              <div className="col-span-3 flex items-center gap-2">
                <Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} className="w-full" />
                <Button type="button" variant="outline" size="icon" onClick={handleTrackLocation}>
                  <MapPin className="h-4 w-4" />
                  <span className="sr-only">Lacak Lokasi</span>
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="phone" className="text-right">No. Telepon</Label>
              <Input id="phone" defaultValue={editingMuzakki?.phone} className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary">Batal</Button>
            </DialogClose>
            <Button type="submit">Simpan</Button>
          </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
