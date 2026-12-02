// Generated from the BM design source by scripts/generate-english.mjs.
import type { Metadata } from 'next';
import { CareerExperience } from '@/components/sites/nafas/career-experience';
import { assets } from "@/lib/nafas/en/assets";
import { ButtonLink, PageHero, SectionHeading } from "@/components/sites/nafas/en/shared/sections";
import '@/components/sites/nafas/inner-pages.css';

export const metadata: Metadata = { title: "Careers", description: "Careers and opportunities at NAFAS Bajakimia Sdn Bhd." };

export default function CareerPage() {
  return <div className="nafas-inner career-page"><PageHero title={<>Your Journey May<br /><span className="accent">Begin Here.</span></>} beforeTitle={<p className="eyebrow">Careers</p>} image="/sites/nafas/assets/career-teamwork.webp" className="career-banner image-content-banner" action={<ButtonLink href="#kekosongan">View Career Opportunities</ButtonLink>}><p>Everyone has a different career journey. Some are just taking their first step, while others are ready to try something new.</p><p>Whatever your journey, we welcome you to get to know NAFAS Bajakimia and explore opportunities to grow with us.</p><p>Who knows, your next step may start here.</p></PageHero>
    <section className="container content-section career-video-section"><SectionHeading label="Get to Know Us" center>From Farmers for Farmers</SectionHeading><video className="career-film reveal" controls playsInline preload="none" poster={assets.heroPoster} aria-label="Agriculture introduction video"><source src="/sites/nafas/assets/hero.mp4" type="video/mp4" />Your browser does not support video.</video><p className="resource-sample center">Sample video — the official careers video will be updated.</p></section>
    <CareerExperience locale="en" />
    <section className="container content-section" id="kekosongan"><SectionHeading label="Career Opportunities">Job Vacancies</SectionHeading><div className="career-empty"><h3>No vacancies announced at present</h3><p>Vacancies will be updated once confirmed by NAFAS Bajakimia.</p></div></section>
  </div>;
}
