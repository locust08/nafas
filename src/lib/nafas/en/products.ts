// Product data lives in EmDash (collections: products, product_categories). See src/lib/cms.ts.
export type ProductSpec = { label: string; value: string };
export type FertilizerProduct = { slug: string; name: string; category: string; specs: ProductSpec[]; description?: string; note?: string; brochureUrl?: string; imageUrl?: string; backImageUrl?: string };
export type ProductCategory = { slug: string; name: string; intro?: string };
export function productHref(product: Pick<FertilizerProduct, 'slug' | 'category'>) { return `/en/produk/${product.category}/${product.slug}`; }
