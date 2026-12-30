// Monthly ESG posters supplied by NAFAS on Google Drive. One entry per month; the first poster is the cover.
// To add a month: put the files in public/sites/nafas/posters as <year>-<month>-<order>.webp and list their headlines here.
const headlines: Record<string, string[]> = {
  '2026-09': ['Mari Kekalkan Kebersihan Pejabat'],
  '2026-08': ['Hidupkan Integriti, Tolak Rasuah', 'Katakan Tidak kepada Rasuah', 'Stay Alert, Stay Protected'],
  '2026-07': ['Cabut Plug', 'Wellness at Work Starts with You', 'Kekal Selamat di Tempat Kerja'],
  '2026-06': ['Building a Healthier Workplace', 'Satu Suis, Sejuta Impak', 'Workplace Safety Rules'],
  '2026-05': ['Budaya Etika Kerja Lestari', '5S Pemacu Kecemerlangan Kerja', 'Jangan Tunggu Kemalangan Berlaku'],
  '2026-04': ['Penggunaan Kertas Secara Berhemah', 'Selamat Hari Raya', 'Take 5 to Progress: Pemeriksaan Kenderaan'],
  '2026-03': ['Kerja Lestari, Budaya Selamat, Integriti Terjaga', 'Ibadah Diperkasa, Kelestarian Dijaga', 'Gudang Selamat, Semua Tenang'],
  '2026-02': ['Go Paperless Together', 'Program Go Paperless Together', 'Keselamatan Adalah Ibadah'],
  '2026-01': ['Create Recycle Area Within Community', 'LESTARI by NBKSB', 'Take 5 to Progress'],
};

export type PosterSlide = { image: string; title: string };

export const monthlyPosterSets = Object.entries(headlines).map(([id, titles]) => {
  const [year, month] = id.split('-').map(Number);
  const slides: PosterSlide[] = titles.map((title, index) => ({ image: `/sites/nafas/posters/${id}-${index + 1}.webp`, title }));
  return { id, year, month, slides };
});
