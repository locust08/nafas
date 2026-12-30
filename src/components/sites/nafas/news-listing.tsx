'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Media } from './shared/sections';
import { formatNewsDate, sortNewsItems, type NewsItem, type NewsTab } from '@/lib/nafas/news-items';

export type NewsListingLabels = {
  all: string;
  filterLabel: string;
  tabs: Record<NewsTab, string>;
  empty: string;
  readMore: string;
  readAt: string;
  external: string;
};

export type NewsListingItem = NewsItem & { href: string; category: string; text: string };

const order: NewsTab[] = ['news', 'media', 'events', 'blog'];

export function NewsListing({ items, labels, lang }: { items: NewsListingItem[]; labels: NewsListingLabels; lang: 'ms' | 'en' }) {
  const [active, setActive] = useState<'all' | NewsTab>('all');
  const sorted = sortNewsItems(items) as NewsListingItem[];
  const shown = active === 'all' ? sorted : sorted.filter(item => item.tab === active);
  const count = (tab: NewsTab) => items.filter(item => item.tab === tab).length;
  const tabButton = (key: 'all' | NewsTab, label: string, total: number) => <button key={key} type="button" className={active === key ? 'active' : ''} aria-pressed={active === key} onClick={() => setActive(key)}>{label} ({total})</button>;

  return <>
    <div className="news-filter" role="group" aria-label={labels.filterLabel}>
      {tabButton('all', labels.all, items.length)}
      {order.map(tab => tabButton(tab, labels.tabs[tab], count(tab)))}
    </div>
    {shown.length === 0 ? <p className="news-empty" role="status">{labels.empty}</p> : <div className="news-grid" key={active}>{shown.map(item => {
      const external = Boolean(item.url);
      const meta = [external ? item.outlet : item.category, item.date ? formatNewsDate(item.date, lang) : ''].filter(Boolean).join(' · ');
      const link = external
        ? <a className="text-link" href={item.url} target="_blank" rel="noopener noreferrer">{labels.readAt} {item.outlet} <ArrowRight size={18}/></a>
        : <Link className="text-link" href={item.href}>{labels.readMore} <ArrowRight size={18}/></Link>;
      const image = <Media src={item.image} alt="" className="hover-media" />;
      return <article className="news-card" key={item.id}>
        {external ? <a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`${item.title} (${labels.external})`}>{image}</a> : <Link href={item.href} aria-label={item.title}>{image}</Link>}
        <div className="news-card-content"><p className="eyebrow">{meta}</p>
          <h3>{external ? <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a> : <Link href={item.href}>{item.title}</Link>}</h3>
          {item.text ? <p>{item.text}</p> : null}{link}</div>
      </article>;
    })}</div>}
  </>;
}
