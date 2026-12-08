// Generated from the BM design source by scripts/generate-english.mjs.
import type { Metadata } from 'next';
import { CareerExperience } from '@/components/sites/nafas/career-experience';
import { ButtonLink, PageHero } from "@/components/sites/nafas/en/shared/sections";
import '@/components/sites/nafas/inner-pages.css';

export const metadata: Metadata = { title: "Careers", description: "Careers and opportunities at NAFAS Bajakimia Sdn Bhd." };

export default function CareerPage() {
  return <div className="nafas-inner career-page"><PageHero title={<>Your Journey May<br /><span className="accent">Begin Here.</span></>} beforeTitle={<p className="eyebrow">Careers</p>} image="/sites/nafas/assets/career-teamwork-extended.webp" className="career-banner image-content-banner" action={<ButtonLink href="/en/hubungi-kami">View Career Opportunities</ButtonLink>}><p>Everyone has a different career journey. Some are just taking their first step, while others are ready to try something new.</p><p>Whatever your journey, we welcome you to get to know NAFAS Bajakimia and explore opportunities to grow with us.</p><p>Who knows, your next step may start here.</p></PageHero>
    <CareerExperience locale="en" />
  </div>;
}
