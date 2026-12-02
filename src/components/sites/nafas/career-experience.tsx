'use client';
import { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SolidIcon } from '@/components/sites/nafas/shared/solid-icon';
import { asset, assets } from '@/lib/nafas/assets';
import { ButtonLink, Media, SectionHeading } from './shared/sections';
import './career-experience.css';

const benefits = [
  { icon: 'holiday' as const, en: ['Flexible Working Hours', 'We understand the importance of balancing work and personal life. Flexible working hours help our people manage their time more effectively.'], ms: ['Waktu Kerja Fleksibel', 'Kami memahami kepentingan mengimbangi kerja dan kehidupan peribadi. Waktu kerja fleksibel membantu warga kerja kami mengurus masa dengan lebih berkesan.'] },
  { icon: 'learning' as const, en: ['Learning & Development', 'We encourage our people to keep learning, enhance their skills and explore their potential through various learning and development opportunities.'], ms: ['Pembelajaran & Pembangunan', 'Kami menggalakkan warga kerja terus belajar, meningkatkan kemahiran dan meneroka potensi diri melalui pelbagai peluang pembelajaran dan pembangunan.'] },
  { icon: 'building' as const, en: ['Industry Exposure & Experience', 'Gain practical experience in the fertiliser and agriculture industry while exploring different aspects of business and operations.'], ms: ['Pendedahan & Pengalaman Industri', 'Dapatkan pengalaman praktikal dalam industri baja dan pertanian sambil meneroka pelbagai aspek perniagaan dan operasi.'] },
  { icon: 'health' as const, en: ['Facilities for Our People', "Enjoy facilities such as a gym and childcare centre that support our people's wellbeing and everyday needs."], ms: ['Kemudahan untuk Warga Kerja', 'Nikmati kemudahan seperti gim dan pusat jagaan kanak-kanak yang menyokong kesejahteraan dan keperluan harian warga kerja.'] },
  { icon: 'team' as const, en: ['Team Building & Staff Activities', 'Various staff activities and programmes are organised to strengthen relationships, encourage teamwork and create meaningful experiences together.'], ms: ['Aktiviti Pasukan & Staf', 'Pelbagai aktiviti dan program staf dianjurkan untuk mengeratkan hubungan, menggalakkan kerjasama berpasukan dan mencipta pengalaman bermakna bersama.'] },
];
const gallery = [assets.packaging, assets.warehouse, asset(25), assets.farmers, assets.agronomy, assets.farming];
const people = [
  { initials: 'AF', name: 'Afrah', enRole: 'PROTÉGÉ – HQ (Administration)', msRole: 'PROTÉGÉ – HQ (Pentadbiran)', msQuote: 'Sebagai peserta PROTÉGÉ, pengalaman di NAFAS Bajakimia membuka peluang untuk saya mengenali dunia pekerjaan sebenar, khususnya dalam bidang pentadbiran. Daripada menguruskan dokumen hingga menyelaras urusan mesyuarat dan tugasan harian, setiap pengalaman memberikan saya pengetahuan baharu serta meningkatkan keyakinan diri. Ia merupakan satu pengalaman berharga dalam mempersiapkan diri untuk melangkah lebih jauh dalam kerjaya.', enQuote: 'As a PROTÉGÉ participant, my experience at NAFAS Bajakimia opened the door to the real working world, especially in administration. From managing documents to coordinating meetings and daily tasks, every experience gave me new knowledge and built my confidence. It has been a valuable experience in preparing myself to go further in my career.' },
  { initials: 'SA', name: 'Shahrizal Abd Rahman', enRole: 'Management', msRole: 'Pengurusan', msQuote: 'Sejak menyertai NAFAS Bajakimia pada bulan Mei 2018, saya berpeluang mengembangkan potensi diri dan menyumbang kepakaran dalam bidang pertanian, teknikal, pembangunan perniagaan serta kelestarian. Budaya kerja yang positif, semangat kerjasama berpasukan dan persekitaran kerja yang mesra menjadikan setiap cabaran sebagai peluang untuk terus belajar dan berkembang. Sokongan serta komitmen rakan sekerja turut menjadi pemangkin dalam mencapai matlamat bersama. Saya berbangga menjadi sebahagian daripada keluarga NAFAS Bajakimia yang sentiasa berusaha mencipta nilai, memperkasa sektor pertanian dan membina masa depan yang lebih mampan.', enQuote: 'Since joining NAFAS Bajakimia in May 2018, I have had the opportunity to develop my potential and contribute my expertise in agriculture, technical work, business development and sustainability. A positive work culture, a spirit of teamwork and a friendly working environment turn every challenge into an opportunity to keep learning and growing. The support and commitment of my colleagues also drive us towards shared goals. I am proud to be part of the NAFAS Bajakimia family, which constantly strives to create value, empower the agriculture sector and build a more resilient future.' },
  { initials: 'MZ', name: 'Mohd Zaiyaqil Zaini', enRole: 'Sarawak Branch', msRole: 'Cawangan Sarawak', msQuote: 'Saya selesa bekerja di NBKSB di mana semua pekerja di NBKSB saling membantu sesama sendiri dalam apa jua kerja walaupun di luar skop KPI sendiri.', enQuote: 'I am comfortable working at NBKSB, where everyone helps one another with any task, even beyond the scope of their own KPIs.' },
  { initials: 'MM', name: 'Masrulnizam Mat Zain', enRole: 'Warehouse Operations (Northern Region)', msRole: 'Operasi Gudang (Wilayah Utara)', msQuote: 'Sudah lebih 22 tahun saya bersama NBKSB. Banyak perubahan dan cabaran yang telah kami lalui bersama. Apa yang membuatkan saya kekal setia adalah budaya saling menghormati dan peluang untuk terus berkembang seiring dengan kemajuan syarikat ini.', enQuote: 'I have been with NBKSB for more than 22 years. We have gone through many changes and challenges together. What keeps me loyal is the culture of mutual respect and the opportunity to keep growing alongside the company.' },
  { initials: 'NN', name: 'Norsyawalni Nadia Hasni', enRole: 'Operations (Head Office)', msRole: 'Operasi (Ibu Pejabat)', msQuote: 'Sepanjang 12 tahun bersama NBKSB, saya percaya bahawa setiap cabaran adalah peluang untuk belajar dan setiap perubahan adalah ruang untuk berkembang. Saya berharap dapat terus melangkah ke hadapan, meningkatkan potensi diri dan memberikan sumbangan yang lebih bermakna kepada syarikat.', enQuote: 'Over 12 years with NBKSB, I have come to believe that every challenge is an opportunity to learn and every change is room to grow. I hope to keep moving forward, develop my potential and make a more meaningful contribution to the company.' },
  { initials: 'MA', name: 'Masourden Aided Sapian', enRole: 'Operations (Head Office)', msRole: 'Operasi (Ibu Pejabat)', msQuote: 'Saya telah memperoleh pengalaman luas dalam pengurusan operasi dan logistik, pencarian sumber bekalan serta urusan perdagangan antarabangsa dan terus berhasrat untuk terus memperkukuh kemahiran serta meningkatkan sumbangan kepada NBKSB.', enQuote: 'I have gained broad experience in operations and logistics management, sourcing of supplies and international trade, and I aim to keep strengthening my skills and increasing my contribution to NBKSB.' },
];

function CareerTestimonials({ locale }: { locale: 'en' | 'ms' }) {
  const en = locale === 'en';
  const [slide, setSlide] = useState<{ index: number; previous: number | null; direction: 1 | -1 | 0 }>({ index: 0, previous: null, direction: 0 });
  const [expanded, setExpanded] = useState(false);
  const change = (direction: 1 | -1) => {
    setSlide(current => ({ index: (current.index + direction + people.length) % people.length, previous: current.index, direction }));
    setExpanded(false);
  };
  return <section className="career-stories content-section"><div className="container career-stories-layout reveal">
    <h2>{en ? <>Employee’s<br />Testimonial</> : <>Testimoni<br />Warga Kerja</>}</h2>
    <div className="career-story-carousel" role="region" aria-label={en ? 'Employee testimonials' : 'Testimoni warga kerja'} aria-roledescription="carousel">
      <button className="career-story-arrow previous" type="button" onClick={() => change(-1)} aria-label={en ? 'Previous testimonial' : 'Testimoni sebelumnya'}><ChevronLeft /></button>
      <div className="career-story-stage" aria-live="polite">
        {people.map((person, index) => {
          const active = index === slide.index;
          const leaving = index === slide.previous;
          const motion = slide.direction === 0 ? '' : active ? (slide.direction === 1 ? ' enter-from-right' : ' enter-from-left') : leaving ? (slide.direction === 1 ? ' leave-to-left' : ' leave-to-right') : '';
          const open = active && expanded;
          const textId = `career-story-${locale}-${index}`;
          return <article className={`career-story-slide${active ? ' is-active' : ''}${leaving ? ' is-leaving' : ''}${motion}`} key={person.name} aria-hidden={active ? undefined : true} inert={!active}>
            <div className="career-story-profile"><span className="career-story-avatar" aria-hidden="true">{person.initials}</span><h3>{person.name}</h3><p>{en ? person.enRole : person.msRole}</p></div>
            <div className="career-story-copy"><div id={textId} className={open ? 'story-text expanded' : 'story-text'}><p>{en ? person.enQuote : person.msQuote}</p></div><button className="career-read-more" type="button" aria-expanded={open} aria-controls={textId} onClick={() => setExpanded(current => !current)}>{en ? (open ? 'Read Less' : 'Read More') : (open ? 'Baca Kurang' : 'Baca Lagi')}</button></div>
          </article>;
        })}
      </div>
      <button className="career-story-arrow next" type="button" onClick={() => change(1)} aria-label={en ? 'Next testimonial' : 'Testimoni seterusnya'}><ChevronRight /></button>
    </div>
  </div></section>;
}

export function CareerExperience({ locale }: { locale: 'en' | 'ms' }) {
  const en = locale === 'en';
  return <>
    <section className="career-life content-section">
      <div className="container reveal"><SectionHeading label={en ? 'Life at NAFAS' : 'Kehidupan di NAFAS'} center>{en ? 'Good people. Shared purpose.' : 'Insan hebat. Matlamat bersama.'}</SectionHeading><p className="career-section-intro">{en ? 'A glimpse of the people, places and moments that bring us together.' : 'Sekilas pandang insan, tempat dan detik yang menyatukan kami.'}</p></div>
      <div className="career-marquee reveal" tabIndex={0} role="region" aria-label={en ? 'Sample gallery. Hover or focus to pause.' : 'Galeri contoh. Halakan tetikus atau fokus untuk berhenti.'}>
        <div className="career-marquee-track">{[0, 1].map(group => <div className="career-marquee-group" key={group} aria-hidden={group === 1 ? true : undefined}>{gallery.map((src, index) => <div className="career-gallery-frame" key={src}><Media src={src} sizes="(max-width: 900px) 480px, 640px" alt={group === 0 ? (en ? `Sample workplace image ${index + 1}` : `Gambar contoh tempat kerja ${index + 1}`) : ''} /><span>{en ? 'Together, we grow' : 'Bersama, kita berkembang'}<ArrowUpRight size={18} /></span></div>)}</div>)}</div>
      </div><p className="resource-sample center">{en ? 'Sample gallery images' : 'Gambar galeri contoh'}</p>
    </section>
    <section className="career-perks content-section"><div className="container"><div className="reveal"><SectionHeading label={en ? 'Perks & Benefits' : 'Faedah & Manfaat'} center>{en ? 'A little more for you.' : 'Lebih lagi untuk anda.'}</SectionHeading><p className="career-section-intro">{en ? 'Support for your wellbeing, your ambitions and your everyday life.' : 'Sokongan untuk kesejahteraan, cita-cita dan kehidupan harian anda.'}</p></div><div className="career-benefit-grid">{benefits.map(({ icon, ...item }) => { const [title, description] = item[locale]; return <article className="career-benefit reveal" key={title}><span className="career-benefit-icon"><SolidIcon name={icon} /></span><h3>{title}</h3><p>{description}</p></article>; })}</div></div></section>
    <CareerTestimonials locale={locale} />
    <section className="career-missing content-section"><div className="container career-missing-inner reveal"><span className="career-puzzle" aria-hidden="true">+</span><p className="eyebrow">{en ? 'Your next chapter' : 'Langkah seterusnya'}</p><h2>{en ? 'Fill Up the Missing Piece' : 'Lengkapkan Bahagian yang Hilang'}</h2><p>{en ? 'Your talent could be the piece we are looking for. Let’s build something meaningful together.' : 'Bakat anda mungkin pelengkap yang kami cari. Mari bina sesuatu yang bermakna bersama.'}</p><ButtonLink href={en ? '/en/hubungi-kami' : '/hubungi-kami'}>{en ? 'Apply Now' : 'Mohon Sekarang'}</ButtonLink></div></section>
  </>;
}
