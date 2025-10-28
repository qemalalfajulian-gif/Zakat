import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Download } from 'lucide-react';
import { AppLayout } from '@/components/layout/app-layout';

export default function ReportsPage() {
  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Laporan Pengelolaan Zakat</CardTitle>
            <CardDescription>Hasilkan laporan periodik dalam format PDF atau Excel.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row gap-4">
            <Button>
              <Download className="mr-2 h-4 w-4" />
              Unduh Laporan PDF
            </Button>
            <Button>
              <Download className="mr-2 h-4 w-4" />
              Unduh Laporan Excel
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
