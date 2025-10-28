export type Transaction = {
  id: string;
  name: string;
  type: 'Penerimaan' | 'Penyaluran';
  category: 'Zakat Fitrah' | 'Zakat Maal' | 'Infaq';
  amount: number;
  date: string;
};

export const transactions: Transaction[] = [
  { id: '1', name: 'Ahmad Fauzi', type: 'Penerimaan', category: 'Zakat Fitrah', amount: 45000, date: '2024-04-05' },
  { id: '2', name: 'Siti Aminah', type: 'Penerimaan', category: 'Zakat Maal', amount: 250000, date: '2024-04-05' },
  { id: '3', name: 'Distribusi ke Panti Asuhan', type: 'Penyaluran', category: 'Zakat Fitrah', amount: 500000, date: '2024-04-06' },
  { id: '4', name: 'Budi Hartono', type: 'Penerimaan', category: 'Zakat Maal', amount: 1500000, date: '2024-04-07' },
  { id: '5', name: 'Bantuan Fakir Miskin', type: 'Penyaluran', category: 'Zakat Maal', amount: 1000000, date: '2024-04-08' },
  { id: '6', name: 'Lina Marlina', type: 'Penerimaan', category: 'Zakat Fitrah', amount: 45000, date: '2024-04-08' },
  { id: '7', name: 'Hamba Allah', type: 'Penerimaan', category: 'Infaq', amount: 100000, date: '2024-04-09' },
  { id: '8', name: 'Renovasi Masjid', type: 'Penyaluran', category: 'Infaq', amount: 750000, date: '2024-04-10' },
];

export type Muzakki = {
    id: string;
    name: string;
    address: string;
    phone: string;
};

export const muzakki: Muzakki[] = [
    { id: 'M001', name: 'Ahmad Fauzi', address: 'Jl. Merdeka 1, Jakarta', phone: '081234567890' },
    { id: 'M002', name: 'Siti Aminah', address: 'Jl. Sudirman 2, Bandung', phone: '081234567891' },
    { id: 'M003', name: 'Budi Hartono', address: 'Jl. Thamrin 3, Surabaya', phone: '081234567892' },
    { id: 'M004', name: 'Lina Marlina', address: 'Jl. Gatot Subroto 4, Medan', phone: '081234567893' },
    { id: 'M005', name: 'Agus Setiawan', address: 'Jl. Pahlawan 5, Semarang', phone: '081234567894' },
];

export type Mustahik = {
    id: string;
    name: string;
    category: 'Fakir' | 'Miskin' | 'Amil' | 'Mualaf' | 'Riqab' | 'Gharimin' | 'Fisabilillah' | 'Ibnu Sabil';
    address: string;
};

export const mustahik: Mustahik[] = [
    { id: 'H001', name: 'Keluarga Pak Somad', category: 'Fakir', address: 'Kampung Melayu, Jakarta' },
    { id: 'H002', name: 'Panti Asuhan Al-Ikhlas', category: 'Fisabilillah', address: 'Jl. Damai 5, Surabaya' },
    { id: 'H003', name: 'Ibu Fatimah (Janda)', category: 'Miskin', address: 'Gang Sempit No. 10, Bandung' },
    { id: 'H004', name: 'Yayasan Mualaf Center', category: 'Mualaf', address: 'Jl. Hijrah 1, Medan' },
];

export const chartData = [
  { date: "Jan", "Zakat Maal": 2300000, "Zakat Fitrah": 450000 },
  { date: "Feb", "Zakat Maal": 1800000, "Zakat Fitrah": 300000 },
  { date: "Mar", "Zakat Maal": 3200000, "Zakat Fitrah": 600000 },
  { date: "Apr", "Zakat Maal": 4500000, "Zakat Fitrah": 1200000 },
  { date: "May", "Zakat Maal": 2900000, "Zakat Fitrah": 350000 },
  { date: "Jun", "Zakat Maal": 3500000, "Zakat Fitrah": 550000 },
];
