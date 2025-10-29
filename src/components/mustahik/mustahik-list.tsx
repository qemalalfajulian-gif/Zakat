'use client';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import type { Mustahik } from '@/app/(admin)/mustahik/page';
import { Badge } from '../ui/badge';
import { sampleMustahiks } from '@/lib/seed-data';

interface MustahikListProps {
  onEdit: (mustahik: Mustahik) => void;
}

export function MustahikList({ onEdit }: MustahikListProps) {
  const mustahiks: Mustahik[] = sampleMustahiks;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Nama</TableHead>
          <TableHead>Alamat</TableHead>
          <TableHead>Kategori</TableHead>
          <TableHead className="text-right">Aksi</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {mustahiks && mustahiks.length > 0
          ? mustahiks.map((mustahik) => (
              <TableRow key={mustahik.id}>
                <TableCell className="font-medium">{mustahik.name}</TableCell>
                <TableCell>{mustahik.address || '-'}</TableCell>
                <TableCell><Badge variant="outline">{mustahik.category}</Badge></TableCell>
                <TableCell className="text-right">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="ghost" size="icon" disabled>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-40">
                        <Button variant="ghost" className="w-full justify-start" onClick={() => onEdit(mustahik)}>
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
          : <TableRow><TableCell colSpan={4} className="h-24 text-center">Belum ada data mustahik.</TableCell></TableRow>}
      </TableBody>
    </Table>
  );
}
