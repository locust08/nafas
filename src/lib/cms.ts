// EmDash content access. Each function returns the same shapes the original
// Next.js components used, so the React components stay unchanged.
import { getEmDashCollection, getEmDashEntry } from 'emdash';
import type { FertilizerProduct, ProductCategory } from '@/lib/nafas/products';
import type { Distributor, DistributorState } from '@/lib/nafas/distributors';
import type { EducationContent, MonthlyPoster, SustainabilityReport } from '@/lib/nafas/resources';

export type Locale = 'ms' | 'en';
export type Article = { slug: string; title: string; category: string; excerpt: string; image?: string; content: Array<{ _type: string; _key?: string; [key: string]: unknown }> };
export type Testimonial = { id: string; title: string; quote: string; attribution: string; role: string; location: string; sample: boolean };

type Data = Record<string, unknown>;
type Entry = { id: string; data: Data };
type CacheHint = unknown;
type CacheTarget = { cache?: { enabled?: boolean; set(hint: CacheHint): void } };

const text = (value: unknown) => (typeof value === 'string' ? value : '');
const num = (value: unknown) => (typeof value === 'number' ? value : 0);
const mediaUrl = (value: unknown): string | undefined => {
  if (!value || typeof value !== 'object') return undefined;
  const media = value as { src?: unknown; url?: unknown };
  return typeof media.src === 'string' ? media.src : typeof media.url === 'string' ? media.url : undefined;
};
// Entries in non-default locales have ids like "en/<slug>"; the bare slug is in data.slug.
const slugOf = (entry: Entry) => text(entry.data.slug) || entry.id.replace(/^[a-z]{2}\//, '');
const bySortOrder = (a: Entry, b: Entry) => num(a.data.sort_order) - num(b.data.sort_order);

/** Fetch a whole (small) collection for a locale, falling back to BM when no translation exists. */
async function list(collection: string, locale: Locale, astro?: CacheTarget): Promise<Entry[]> {
  const result = await getEmDashCollection(collection, { locale, status: 'published', limit: 500 });
  if (result.error) throw result.error;
  if (astro?.cache?.enabled) astro.cache.set(result.cacheHint);
  const entries = result.entries as unknown as Entry[];
  if (entries.length || locale === 'ms') return entries;
  return list(collection, 'ms', astro);
}

async function one(collection: string, slug: string, locale: Locale, astro?: CacheTarget): Promise<Entry | null> {
  const result = await getEmDashEntry(collection, slug, { locale });
  if (result.error) throw result.error;
  if (astro?.cache?.enabled) astro.cache.set(result.cacheHint);
  if (!result.entry && locale !== 'ms') return one(collection, slug, 'ms', astro);
  return (result.entry as unknown as Entry) ?? null;
}

const toCategory = (entry: Entry): ProductCategory & { intro?: string } => ({ slug: slugOf(entry), name: text(entry.data.title), intro: text(entry.data.intro) || undefined });

function toProduct(entry: Entry): FertilizerProduct & { imageUrl?: string; backImageUrl?: string } {
  const specs = Array.isArray(entry.data.specs) ? (entry.data.specs as Data[]).map((s) => ({ label: text(s.label), value: text(s.value) })) : [];
  return {
    slug: slugOf(entry),
    name: text(entry.data.title),
    category: text(entry.data.category),
    specs,
    description: text(entry.data.description) || undefined,
    note: text(entry.data.note) || undefined,
    brochureUrl: mediaUrl(entry.data.brochure),
    imageUrl: mediaUrl(entry.data.image),
    backImageUrl: mediaUrl(entry.data.back_image),
  };
}

export async function getCategories(locale: Locale, astro?: CacheTarget) {
  return (await list('product_categories', locale, astro)).sort(bySortOrder).map(toCategory);
}

export async function getProducts(locale: Locale, astro?: CacheTarget) {
  return (await list('products', locale, astro)).sort(bySortOrder).map(toProduct);
}

export async function getProduct(slug: string, locale: Locale, astro?: CacheTarget) {
  const entry = await one('products', slug, locale, astro);
  return entry ? toProduct(entry) : null;
}

export async function getCategory(slug: string, locale: Locale, astro?: CacheTarget) {
  const entry = await one('product_categories', slug, locale, astro);
  return entry ? toCategory(entry) : null;
}

const toArticle = (entry: Entry): Article => ({
  slug: slugOf(entry),
  title: text(entry.data.title),
  category: text(entry.data.category),
  excerpt: text(entry.data.excerpt),
  image: mediaUrl(entry.data.featured_image),
  content: Array.isArray(entry.data.content) ? (entry.data.content as Article["content"]) : [],
});

export async function getArticles(locale: Locale, astro?: CacheTarget) {
  return (await list('news', locale, astro)).map(toArticle);
}

export async function getArticle(slug: string, locale: Locale, astro?: CacheTarget) {
  const entry = await one('news', slug, locale, astro);
  return entry ? toArticle(entry) : null;
}

const stateNames: Record<string, string> = {
  perlis: 'Perlis', kedah: 'Kedah', 'pulau-pinang': 'Pulau Pinang', perak: 'Perak', selangor: 'Selangor',
  'kuala-lumpur': 'Kuala Lumpur', putrajaya: 'Putrajaya', 'negeri-sembilan': 'Negeri Sembilan', melaka: 'Melaka',
  johor: 'Johor', pahang: 'Pahang', terengganu: 'Terengganu', kelantan: 'Kelantan', labuan: 'Labuan', sarawak: 'Sarawak', sabah: 'Sabah',
};
const stateOrder = Object.keys(stateNames);

/** Distributors are stored in BM only (names and addresses are not translated). */
export async function getDistributorStates(astro?: CacheTarget): Promise<DistributorState[]> {
  const entries = (await list('distributors', 'ms', astro)).sort(bySortOrder);
  const states = new Map<string, DistributorState>();
  for (const entry of entries) {
    const slug = text(entry.data.state);
    if (!states.has(slug)) states.set(slug, { slug, name: stateNames[slug] ?? slug, distributors: [] });
    const phones = Array.isArray(entry.data.phones) ? (entry.data.phones as Data[]).map((p) => text(p.number)).filter(Boolean) : [];
    const distributor: Distributor = {
      name: text(entry.data.title), address: text(entry.data.address), postcode: text(entry.data.postcode), phones,
      email: text(entry.data.email) || undefined, registrar: text(entry.data.registrar) || undefined,
      regNo: text(entry.data.reg_no) || undefined, map: text(entry.data.map_url) || undefined,
    };
    states.get(slug)!.distributors.push(distributor);
  }
  const rank = (slug: string) => (stateOrder.includes(slug) ? stateOrder.indexOf(slug) : stateOrder.length);
  return [...states.values()].sort((a, b) => rank(a.slug) - rank(b.slug));
}

export async function getEducationContent(locale: Locale, astro?: CacheTarget): Promise<EducationContent> {
  const [posterEntries, reportEntries] = await Promise.all([list('posters', locale, astro), list('reports', locale, astro)]);
  const posters: MonthlyPoster[] = posterEntries
    .map((e) => {
      const slides = Array.isArray(e.data.slides) ? (e.data.slides as Data[]).map((s) => ({ image: text(s.image_path), title: text(s.title) })).filter((s) => s.image) : [];
      return { id: `${num(e.data.year)}-${String(num(e.data.month)).padStart(2, '0')}`, year: num(e.data.year), month: num(e.data.month), title: text(e.data.title), image: mediaUrl(e.data.image) ?? (text(e.data.image_path) || slides[0]?.image || ''), description: text(e.data.description), slides: slides.length ? slides : undefined, sample: e.data.sample === true };
    })
    .filter((p) => p.image && p.month >= 1 && p.month <= 12)
    .sort((a, b) => b.year - a.year || b.month - a.month);
  const reports: SustainabilityReport[] = reportEntries
    .map((e) => ({ id: String(num(e.data.year)), year: num(e.data.year), title: text(e.data.title), cover: mediaUrl(e.data.cover) ?? text(e.data.cover_path), description: text(e.data.description), pdfUrl: mediaUrl(e.data.pdf) ?? (text(e.data.pdf_path) || undefined) }))
    .filter((r) => r.cover)
    .sort((a, b) => b.year - a.year);
  return { posters, reports };
}

export async function getTestimonials(locale: Locale, astro?: CacheTarget): Promise<Testimonial[]> {
  return (await list('testimonials', locale, astro)).sort(bySortOrder).map((e) => ({
    id: text(e.data.id) || e.id, title: text(e.data.title), quote: text(e.data.quote), attribution: text(e.data.attribution),
    role: text(e.data.role), location: text(e.data.location), sample: e.data.sample === true,
  }));
}
