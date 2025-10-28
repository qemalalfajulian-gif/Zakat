import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AppLayout } from '@/components/layout/app-layout';

export default function SettingsPage() {
  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Pengaturan</CardTitle>
            <CardDescription>Kelola pengaturan aplikasi Anda di sini.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Konten pengaturan akan ditambahkan di sini.</p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
