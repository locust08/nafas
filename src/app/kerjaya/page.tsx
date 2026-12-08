import type { Metadata } from 'next';
import { CareerExperience } from '@/components/sites/nafas/career-experience';
import { ButtonLink, PageHero } from '@/components/sites/nafas/shared/sections';
import '@/components/sites/nafas/inner-pages.css';

export const metadata: Metadata = { title: 'Kerjaya', description: 'Kerjaya dan peluang bersama NAFAS Bajakimia Sdn Bhd.' };

export default function CareerPage() {
  return <div className="nafas-inner career-page"><PageHero title={<>Mungkin Di Sinilah<br /><span className="accent">Perjalanan Anda Bermula.</span></>} beforeTitle={<p className="eyebrow">Kerjaya</p>} image="/sites/nafas/assets/career-teamwork-extended.webp" className="career-banner image-content-banner" action={<ButtonLink href="/hubungi-kami">Lihat Peluang Kerjaya</ButtonLink>}><p>Setiap orang mempunyai perjalanan kerjaya yang berbeza. Ada yang baru memulakan langkah pertama, ada juga yang bersedia untuk mencuba sesuatu yang baharu.</p><p>Apa pun perjalanan anda, kami mengalu-alukan anda untuk mengenali NAFAS Bajakimia dan meneroka peluang untuk berkembang bersama kami.</p><p>Siapa tahu, langkah seterusnya mungkin bermula di sini.</p></PageHero>
    <CareerExperience locale="ms" />
  </div>;
}
