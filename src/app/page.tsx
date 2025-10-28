import { StatsCards } from '@/components/dashboard/stats-cards';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { ZakatChart } from '@/components/dashboard/zakat-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { AppLayout } from '@/components/layout/app-layout';

export default function DashboardPage() {
  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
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
    </AppLayout>
  );
}
