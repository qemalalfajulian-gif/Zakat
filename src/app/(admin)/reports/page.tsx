'use client';

import { ReportGenerator } from '@/components/reports/report-generator';
import { AiReportGenerator } from '@/components/reports/ai-report-generator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ReportsPage() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Laporan Berbasis AI dari File</CardTitle>
          <CardDescription>
            Unggah file data (misalnya, XML) untuk menghasilkan laporan ringkas secara otomatis menggunakan AI.
            AI akan mencoba menganalisis konten file untuk mengekstrak total penerimaan, penyaluran, dan jumlah transaksi.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AiReportGenerator />
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Laporan dari Database Langsung</CardTitle>
          <CardDescription>
            Ringkasan data penerimaan dan penyaluran zakat yang tercatat di sistem Firestore.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ReportGenerator />
        </CardContent>
      </Card>

    </div>
  );
}
