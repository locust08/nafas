// Builds seed/seed.json (EmDash schema + initial content) from the content that the
// Next.js site kept in TypeScript modules (copied to seed/source/).
// Run: npm run seed:build. EmDash applies the seed on first request to an empty database.
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const load = (file) => import(new URL(`seed/source/${file}`, root).href);

const ms = {
  products: await load('ms/products.ts'),
  news: await load('ms/news.ts'),
  testimonials: await load('ms/testimonials.ts'),
  resources: await load('ms/resources.ts'),
};
const en = {
  products: await load('en/products.ts'),
  news: await load('en/news.ts'),
  testimonials: await load('en/testimonials.ts'),
  resources: await load('en/resources.ts'),
};
const { distributorStates } = await load('distributors.ts');

const paragraphs = (texts, prefix) => texts.map((text, index) => ({
  _type: 'block', _key: `${prefix}-${index}`, style: 'normal', markDefs: [],
  children: [{ _type: 'span', _key: `${prefix}-${index}-s`, text, marks: [] }],
}));
const compact = (value) => Object.fromEntries(Object.entries(value).filter(([, v]) => v !== undefined && v !== null && v !== ''));

// Builds a BM entry plus its English translation, linked by translationOf.
function pair(id, slug, msData, enData, extra = {}) {
  const base = { id: `${id}:ms`, slug, status: 'published', locale: 'ms', data: compact(msData), ...extra };
  if (!enData) return [base];
  return [base, { id: `${id}:en`, slug, status: 'published', locale: 'en', translationOf: `${id}:ms`, data: compact(enData), ...extra }];
}

const categorySlugs = ms.products.categories.map((c) => c.slug);
const stateSlugs = distributorStates.map((s) => s.slug);

const collections = [
  {
    slug: 'product_categories', label: 'Product Categories', labelSingular: 'Product Category', icon: 'folder', sortOrder: 2,
    supports: ['drafts', 'revisions', 'seo'],
    fields: [
      { slug: 'title', label: 'Name', type: 'string', required: true, searchable: true },
      { slug: 'sort_order', label: 'Sort order', type: 'integer', translatable: false },
      { slug: 'intro', label: 'Hero introduction', type: 'text', searchable: true },
    ],
  },
  {
    slug: 'products', label: 'Products', labelSingular: 'Product', icon: 'package', sortOrder: 1,
    supports: ['drafts', 'revisions', 'search', 'seo'],
    fields: [
      { slug: 'title', label: 'Name', type: 'string', required: true, searchable: true },
      { slug: 'category', label: 'Category', type: 'select', required: true, translatable: false, validation: { options: categorySlugs } },
      { slug: 'sort_order', label: 'Sort order', type: 'integer', translatable: false },
      {
        slug: 'specs', label: 'Specifications', type: 'repeater',
        validation: { subFields: [
          { slug: 'label', label: 'Label', type: 'string', required: true },
          { slug: 'value', label: 'Value', type: 'string', required: true },
        ] },
      },
      { slug: 'description', label: 'Description', type: 'text', searchable: true },
      { slug: 'note', label: 'Note', type: 'text' },
      { slug: 'image', label: 'Front image', type: 'image', translatable: false },
      { slug: 'back_image', label: 'Back image', type: 'image', translatable: false },
      { slug: 'brochure', label: 'Brochure (PDF)', type: 'file' },
    ],
  },
  {
    slug: 'news', label: 'News & Media', labelSingular: 'Article', icon: 'newspaper', sortOrder: 3,
    supports: ['drafts', 'revisions', 'search', 'seo', 'scheduling'],
    fields: [
      { slug: 'title', label: 'Title', type: 'string', required: true, searchable: true },
      { slug: 'category', label: 'Category label', type: 'string' },
      { slug: 'excerpt', label: 'Excerpt', type: 'text', searchable: true },
      { slug: 'featured_image', label: 'Featured image', type: 'image', translatable: false },
      { slug: 'content', label: 'Content', type: 'portableText', searchable: true },
    ],
  },
  {
    slug: 'distributors', label: 'Distributors', labelSingular: 'Distributor', icon: 'map-pin', sortOrder: 4,
    routable: false, supports: ['drafts', 'revisions', 'search'],
    fields: [
      { slug: 'title', label: 'Company name', type: 'string', required: true, searchable: true },
      { slug: 'state', label: 'State', type: 'select', required: true, validation: { options: stateSlugs } },
      { slug: 'sort_order', label: 'Sort order', type: 'integer' },
      { slug: 'address', label: 'Address', type: 'text', required: true },
      { slug: 'postcode', label: 'Postcode', type: 'string' },
      {
        slug: 'phones', label: 'Phone numbers', type: 'repeater',
        validation: { subFields: [{ slug: 'number', label: 'Number', type: 'string', required: true }] },
      },
      { slug: 'email', label: 'Email', type: 'string' },
      { slug: 'registrar', label: 'Registrar', type: 'string' },
      { slug: 'reg_no', label: 'Registration no.', type: 'string' },
      { slug: 'map_url', label: 'Google Maps link', type: 'url' },
    ],
  },
  {
    slug: 'posters', label: 'Monthly Posters', labelSingular: 'Poster', icon: 'image', sortOrder: 5,
    routable: false, supports: ['drafts', 'revisions'],
    fields: [
      { slug: 'title', label: 'Title', type: 'string', required: true },
      { slug: 'year', label: 'Year', type: 'integer', required: true, translatable: false },
      { slug: 'month', label: 'Month (1-12)', type: 'integer', required: true, translatable: false },
      { slug: 'description', label: 'Description', type: 'text' },
      { slug: 'image', label: 'Poster image', type: 'image', translatable: false },
      { slug: 'image_path', label: 'Poster image path (legacy)', type: 'string', translatable: false },
      {
        slug: 'slides', label: 'Posters for this month', type: 'repeater', translatable: false,
        validation: { subFields: [
          { slug: 'image_path', label: 'Image path or URL', type: 'string', required: true },
          { slug: 'title', label: 'Headline', type: 'string', required: true },
        ] },
      },
      { slug: 'sample', label: 'Sample content', type: 'boolean', translatable: false },
    ],
  },
  {
    slug: 'reports', label: 'Sustainability Reports', labelSingular: 'Report', icon: 'file-text', sortOrder: 6,
    routable: false, supports: ['drafts', 'revisions'],
    fields: [
      { slug: 'title', label: 'Title', type: 'string', required: true },
      { slug: 'year', label: 'Year', type: 'integer', required: true, translatable: false },
      { slug: 'description', label: 'Description', type: 'text' },
      { slug: 'cover', label: 'Cover image', type: 'image' },
      { slug: 'cover_path', label: 'Cover image path (legacy)', type: 'string' },
      { slug: 'pdf', label: 'Report PDF', type: 'file' },
      { slug: 'pdf_path', label: 'Report PDF path (legacy)', type: 'string' },
    ],
  },
  {
    slug: 'testimonials', label: 'Testimonials', labelSingular: 'Testimonial', icon: 'quote', sortOrder: 7,
    routable: false, supports: ['drafts', 'revisions'],
    fields: [
      { slug: 'title', label: 'Heading', type: 'string', required: true },
      { slug: 'quote', label: 'Quote', type: 'text', required: true },
      { slug: 'attribution', label: 'Name', type: 'string' },
      { slug: 'role', label: 'Role', type: 'string' },
      { slug: 'location', label: 'Location', type: 'string' },
      { slug: 'sort_order', label: 'Sort order', type: 'integer', translatable: false },
      { slug: 'sample', label: 'Sample (not yet verified)', type: 'boolean', translatable: false },
    ],
  },
];

const enCategory = (slug) => en.products.categories.find((c) => c.slug === slug);
const enProduct = (slug) => en.products.products.find((p) => p.slug === slug);
const enArticle = (slug) => en.news.articles.find((a) => a.slug === slug);

const content = {
  product_categories: ms.products.categories.flatMap((c, i) => pair(`cat-${c.slug}`, c.slug,
    { title: c.name, sort_order: i + 1 },
    { title: enCategory(c.slug)?.name ?? c.name, sort_order: i + 1 })),
  products: ms.products.products.flatMap((p, i) => {
    const e = enProduct(p.slug);
    return pair(`product-${p.slug}`, p.slug,
      { title: p.name, category: p.category, sort_order: i + 1, specs: p.specs, description: p.description, note: p.note },
      e && { title: e.name, category: p.category, sort_order: i + 1, specs: e.specs, description: e.description, note: e.note });
  }),
  news: ms.news.articles.flatMap((a) => {
    const e = enArticle(a.slug);
    return pair(`news-${a.slug}`, a.slug,
      { title: a.title, category: a.category, excerpt: a.excerpt, content: paragraphs(a.paragraphs, 'p') },
      e && { title: e.title, category: e.category, excerpt: e.excerpt, content: paragraphs(e.paragraphs, 'p') });
  }),
  // Company names, addresses and phone numbers are not translated: BM only.
  distributors: distributorStates.flatMap((state) => state.distributors.map((d, i) => ({
    id: `dist-${state.slug}-${i + 1}`, slug: null, status: 'published', locale: 'ms',
    data: compact({
      title: d.name, state: state.slug, sort_order: i + 1, address: d.address, postcode: d.postcode,
      phones: d.phones.map((number) => ({ number })), email: d.email, registrar: d.registrar, reg_no: d.regNo, map_url: d.map,
    }),
  }))),
  posters: ms.resources.fallback.posters.flatMap((p) => {
    const e = en.resources.fallback.posters.find((x) => x.id === p.id);
    const shared = { year: p.year, month: p.month, image_path: p.image, slides: p.slides?.map((s) => ({ image_path: s.image, title: s.title })), sample: !!p.sample };
    return pair(`poster-${p.id}`, null, { title: p.title, description: p.description, ...shared }, e && { title: e.title, description: e.description, ...shared });
  }),
  reports: ms.resources.fallback.reports.flatMap((r) => {
    const e = en.resources.fallback.reports.find((x) => x.id === r.id);
    return pair(`report-${r.id}`, null,
      { title: r.title, year: r.year, description: r.description, cover_path: r.cover, pdf_path: r.pdfUrl },
      e && { title: e.title, year: e.year, description: e.description, cover_path: e.cover, pdf_path: e.pdfUrl });
  }),
  testimonials: ms.testimonials.sampleTestimonials.flatMap((t, i) => {
    const e = en.testimonials.sampleTestimonials.find((x) => x.id === t.id);
    const pick = (x) => ({ title: x.title, quote: x.quote, attribution: x.attribution, role: x.role, location: x.location, sort_order: i + 1, sample: true });
    return pair(`testimonial-${t.id}`, null, pick(t), e && pick(e));
  }),
};

const seed = {
  $schema: 'https://emdashcms.com/seed.schema.json',
  version: '1',
  defaultLocale: 'ms',
  meta: { name: 'NAFAS Bajakimia', description: 'NAFAS Bajakimia Sdn Bhd corporate site', author: 'NAFAS Bajakimia Sdn Bhd' },
  settings: { title: 'NAFAS Bajakimia Sdn Bhd', tagline: 'Daripada Peladang untuk Peladang', timezone: 'Asia/Kuala_Lumpur' },
  collections,
  content,
};

fs.writeFileSync(new URL('seed/seed.json', root), JSON.stringify(seed, null, '\t') + '\n');
const counts = Object.fromEntries(Object.entries(content).map(([k, v]) => [k, v.length]));
console.log('seed/seed.json written', counts);
