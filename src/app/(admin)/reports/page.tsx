'use client';

import { ReportGenerator } from '@/components/reports/report-generator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ReportsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Laporan Pengelolaan Zakat</CardTitle>
        <CardDescription>
          Ringkasan data penerimaan dan penyaluran zakat yang tercatat di sistem.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ReportGenerator />
      </CardContent>
    </Card>
  );
}
