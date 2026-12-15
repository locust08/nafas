// BugHerd #85: News & Media listing items. Tabs: News, Media Coverage, Events, Blog.
// Headlines of external coverage stay in the outlet's original language. Items without a date sort last.
export type NewsTab = 'news' | 'media' | 'events' | 'blog';
export type NewsItem = {
  id: string;
  tab: NewsTab;
  title: string;
  date?: string;
  outlet?: string;
  url?: string;
  slug?: string;
  image: string;
  excerpt: { ms: string; en: string };
};

export const newsItems: NewsItem[] = [
  {
    id: 'pengiktirafan-kecemerlangan-operasi', tab: 'news', slug: 'pengiktirafan-kecemerlangan-operasi', image: '/sites/nafas/assets/371c-851a-4b26d6336a36e7952c542973e5ce1fee.webp',
    title: '', // taken from the article data of each language
    excerpt: { ms: '', en: '' },
  },
  {
    id: 'bharian-npe', tab: 'media', outlet: 'Berita Harian', date: '2026-09-03', image: '/sites/nafas/news/bharian-premium-care.webp',
    url: 'https://www.bharian.com.my/amp/berita/nasional/2026/09/1617758/nafas-hasil-baja-premium-teknologi-npe-tingkat-hasil-tanaman',
    title: 'NAFAS hasil baja premium teknologi NPE tingkat hasil tanaman',
    excerpt: {
      ms: 'NAFAS melancarkan baja Premium Care berteknologi NPE di MAHA 2026 dan memeterai perjanjian penyelidikan dua tahun dengan MARDI.',
      en: 'NAFAS launched its NPE-technology Premium Care fertiliser at MAHA 2026 and signed a two-year research agreement with MARDI.',
    },
  },
  {
    id: 'sinarharian-buku-panduan', tab: 'media', outlet: 'Sinar Harian', date: '2026-05-18', image: '/sites/nafas/news/sinarharian-buku-panduan.webp',
    url: 'https://www.sinarharian.com.my/ampArticle/780544',
    title: 'NAFAS Bajakimia lancar buku panduan pembajaan',
    excerpt: {
      ms: 'Buku panduan pembajaan tanaman komoditi, hasil kerjasama dengan UiTM Melaka kampus Jasin, dilancarkan di festival Agro Madani Peladang, Muar.',
      en: 'A fertiliser guide book for commodity crops, developed with UiTM Melaka (Jasin campus), was launched at the Agro Madani Peladang festival in Muar.',
    },
  },
  {
    id: 'malaysiagazette-baja-super', tab: 'media', outlet: 'MalaysiaGazette', date: '2025-08-02', image: '/sites/nafas/news/malaysiagazette-baja-super.webp',
    url: 'https://malaysiagazette.com/2025/08/02/nafas-perkenal-produk-wajah-baharu-baja-super-peladang/',
    title: 'NAFAS perkenal produk, wajah baharu Baja Super Peladang',
    excerpt: {
      ms: 'Baja Super Peladang diperkenalkan dengan wajah baharu, termasuk Super Ultra K, Super 45D dan Super 16, dalam majlis pelancaran di Kota Kinabalu, Sabah.',
      en: 'Baja Super Peladang was unveiled with a new look, including Super Ultra K, Super 45D and Super 16, at a launch in Kota Kinabalu, Sabah.',
    },
  },
  {
    id: 'astroawani-baja-isi-rumah', tab: 'media', outlet: 'Astro AWANI', image: '/sites/nafas/news/astroawani-baja-isi-rumah.webp',
    url: 'https://www.astroawani.com/berita-malaysia/nafas-lancar-baja-berskala-kecil-jenama-peladang-untuk-tanaman-isi-rumah-375611',
    title: 'NAFAS lancar baja berskala kecil jenama Peladang untuk tanaman isi rumah',
    excerpt: { ms: '', en: '' },
  },
];

const months = {
  ms: ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};

export function formatNewsDate(date: string, lang: 'ms' | 'en'): string {
  const [year, month, day] = date.split('-').map(Number);
  return `${day} ${months[lang][month - 1]} ${year}`;
}

export function sortNewsItems(items: NewsItem[]): NewsItem[] {
  return [...items].sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
}
