
export type ContentValue = {
    id: string;
    label: string;
    description: string;
    type: 'string' | 'text';
    value: string;
    markdown?: boolean;
};

export type ContentSection = {
    id: string;
    title: string;
    description: string;
    values: ContentValue[];
};

export type ContentPage = {
    id: string;
    title: string;
    path: string;
    sections: ContentSection[];
};

export const contentConfig: ContentPage[] = [
    {
        id: 'home',
        title: 'Halaman Beranda',
        path: '/',
        sections: [
            {
                id: 'hero',
                title: 'Bagian Hero (Utama)',
                description: 'Judul utama dan deskripsi singkat di bagian atas halaman.',
                values: [
                    { id: 'mainTitle', label: 'Judul Utama', description: '', type: 'string', value: 'Sucikan Harta, Tumbuhkan Berkah' },
                    { id: 'mainDescription', label: 'Deskripsi Utama', description: '', type: 'text', value: 'Tunaikan zakat Anda dengan mudah, cepat, dan amanah. Salurkan kebaikan Anda kepada mereka yang membutuhkan melalui SIMZAKAT.' },
                ],
            },
            {
                id: 'why-us',
                title: 'Bagian "Mengapa Kami?"',
                description: 'Judul dan poin-poin keunggulan berzakat melalui platform Anda.',
                values: [
                    { id: 'title', label: 'Judul Bagian', description: '', type: 'string', value: 'Mengapa Berzakat Melalui SIMZAKAT?' },
                    { id: 'description', label: 'Deskripsi Bagian', description: '', type: 'text', value: 'Kami memastikan setiap donasi yang Anda berikan dikelola secara profesional dan disalurkan kepada yang berhak.' },
                    { id: 'point1Title', label: 'Judul Poin 1', description: '', type: 'string', value: 'Amanah & Terpercaya' },
                    { id: 'point1Description', label: 'Deskripsi Poin 1', description: '', type: 'text', value: 'Dikelola oleh lembaga yang berkompeten untuk memastikan zakat Anda sampai kepada yang membutuhkan.' },
                    { id: 'point2Title', label: 'Judul Poin 2', description: '', type: 'string', value: 'Tepat Sasaran' },
                    { id: 'point2Description', label: 'Deskripsi Poin 2', description: '', type: 'text', value: 'Penyaluran zakat dilakukan setelah verifikasi mendalam untuk memastikan mustahik yang tepat.' },
                    { id: 'point3Title', label: 'Judul Poin 3', description: '', type: 'string', value: 'Mudah & Cepat' },
                    { id: 'point3Description', label: 'Deskripsi Poin 3', description: '', type: 'text', value: 'Proses pembayaran zakat yang sederhana dan cepat, dapat dilakukan kapan saja dan di mana saja.' },
                ],
            },
            {
                id: 'explore',
                title: 'Bagian "Jelajahi SIMZAKAT"',
                description: 'Judul dan deskripsi untuk bagian yang menampilkan berbagai halaman CTA (Call to Action).',
                values: [
                    { id: 'title', label: 'Judul Bagian', description: '', type: 'string', value: 'Jelajahi SIMZAKAT Digital' },
                    { id: 'description', label: 'Deskripsi Bagian', description: '', type: 'text', value: 'Temukan bagaimana kami mengelola amanah Anda melalui pilar-pilar utama kami.' },
                ],
            },
             {
                id: 'programs',
                title: 'Bagian "Program Penyaluran"',
                description: 'Judul, deskripsi, dan detail untuk setiap program penyaluran.',
                values: [
                    { id: 'title', label: 'Judul Bagian', description: '', type: 'string', value: 'Program Penyaluran Kami' },
                    { id: 'description', label: 'Deskripsi Bagian', description: '', type: 'text', value: 'Dana zakat, infaq, dan sedekah yang Anda titipkan kami salurkan melalui program-program yang berdampak luas.' },
                    { id: 'program1Title', label: 'Judul Program 1', description: '', type: 'string', value: 'Bantuan Pendidikan' },
                    { id: 'program1Description', label: 'Deskripsi Program 1', description: '', type: 'text', value: 'Memberikan beasiswa, bantuan perlengkapan sekolah, dan program bimbingan untuk anak-anak dari keluarga kurang mampu.' },
                    { id: 'program2Title', label: 'Judul Program 2', description: '', type: 'string', value: 'Layanan Kesehatan' },
                    { id: 'program2Description', label: 'Deskripsi Program 2', description: '', type: 'text', value: 'Menyediakan akses pengobatan gratis, layanan ambulans, serta program kesehatan preventif bagi dhuafa.' },
                    { id: 'program3Title', label: 'Judul Program 3', description: '', type: 'string', value: 'Pemberdayaan Ekonomi' },
                    { id: 'program3Description', label: 'Deskripsi Program 3', description: '', type: 'text', value: 'Bantuan modal usaha, pelatihan keterampilan, dan pendampingan untuk menciptakan kemandirian ekonomi bagi mustahik.' },
                ],
            },
        ]
    },
    // Future pages like 'program', 'layanan', etc. can be added here
];

// Helper function to get default content for a page
export const getDefaultContent = (pageId: string) => {
    const page = contentConfig.find(p => p.id === pageId);
    if (!page) return {};
    
    const content: { [key: string]: any } = {};
    page.sections.forEach(section => {
        content[section.id] = {};
        section.values.forEach(value => {
            content[section.id][value.id] = value.value;
        });
    });
    return content;
};
