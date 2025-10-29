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
    { id: 'tx-1', name: 'Ahmad Dahlan', type: 'Penerimaan', category: 'Zakat Maal', amount: 2500000, zakatType: 'maal', transactionDate: Timestamp.fromDate(new Date('2024-05-01T10:00:00')), source: 'internal', muzakkiId: 'muzakki-1'},
    { id: 'tx-2', name: 'Budi Santoso', type: 'Penerimaan', category: 'Zakat Fitrah', amount: 45000, zakatType: 'fitrah', transactionDate: Timestamp.fromDate(new Date('2024-05-05T15:30:00')), source: 'internal', muzakkiId: 'muzakki-2' },
    { id: 'tx-3', name: 'Donasi Publik', type: 'Penerimaan', category: 'Zakat Maal', amount: 500000, zakatType: 'maal', transactionDate: Timestamp.fromDate(new Date('2024-04-10T11:00:00')), source: 'public', email: "hamba@allah.com" },
    { id: 'tx-4', name: 'Keluarga Pak RT', type: 'Penyaluran', category: 'Bantuan Sembako', amount: 500000, zakatType: 'maal', transactionDate: Timestamp.fromDate(new Date('2024-04-12T14:00:00')), mustahikId: 'mustahik-1' },
    { id: 'tx-5', name: 'Donasi Publik', type: 'Penerimaan', category: 'Zakat Fitrah', amount: 90000, zakatType: 'fitrah', transactionDate: Timestamp.fromDate(new Date('2024-03-15T09:00:00')), source: 'public', email: "siti@aminah.com" },
    { id: 'tx-6', name: 'Ibu Janda', type: 'Penyaluran', category: 'Bantuan Tunai', amount: 1000000, zakatType: 'maal', transactionDate: Timestamp.fromDate(new Date('2024-03-20T16:00:00')), mustahikId: 'mustahik-2' },
    { id: 'tx-7', name: 'Citra Lestari', type: 'Penerimaan', category: 'Zakat Maal', amount: 1200000, zakatType: 'maal', transactionDate: Timestamp.fromDate(new Date('2024-02-22T13:20:00')), source: 'internal', muzakkiId: 'muzakki-3' },
    { id: 'tx-8', name: 'Anak Yatim Piatu', type: 'Penyaluran', category: 'Bantuan Pendidikan', amount: 750000, zakatType: 'maal', transactionDate: Timestamp.fromDate(new Date('2024-02-25T11:00:00')), mustahikId: 'mustahik-3' },
];


export async function seedDatabase(db: Firestore) {
  // Prevent seeding if data already exists
  const transactionsCheckCollection = collection(db, 'zakat_transactions');
  const snapshot = await getDocs(transactionsCheckCollection);
  if (!snapshot.empty) {
    throw new Error('Database already contains data. Seeding aborted.');
  }

  const batch = writeBatch(db);

  // Add Muzakkis
  const muzakkisCollection = collection(db, 'muzakkis');
  sampleMuzakkis.forEach(muzakki => {
    const docRef = doc(muzakkisCollection, muzakki.id);
    batch.set(docRef, { ...muzakki, createdAt: Timestamp.now() });
  });

  // Add Mustahiks
  const mustahiksCollection = collection(db, 'mustahiks');
  sampleMustahiks.forEach(mustahik => {
    const docRef = doc(mustahiksCollection, mustahik.id);
    batch.set(docRef, { ...mustahik, createdAt: Timestamp.now() });
  });

  // Add Zakat Transactions
  const transactionsCollection = collection(db, 'zakat_transactions');
  sampleTransactions.forEach(transaction => {
    const {id, ...trans} = transaction;
    const docRef = doc(transactionsCollection, id); // Use explicit ID
    batch.set(docRef, trans);
  });
  
  // Commit the batch
  await batch.commit();
}
