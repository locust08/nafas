import type { Metadata } from 'next';
import { CareerExperience } from '@/components/sites/nafas/career-experience';
import { assets } from '@/lib/nafas/assets';
import { ButtonLink, PageHero, SectionHeading } from '@/components/sites/nafas/shared/sections';
import '@/components/sites/nafas/inner-pages.css';

export const metadata: Metadata = { title: 'Kerjaya', description: 'Kerjaya dan peluang bersama NAFAS Bajakimia Sdn Bhd.' };

export default function CareerPage() {
  return <div className="nafas-inner career-page"><PageHero title={<>Mungkin Di Sinilah<br /><span className="accent">Perjalanan Anda Bermula.</span></>} beforeTitle={<p className="eyebrow">Kerjaya</p>} image="/sites/nafas/assets/career-teamwork.webp" className="career-banner image-content-banner" action={<ButtonLink href="#kekosongan">Lihat Peluang Kerjaya</ButtonLink>}><p>Setiap orang mempunyai perjalanan kerjaya yang berbeza. Ada yang baru memulakan langkah pertama, ada juga yang bersedia untuk mencuba sesuatu yang baharu.</p><p>Apa pun perjalanan anda, kami mengalu-alukan anda untuk mengenali NAFAS Bajakimia dan meneroka peluang untuk berkembang bersama kami.</p><p>Siapa tahu, langkah seterusnya mungkin bermula di sini.</p></PageHero>
    <section className="container content-section career-video-section"><SectionHeading label="Mengenali Kami" center>Daripada Peladang untuk Peladang</SectionHeading><video className="career-film reveal" controls playsInline preload="none" poster={assets.heroPoster} aria-label="Video pengenalan pertanian"><source src="/sites/nafas/assets/hero.mp4" type="video/mp4" />Pelayar anda tidak menyokong video.</video><p className="resource-sample center">Video contoh — video kerjaya rasmi akan dikemas kini.</p></section>
    <CareerExperience locale="ms" />
    <section className="container content-section" id="kekosongan"><SectionHeading label="Peluang Kerjaya">Kekosongan Jawatan</SectionHeading><div className="career-empty"><h3>Tiada kekosongan diumumkan buat masa ini</h3><p>Senarai jawatan akan dikemas kini apabila disahkan oleh pihak NAFAS Bajakimia.</p></div></section>
  </div>;
}
