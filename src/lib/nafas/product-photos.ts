// BugHerd #84: real product photos from the client's Drive folder, keyed by product slug.
// Products without a photo yet show a neutral placeholder instead of another product's bag.
const folder = '/sites/nafas/products/';
const placeholder = `${folder}placeholder.svg`;
const photos: Record<string, string[]> = {
  'urea-prill-up': ['urea-prill-up'],
  'urea-granular-ug': ['urea-granular-ug'],
  'muriate-of-potash-mop': ['muriate-of-potash-mop'],
  'phosphate-rock': ['phosphate-rock'],
  'ammonium-sulphate-as': ['ammonium-sulphate-as'],
  'di-ammonium-phosphate-dap': ['di-ammonium-phosphate-dap'],
  'mono-ammonium-phosphate-map': ['mono-ammonium-phosphate-map'],
  'sebatian-55-c55': ['sebatian-55-c55'],
  'sebatian-65-c65': ['sebatian-65-c65', 'sebatian-65-c65-2'],
  'sebatian-45-c45': ['sebatian-45-c45', 'sebatian-45-c45-2'],
  'sebatian-44-c44': ['sebatian-44-c44'],
  'sebatian-25-c25': ['sebatian-25-c25'],
  'mpob-f3': ['mpob-f3'],
  'ultra-k': ['ultra-k'],
  hikay: ['hikay'],
  'super-16-s16': ['super-16-s16'],
  'super-65-s65': ['super-65-s65'],
  'super-45-s45': ['super-45-s45'],
  'super-45d-s45d': ['super-45d-s45d'],
  'super-34-s34': ['super-34-s34'],
  'super-ultra-k': ['super-ultra-k'],
  'peladang-25-p25': ['peladang-25-p25'],
  nexbooster: ['nexbooster'],
  'baja-organik': ['baja-organik'],
  'premium-care-34-plus': ['premium-care-34-plus'],
  'premium-care-5': ['premium-care-5'],
};

export function hasProductPhoto(slug: string): boolean {
  return slug in photos;
}

export function productImages(slug: string): string[] {
  return photos[slug]?.map(name => `${folder}${name}.webp`) ?? [placeholder];
}
