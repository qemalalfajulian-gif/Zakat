import { QuickActions } from '@/components/dashboard/quick-actions';
import { SeedDatabaseCard } from '@/components/dashboard/seed-database-card';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <SeedDatabaseCard />
      <Card>
          <CardHeader>
            <CardTitle className="font-headline">Dasbor Stabil</CardTitle>
            <CardDescription>
              Fitur pembacaan data dinonaktifkan untuk mencegah error. Anda masih dapat menggunakan menu "Akses Cepat" dan menu sidebar untuk menambah data baru.
            </CardDescription>
          </CardHeader>
      </Card>
      <QuickActions />
      {/* 
        The following components have been removed to prevent "Missing or insufficient permissions" errors
        as they attempt to read collections from Firestore.
        - <StatsCards />
        - <ZakatChart />
        - <RecentTransactions />
      */}
    </div>
  );
}
