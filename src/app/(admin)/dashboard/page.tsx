import { StatsCards } from '@/components/dashboard/stats-cards';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { ZakatChart } from '@/components/dashboard/zakat-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { SeedDatabaseCard } from '@/components/dashboard/seed-database-card';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <SeedDatabaseCard />
      <StatsCards />
      <QuickActions />
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
        <div className="xl:col-span-3">
          <ZakatChart />
        </div>
        <div className="xl:col-span-2">
          <RecentTransactions />
        </div>
      </div>
    </div>
  );
}
