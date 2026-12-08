// Posters and reports live in EmDash (collections: posters, reports). See src/lib/cms.ts.
export type MonthlyPoster = { id: string; year: number; month: number; title: string; image: string; description: string; sample?: boolean };
export type SustainabilityReport = { id: string; year: number; title: string; cover: string; description: string; pdfUrl?: string; sample?: boolean };
export type EducationContent = { posters: MonthlyPoster[]; reports: SustainabilityReport[] };
