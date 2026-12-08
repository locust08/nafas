// Source: "NBKSB - Pengedar - 2026.xlsx" (Senarai Pengedar), grouped by state.
// `map` is the Google Maps link supplied in the sheet's "Lokasi" column.
export type Distributor = {
  name: string;
  address: string;
  postcode: string;
  phones: string[];
  email?: string;
  registrar?: string;
  regNo?: string;
  map?: string;
};

export type DistributorState = { slug: string; name: string; distributors: Distributor[] };
// Distributor records live in EmDash (collection: distributors). See src/lib/cms.ts.
