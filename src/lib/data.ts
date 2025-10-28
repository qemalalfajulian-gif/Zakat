export type Transaction = {
  id: string;
  name: string;
  type: 'Penerimaan' | 'Penyaluran';
  category: 'Zakat Fitrah' | 'Zakat Maal' | 'Infaq';
  amount: number;
  date: string;
};

// Data akan dikelola melalui Firestore, array ini bisa dikosongkan atau dihapus.
export const transactions: Transaction[] = [];

export type Muzakki = {
    id: string;
    name: string;
    address: string;
    phone: string;
};

// Data akan dikelola melalui Firestore, array ini bisa dikosongkan atau dihapus.
export const muzakki: Muzakki[] = [];

export type Mustahik = {
    id: string;
    name: string;
    category: 'Fakir' | 'Miskin' | 'Amil' | 'Mualaf' | 'Riqab' | 'Gharimin' | 'Fisabilillah' | 'Ibnu Sabil';
    address: string;
};

// Data akan dikelola melalui Firestore, array ini bisa dikosongkan atau dihapus.
export const mustahik: Mustahik[] = [];

export const chartData = [
  { date: "Jan", "Zakat Maal": 2300000, "Zakat Fitrah": 450000 },
  { date: "Feb", "Zakat Maal": 1800000, "Zakat Fitrah": 300000 },
  { date: "Mar", "Zakat Maal": 3200000, "Zakat Fitrah": 600000 },
  { date: "Apr", "Zakat Maal": 4500000, "Zakat Fitrah": 1200000 },
  { date: "May", "Zakat Maal": 2900000, "Zakat Fitrah": 350000 },
  { date: "Jun", "Zakat Maal": 3500000, "Zakat Fitrah": 550000 },
];
