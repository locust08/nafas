// Generated from the BM design source by scripts/generate-english.mjs.
import type { Metadata } from 'next';
import { articles } from "@/lib/nafas/en/news";
import { NewsListing, type NewsListingItem, type NewsListingLabels } from '@/components/sites/nafas/news-listing';
import { newsItems } from '@/lib/nafas/news-items';
import { Breadcrumbs, SectionHeading, Media, CallToAction } from "@/components/sites/nafas/en/shared/sections";
export const metadata:Metadata={title:"News & Media",description:"News, recognition and initiatives from NAFAS Bajakimia Sdn Bhd."};
const labels: NewsListingLabels = { all: 'All', filterLabel: 'Filter news by category', tabs: { news: 'News', media: 'Media Coverage', events: 'Events', blog: 'Blog' }, empty: 'There is no content in this category yet.', readMore: 'Read More', readAt: 'Read at', external: 'external link, opens in a new tab' };
const listing: NewsListingItem[] = newsItems.map(item => {
  const article = articles.find(a => a.slug === item.slug);
  return { ...item, title: article?.title ?? item.title, category: article?.category ?? '', text: article?.excerpt ?? item.excerpt.en, href: item.slug ? `/en/berita-media/${item.slug}` : '' };
});
export default function NewsPage() {
  return <div className="news-page"><section className="page-hero news-banner"><Media src="/sites/nafas/assets/news-farmland.webp" className="hero-background" priority sizes="100vw" /><div className="container hero-copy"><Breadcrumbs items={[{label:"News & Media"}]} /><p className="eyebrow">News &amp; Media</p><h1>News and <span className="accent">Initiatives</span><br />from NAFAS Bajakimia</h1><p>Developments, recognition and stories from the nation&apos;s agricultural supply chain.</p></div></section><section className="container content-section news-listing"><SectionHeading label="Latest News">Stories from NAFAS Bajakimia</SectionHeading><p>Discover company developments and initiatives supporting the agricultural sector.</p><NewsListing lang="en" labels={labels} items={listing} /></section><CallToAction /></div>;
}
