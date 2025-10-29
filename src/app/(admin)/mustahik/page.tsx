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
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mustahikCategories, mustahik as staticMustahik } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';


export type Mustahik = {
  id: string;
  name: string;
  category: 'Fakir' | 'Miskin' | 'Amil' | 'Mualaf' | 'Riqab' | 'Gharimin' | 'Fisabilillah' | 'Ibnu Sabil';
  address?: string;
};

export default function MustahikPage() {
  const [open, setOpen] = useState(false);
  const [editingMustahik, setEditingMustahik] = useState<Mustahik | null>(null);
  const [mustahikData, setMustahikData] = useState<Mustahik[]>(staticMustahik);
  const [address, setAddress] = useState('');
  const { toast } = useToast();

  const handleDialogOpen = (mustahik: Mustahik | null) => {
    setEditingMustahik(mustahik);
    setAddress(mustahik?.address || '');
    setOpen(true);
  };

  const handleDelete = (id: string) => {
    setMustahikData(mustahikData.filter(m => m.id !== id));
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
            <CardTitle className="font-headline">Data Mustahik</CardTitle>
            <CardDescription>Daftar semua mustahik (penerima zakat) yang terdaftar.</CardDescription>
          </div>
          <Button onClick={() => handleDialogOpen(null)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Tambah Mustahik
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead className="hidden md:table-cell">Alamat</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mustahikData && mustahikData.length > 0 ? (
                mustahikData.map((m) => (
                  <TableRow key={m.id}>
                    <TableCell className="font-medium">{m.name}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{m.category}</Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{m.address}</TableCell>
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
                                Tindakan ini tidak dapat dibatalkan. Ini akan menghapus data mustahik secara permanen.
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
                  <TableCell colSpan={4} className="text-center">Belum ada data mustahik.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{editingMustahik ? 'Edit Mustahik' : 'Tambah Mustahik Baru'}</DialogTitle>
            <DialogDescription>
              {editingMustahik ? 'Ubah informasi mustahik di bawah ini.' : 'Isi detail untuk mustahik baru.'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">Nama</Label>
              <div className="col-span-3">
                <Input id="name" defaultValue={editingMustahik?.name} className="w-full" />
              </div>
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category" className="text-right">Kategori</Label>
              <div className="col-span-3">
                  <Select defaultValue={editingMustahik?.category}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      {mustahikCategories.map(cat => (
                         <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
              </div>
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
