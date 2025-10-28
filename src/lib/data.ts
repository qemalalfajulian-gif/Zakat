export type Transaction = {
  id: string;
  name: string;
  type: 'Penerimaan' | 'Penyaluran';
  category: 'Zakat Fitrah' | 'Zakat Maal' | 'Infaq';
  amount: number;
  date: string;
};

export const transactions: Transaction[] = [
    { id: 'TRX001', name: 'Abdullah', type: 'Penerimaan', category: 'Zakat Maal', amount: 500000, date: '2024-05-01' },
    { id: 'TRX002', name: 'Fatimah', type: 'Penerimaan', category: 'Zakat Fitrah', amount: 50000, date: '2024-05-10' },
    { id: 'TRX003', name: 'Penyaluran Desa A', type: 'Penyaluran', category: 'Infaq', amount: 1000000, date: '2024-05-12' },
    { id: 'TRX004', name: 'Ahmad', type: 'Penerimaan', category: 'Zakat Maal', amount: 250000, date: '2024-05-15' },
    { id: 'TRX005', name: 'Penyaluran Panti Asuhan', type: 'Penyaluran', category: 'Zakat Fitrah', amount: 750000, date: '2024-05-20' },
];

export type Muzakki = {
    id: string;
    name: string;
    address: string;
    phone: string;
};

export const muzakki: Muzakki[] = [
    { id: 'MZK001', name: 'Ahmad Prasetyo', address: 'Jl. Merdeka No. 10, Jakarta', phone: '081234567890' },
    { id: 'MZK002', name: 'Siti Aminah', address: 'Jl. Pahlawan No. 5, Surabaya', phone: '081298765432' },
    { id: 'MZK003', name: 'Budi Santoso', address: 'Jl. Sudirman No. 1, Bandung', phone: '085612345678' },
];

export type Mustahik = {
    id: string;
    name: string;
    category: 'Fakir' | 'Miskin' | 'Amil' | 'Mualaf' | 'Riqab' | 'Gharimin' | 'Fisabilillah' | 'Ibnu Sabil';
    address: string;
};

export const mustahikCategories: Mustahik['category'][] = [
    'Fakir', 
    'Miskin', 
    'Amil', 
    'Mualaf', 
    'Riqab', 
    'Gharimin', 
    'Fisabilillah', 
    'Ibnu Sabil'
];


export const mustahik: Mustahik[] = [
    { id: 'MST001', name: 'Keluarga Pak Budi', category: 'Miskin', address: 'Jl. Kenanga No. 15, Jakarta' },
    { id: 'MST002', name: 'Ibu Aisyah', category: 'Fakir', address: 'Jl. Melati No. 20, Surabaya' },
    { id: 'MST003', name: 'Panti Asuhan Al-Ikhlas', category: 'Fisabilillah', address: 'Jl. Mawar No. 5, Bandung' },
];

export const chartData = [
  { date: "Jan", "Zakat Maal": 2300000, "Zakat Fitrah": 450000 },
  { date: "Feb", "Zakat Maal": 1800000, "Zakat Fitrah": 300000 },
  { date: "Mar", "Zakat Maal": 3200000, "Zakat Fitrah": 600000 },
  { date: "Apr", "Zakat Maal": 4500000, "Zakat Fitrah": 1200000 },
  { date: "May", "Zakat Maal": 2900000, "Zakat Fitrah": 350000 },
  { date: "Jun", "Zakat Maal": 3500000, "Zakat Fitrah": 550000 },
];
