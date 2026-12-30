// Posters and reports live in EmDash (collections: posters, reports). See src/lib/cms.ts.
import type { PosterSlide } from '@/lib/nafas/posters';
export type MonthlyPoster = { id: string; year: number; month: number; title: string; image: string; description: string; slides?: PosterSlide[]; sample?: boolean };
export type SustainabilityReport = { id: string; year: number; title: string; cover: string; description: string; pdfUrl?: string; sample?: boolean };
export type EducationContent = { posters: MonthlyPoster[]; reports: SustainabilityReport[] };
