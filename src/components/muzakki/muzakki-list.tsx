'use client';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import type { Muzakki } from '@/app/(admin)/muzakki/page';
import { sampleMuzakkis } from '@/lib/seed-data';

interface MuzakkiListProps {
  onEdit: (muzakki: Muzakki) => void;
}

export function MuzakkiList({ onEdit }: MuzakkiListProps) {
  const muzakkis: Muzakki[] = sampleMuzakkis;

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
        {muzakkis && muzakkis.length > 0
          ? muzakkis.map((muzakki) => (
              <TableRow key={muzakki.id}>
                <TableCell className="font-medium">{muzakki.name}</TableCell>
                <TableCell>{muzakki.address || '-'}</TableCell>
                <TableCell>{muzakki.phone || '-'}</TableCell>
                <TableCell className="text-right">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="ghost" size="icon" disabled>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-40">
                        <Button variant="ghost" className="w-full justify-start" onClick={() => onEdit(muzakki)}>
                          <Pencil className="mr-2 h-4 w-4" /> Edit
                        </Button>
                          <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" /> Hapus
                          </Button>
                      </PopoverContent>
                    </Popover>
                </TableCell>
              </TableRow>
            ))
          : <TableRow><TableCell colSpan={4} className="h-24 text-center">Belum ada data muzakki.</TableCell></TableRow>}
      </TableBody>
    </Table>
  );
}
