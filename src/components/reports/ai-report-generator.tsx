'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileInput } from '@/components/ui/file-input';
import { generateReportFromFile } from '@/ai/flows/report-flow';
import { type ReportOutput } from '@/types/report-types';
import { Loader2, FileUp, BrainCircuit } from 'lucide-react';

export function AiReportGenerator() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<ReportOutput | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setReport(null);
      setError(null);
    }
  };

  const handleGenerateReport = async () => {
    if (!file) {
      setError('Silakan pilih file terlebih dahulu.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setReport(null);

    try {
      const reader = new FileReader();
      reader.onload = async (event) => {
        const fileContent = event.target?.result as string;
        const result = await generateReportFromFile({ fileContent });
        setReport(result);
      };
      reader.onerror = () => {
        setError('Gagal membaca file.');
      };
      reader.readAsText(file, 'UTF-8');
    } catch (err: any) {
      setError(err.message || 'Gagal menghasilkan laporan dari AI.');
    } finally {
      setIsLoading(false);
    }
  };
  
    const formatCurrency = (amount: number, currency: string = 'IDR') => {
        return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 0,
        }).format(amount);
    };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <FileInput onChange={handleFileChange} accept=".xml, .txt, .csv, .pdf, .xls, .xlsx" />
        <Button onClick={handleGenerateReport} disabled={!file || isLoading} className="w-full sm:w-auto">
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <FileUp className="mr-2 h-4 w-4" />
          )}
          Buat Laporan dari File
        </Button>
      </div>

      {error && (
        <Card className="border-destructive bg-destructive/10">
          <CardHeader>
            <CardTitle className="text-destructive text-lg">Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-destructive">{error}</p>
          </CardContent>
        </Card>
      )}

      {report && (
        <Card className="border-primary/20 bg-primary/5 animate-in fade-in-0 zoom-in-95">
           <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
                <BrainCircuit />
                Hasil Analisis AI
            </CardTitle>
            <CardDescription>
                Laporan ini dihasilkan oleh AI berdasarkan konten file <span className="font-bold text-primary">{file?.name}</span>.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20">
                  <p className="text-sm font-medium text-green-700 dark:text-green-400">Total Penerimaan</p>
                  <p className="text-2xl font-bold text-green-800 dark:text-green-300">{formatCurrency(report.totalPenerimaan, report.currency)}</p>
              </div>
               <div className="p-4 rounded-lg bg-red-50 dark:bg-red-900/20">
                  <p className="text-sm font-medium text-red-700 dark:text-red-400">Total Penyaluran</p>
                  <p className="text-2xl font-bold text-red-800 dark:text-red-300">{formatCurrency(report.totalPenyaluran, report.currency)}</p>
              </div>
               <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                  <p className="text-sm font-medium text-blue-700 dark:text-blue-400">Jumlah Transaksi</p>
                  <p className="text-2xl font-bold text-blue-800 dark:text-blue-300">{report.transactionCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
