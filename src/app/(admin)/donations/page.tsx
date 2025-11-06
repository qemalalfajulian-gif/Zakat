'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { useState } from 'react';
import { useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';

export default function DonationsPage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const firestore = useFirestore();

  const donationsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'zakat_transactions'), where('source', '==', 'public'));
  }, [firestore]);


  const handleDataChange = () => {
    setRefreshTrigger(prev => prev + 1);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Donasi Publik</CardTitle>
        <CardDescription>Daftar transaksi zakat yang diterima dari pengunjung website publik.</CardDescription>
      </CardHeader>
      <CardContent>
        <RecentTransactions 
            key={`donations-${refreshTrigger}`} 
            customQuery={donationsQuery}
            queryLimit={100} // Show more on this dedicated page
            showAllLink={false}
            onDataChange={handleDataChange}
        />
      </CardContent>
    </Card>
  );
}
