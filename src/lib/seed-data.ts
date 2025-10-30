import { Timestamp, Firestore, collection, getDocs, writeBatch, doc } from 'firebase/firestore';

export const sampleMuzakkis = [
  { id: 'muzakki-1', name: 'Ahmad Dahlan', address: 'Jl. Merdeka 1, Jakarta', phone: '081234567890' },
  { id: 'muzakki-2', name: 'Budi Santoso', address: 'Jl. Pahlawan 2, Surabaya', phone: '082345678901' },
  { id: 'muzakki-3', name: 'Citra Lestari', address: 'Jl. Diponegoro 3, Bandung', phone: '083456789012' },
];

export const sampleMustahiks = [
  { id: 'mustahik-1', name: 'Keluarga Pak RT', category: 'Fakir', address: 'Kampung Melayu, RT 01' },
  { id: 'mustahik-2', name: 'Ibu Janda', category: 'Miskin', address: 'Jl. Kenangan Indah Blok A' },
  { id: 'mustahik-3', name: 'Anak Yatim Piatu', category: 'Ibnu Sabil', address: 'Panti Asuhan Al-Ikhlas' },
  { id: 'mustahik-4', name: 'Pengurus Masjid', category: 'Amil', address: 'Masjid Jami Al-Hidayah' },
];

export const sampleTransactions = [
    { id: 'tx-1', name: 'Ahmad Dahlan', type: 'Penerimaan', category: 'Zakat Maal', amount: 2500000, zakatType: 'maal', transactionDate: Timestamp.fromDate(new Date('2024-05-01T10:00:00')), source: 'internal', muzakkiId: 'muzakki-1', status: 'success'},
    { id: 'tx-2', name: 'Budi Santoso', type: 'Penerimaan', category: 'Zakat Fitrah', amount: 45000, zakatType: 'fitrah', transactionDate: Timestamp.fromDate(new Date('2024-05-05T15:30:00')), source: 'internal', muzakkiId: 'muzakki-2', status: 'success' },
    { id: 'tx-3', name: 'Donasi Publik', type: 'Penerimaan', category: 'Zakat Maal', amount: 500000, zakatType: 'maal', transactionDate: Timestamp.fromDate(new Date('2024-04-10T11:00:00')), source: 'public', email: "hamba@allah.com", status: 'pending' },
    { id: 'tx-4', name: 'Keluarga Pak RT', type: 'Penyaluran', category: 'Bantuan Sembako', amount: 500000, zakatType: 'maal', transactionDate: Timestamp.fromDate(new Date('2024-04-12T14:00:00')), mustahikId: 'mustahik-1', status: 'success' },
    { id: 'tx-5', name: 'Donasi Publik', type: 'Penerimaan', category: 'Zakat Fitrah', amount: 90000, zakatType: 'fitrah', transactionDate: Timestamp.fromDate(new Date('2024-03-15T09:00:00')), source: 'public', email: "siti@aminah.com", status: 'pending' },
    { id: 'tx-6', name: 'Ibu Janda', type: 'Penyaluran', category: 'Bantuan Tunai', amount: 1000000, zakatType: 'maal', transactionDate: Timestamp.fromDate(new Date('2024-03-20T16:00:00')), mustahikId: 'mustahik-2', status: 'success' },
    { id: 'tx-7', name: 'Citra Lestari', type: 'Penerimaan', category: 'Zakat Maal', amount: 1200000, zakatType: 'maal', transactionDate: Timestamp.fromDate(new Date('2024-02-22T13:20:00')), source: 'internal', muzakkiId: 'muzakki-3', status: 'success' },
    { id: 'tx-8', name: 'Anak Yatim Piatu', type: 'Penyaluran', category: 'Bantuan Pendidikan', amount: 750000, zakatType: 'maal', transactionDate: Timestamp.fromDate(new Date('2024-02-25T11:00:00')), mustahikId: 'mustahik-3', status: 'success' },
];


async function isCollectionEmpty(db: Firestore, collectionName: string): Promise<boolean> {
  const collectionRef = collection(db, collectionName);
  const snapshot = await getDocs(collectionRef);
  return snapshot.empty;
}

export async function seedDatabase(db: Firestore) {
  const batch = writeBatch(db);
  let operationsCount = 0;

  // Seed Muzakkis if empty
  if (await isCollectionEmpty(db, 'muzakkis')) {
    console.log('Seeding muzakkis...');
    const muzakkisCollection = collection(db, 'muzakkis');
    sampleMuzakkis.forEach(muzakki => {
      const docRef = doc(muzakkisCollection, muzakki.id);
      batch.set(docRef, { ...muzakki, createdAt: Timestamp.now() });
      operationsCount++;
    });
  }

  // Seed Mustahiks if empty
  if (await isCollectionEmpty(db, 'mustahiks')) {
    console.log('Seeding mustahiks...');
    const mustahiksCollection = collection(db, 'mustahiks');
    sampleMustahiks.forEach(mustahik => {
      const docRef = doc(mustahiksCollection, mustahik.id);
      batch.set(docRef, { ...mustahik, createdAt: Timestamp.now() });
      operationsCount++;
    });
  }

  // Seed Zakat Transactions if empty
  if (await isCollectionEmpty(db, 'zakat_transactions')) {
    console.log('Seeding zakat_transactions...');
    const transactionsCollection = collection(db, 'zakat_transactions');
    sampleTransactions.forEach(transaction => {
      const {id, ...trans} = transaction;
      const docRef = doc(transactionsCollection, id); // Use explicit ID
      batch.set(docRef, trans);
      operationsCount++;
    });
  }

  if (operationsCount > 0) {
    console.log(`Committing ${operationsCount} seed operations.`);
    await batch.commit();
    return { seeded: true, count: operationsCount };
  }
  
  console.log('All collections already have data. No seeding performed.');
  return { seeded: false, count: 0 };
}
