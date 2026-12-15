import type { Metadata } from 'next';
import { articles } from '@/lib/nafas/news';
import { NewsListing, type NewsListingItem, type NewsListingLabels } from '@/components/sites/nafas/news-listing';
import { newsItems } from '@/lib/nafas/news-items';
import { Breadcrumbs, SectionHeading, Media, CallToAction } from '@/components/sites/nafas/shared/sections';
export const metadata:Metadata={title:'Berita & Media',description:'Berita, pengiktirafan dan inisiatif NAFAS Bajakimia Sdn Bhd.'};
const labels: NewsListingLabels = { all: 'Semua', filterLabel: 'Tapis berita mengikut kategori', tabs: { news: 'Berita', media: 'Liputan Media', events: 'Acara', blog: 'Blog' }, empty: 'Tiada kandungan dalam kategori ini buat masa ini.', readMore: 'Baca Selanjutnya', readAt: 'Baca di', external: 'pautan luar, dibuka di tab baharu' };
const listing: NewsListingItem[] = newsItems.map(item => {
  const article = articles.find(a => a.slug === item.slug);
  return { ...item, title: article?.title ?? item.title, category: article?.category ?? '', text: article?.excerpt ?? item.excerpt.ms, href: item.slug ? `/berita-media/${item.slug}` : '' };
});
export default function NewsPage() {
  return <div className="news-page"><section className="page-hero news-banner"><Media src="/sites/nafas/assets/news-farmland.webp" className="hero-background" priority sizes="100vw" /><div className="container hero-copy"><Breadcrumbs items={[{label:'Berita & Media'}]} /><p className="eyebrow">Berita &amp; Media</p><h1>Berita dan <span className="accent">Inisiatif</span><br />Terkini NAFAS Bajakimia</h1><p>Perkembangan, pengiktirafan dan cerita daripada rantaian bekalan pertanian negara.</p></div></section><section className="container content-section news-listing"><SectionHeading label="Berita Terkini">Cerita daripada NAFAS Bajakimia</SectionHeading><p>Ketahui perkembangan syarikat serta inisiatif dalam menyokong sektor pertanian.</p><NewsListing lang="ms" labels={labels} items={listing} /></section><CallToAction /></div>;
}
