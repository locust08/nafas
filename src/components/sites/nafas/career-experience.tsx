'use client';
import { useRef, useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Quote, X } from 'lucide-react';
import { SolidIcon } from '@/components/sites/nafas/shared/solid-icon';
import { Media, SectionHeading } from './shared/sections';
import './career-experience.css';

const benefits = [
  { icon: 'holiday' as const, image: '/sites/nafas/career/perk-flexible.webp', en: ['Flexible Working Hours', 'We understand the importance of balancing work and personal life. Flexible working hours help our people manage their time more effectively.'], ms: ['Waktu Kerja Fleksibel', 'Kami memahami kepentingan mengimbangi kerja dan kehidupan peribadi. Waktu kerja fleksibel membantu warga kerja kami mengurus masa dengan lebih berkesan.'] },
  { icon: 'learning' as const, image: '/sites/nafas/career/perk-learning.webp', en: ['Learning & Development', 'We encourage our people to keep learning, enhance their skills and explore their potential through various learning and development opportunities.'], ms: ['Pembelajaran & Pembangunan', 'Kami menggalakkan warga kerja terus belajar, meningkatkan kemahiran dan meneroka potensi diri melalui pelbagai peluang pembelajaran dan pembangunan.'] },
  { icon: 'building' as const, image: '/sites/nafas/career/perk-industry.webp', en: ['Industry Exposure & Experience', 'Gain practical experience in the fertiliser and agriculture industry while exploring different aspects of business and operations.'], ms: ['Pendedahan & Pengalaman Industri', 'Dapatkan pengalaman praktikal dalam industri baja dan pertanian sambil meneroka pelbagai aspek perniagaan dan operasi.'] },
  { icon: 'health' as const, image: '/sites/nafas/career/perk-facilities.webp', en: ['Facilities for Our People', "Enjoy facilities such as a gym and childcare centre that support our people's wellbeing and everyday needs."], ms: ['Kemudahan untuk Warga Kerja', 'Nikmati kemudahan seperti gim dan pusat jagaan kanak-kanak yang menyokong kesejahteraan dan keperluan harian warga kerja.'] },
  { icon: 'team' as const, image: '/sites/nafas/career/perk-teamwork.webp', en: ['Team Building & Staff Activities', 'Various staff activities and programmes are organised to strengthen relationships, encourage teamwork and create meaningful experiences together.'], ms: ['Aktiviti Pasukan & Staf', 'Pelbagai aktiviti dan program staf dianjurkan untuk mengeratkan hubungan, menggalakkan kerjasama berpasukan dan mencipta pengalaman bermakna bersama.'] },
];
// Two justified rows. `shape` is the photo's own proportion, so nothing is cropped.
const gallery = [
  [
    { src: '/sites/nafas/career/gallery-1.jpg', shape: 'photo', title: { en: 'Training & Learning', ms: 'Latihan & Pembelajaran' }, en: 'NAFAS Bajakimia team group photo in a training room', ms: 'Gambar berkumpulan warga NAFAS Bajakimia di bilik latihan' },
    { src: '/sites/nafas/career/gallery-4.jpg', shape: 'tall', title: { en: 'Hari Raya Celebration', ms: 'Sambutan Hari Raya' }, en: 'Hari Raya celebration at the office', ms: 'Sambutan Hari Raya di pejabat' },
    { src: '/sites/nafas/career/gallery-2.jpg', shape: 'wide', title: { en: 'Staff Gathering', ms: 'Majlis Warga Kerja' }, en: 'Staff gathering for an evening event', ms: 'Warga kerja berkumpul dalam majlis malam' },
  ],
  [
    { src: '/sites/nafas/career/gallery-3.jpg', shape: 'wide', title: { en: 'Sports Activities', ms: 'Aktiviti Sukan' }, en: 'Staff sports activity at an indoor court', ms: 'Aktiviti sukan warga kerja di gelanggang' },
    { src: '/sites/nafas/career/gallery-6.jpg', shape: 'photo', title: { en: 'Product Launch at MAHA 2026', ms: 'Pelancaran di MAHA 2026' }, en: 'Team at a product launch ceremony', ms: 'Pasukan di majlis pelancaran produk' },
    { src: '/sites/nafas/career/gallery-5.jpg', shape: 'photo', title: { en: 'Festive Portrait', ms: 'Potret Perayaan' }, en: 'Festive studio group photo', ms: 'Gambar studio sempena perayaan' },
  ],
];
const people = [
  { name: 'Afrah', enRole: 'PROTÉGÉ – HQ (Administration)', msRole: 'PROTÉGÉ – HQ (Pentadbiran)', msQuote: 'Sebagai peserta PROTÉGÉ, pengalaman di NAFAS Bajakimia membuka peluang untuk saya mengenali dunia pekerjaan sebenar, khususnya dalam bidang pentadbiran. Daripada menguruskan dokumen hingga menyelaras urusan mesyuarat dan tugasan harian, setiap pengalaman memberikan saya pengetahuan baharu serta meningkatkan keyakinan diri. Ia merupakan satu pengalaman berharga dalam mempersiapkan diri untuk melangkah lebih jauh dalam kerjaya.', enQuote: 'As a PROTÉGÉ participant, my experience at NAFAS Bajakimia opened the door to the real working world, especially in administration. From managing documents to coordinating meetings and daily tasks, every experience gave me new knowledge and built my confidence. It has been a valuable experience in preparing myself to go further in my career.' },
  { name: 'Shahrizal Abd Rahman', enRole: 'Management', msRole: 'Pengurusan', msQuote: 'Sejak menyertai NAFAS Bajakimia pada bulan Mei 2018, saya berpeluang mengembangkan potensi diri dan menyumbang kepakaran dalam bidang pertanian, teknikal, pembangunan perniagaan serta kelestarian. Budaya kerja yang positif, semangat kerjasama berpasukan dan persekitaran kerja yang mesra menjadikan setiap cabaran sebagai peluang untuk terus belajar dan berkembang. Sokongan serta komitmen rakan sekerja turut menjadi pemangkin dalam mencapai matlamat bersama. Saya berbangga menjadi sebahagian daripada keluarga NAFAS Bajakimia yang sentiasa berusaha mencipta nilai, memperkasa sektor pertanian dan membina masa depan yang lebih mampan.', enQuote: 'Since joining NAFAS Bajakimia in May 2018, I have had the opportunity to develop my potential and contribute my expertise in agriculture, technical work, business development and sustainability. A positive work culture, a spirit of teamwork and a friendly working environment turn every challenge into an opportunity to keep learning and growing. The support and commitment of my colleagues also drive us towards shared goals. I am proud to be part of the NAFAS Bajakimia family, which constantly strives to create value, empower the agriculture sector and build a more sustainable future.' },
  { name: 'Mohd Zaiyaqil Zaini', enRole: 'Sarawak Branch', msRole: 'Cawangan Sarawak', msQuote: 'Saya selesa bekerja di NBKSB di mana semua pekerja di NBKSB saling membantu sesama sendiri dalam apa jua kerja walaupun di luar skop KPI sendiri.', enQuote: 'I am comfortable working at NBKSB, where everyone helps one another with any task, even beyond the scope of their own KPIs.' },
  { name: 'Masrulnizam Mat Zain', enRole: 'Warehouse Operations (Northern Region)', msRole: 'Operasi Gudang (Wilayah Utara)', msQuote: 'Sudah lebih 22 tahun saya bersama NBKSB. Banyak perubahan dan cabaran yang telah kami lalui bersama. Apa yang membuatkan saya kekal setia adalah budaya saling menghormati dan peluang untuk terus berkembang seiring dengan kemajuan syarikat ini.', enQuote: 'I have been with NBKSB for more than 22 years. We have gone through many changes and challenges together. What keeps me loyal is the culture of mutual respect and the opportunity to keep growing alongside the company.' },
  { name: 'Norsyawalni Nadia Hasni', enRole: 'Operations (Head Office)', msRole: 'Operasi (Ibu Pejabat)', msQuote: 'Sepanjang 12 tahun bersama NBKSB, saya percaya bahawa setiap cabaran adalah peluang untuk belajar dan setiap perubahan adalah ruang untuk berkembang. Saya berharap dapat terus melangkah ke hadapan, meningkatkan potensi diri dan memberikan sumbangan yang lebih bermakna kepada syarikat.', enQuote: 'Over 12 years with NBKSB, I have come to believe that every challenge is an opportunity to learn and every change is an opportunity to grow. I hope to keep moving forward, develop my potential and make a more meaningful contribution to the company.' },
  { name: 'Masourden Aided Sapian', enRole: 'Operations (Head Office)', msRole: 'Operasi (Ibu Pejabat)', msQuote: 'Saya telah memperoleh pengalaman luas dalam pengurusan operasi dan logistik, pencarian sumber bekalan serta urusan perdagangan antarabangsa dan terus berhasrat untuk terus memperkukuh kemahiran serta meningkatkan sumbangan kepada NBKSB.', enQuote: 'I have gained broad experience in operations and logistics management, sourcing of supplies and international trade, and I aim to keep strengthening my skills and increasing my contribution to NBKSB.' },
];

// Placeholder portraits (generated, not the real staff), in the same order as `people`.
const portrait = (index: number) => `/sites/nafas/career/person-${index + 1}.jpg`;
// Position of a side portrait relative to the active person: -2, -1, 0, 1, 2 or 3 (hidden).
const offsetFrom = (index: number, active: number) => {
  const distance = (index - active + people.length) % people.length;
  return distance > people.length / 2 ? distance - people.length : distance;
};

function CareerTestimonials({ locale }: { locale: 'en' | 'ms' }) {
  const en = locale === 'en';
  const [current, setCurrent] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const show = (index: number) => {
    setCurrent(index);
    setExpanded(false);
  };
  const change = (direction: 1 | -1) => show((current + direction + people.length) % people.length);
  return <section className="career-stories content-section"><div className="container">
    <div className="career-story-intro">
      <h2>{en ? 'Employee Testimonials' : 'Testimoni Warga Kerja'}</h2>
      <p>{en ? 'Hear first-hand from our people about careers, learning and opportunities to grow at NAFAS Bajakimia.' : 'Dengar sendiri pengalaman warga kerja kami tentang kerjaya, pembelajaran dan peluang perkembangan di NAFAS Bajakimia.'}</p>
    </div>
    <div className="career-story-carousel" role="region" aria-label={en ? 'Employee testimonials' : 'Testimoni warga kerja'} aria-roledescription="carousel">
      <button className="career-story-arrow previous" type="button" onClick={() => change(-1)} aria-label={en ? 'Previous testimonial' : 'Testimoni sebelumnya'}><ArrowLeft /></button>
      <div className="career-story-deck" aria-live="polite">
        {people.map((person, index) => {
          const offset = offsetFrom(index, current);
          const active = offset === 0;
          const open = active && expanded;
          const textId = `career-story-${locale}-${index}`;
          const quote = en ? person.enQuote : person.msQuote;
          const long = quote.length > 220;
          return <article className="career-story-card" data-offset={offset} key={person.name} aria-hidden={active ? undefined : true} onClick={active ? undefined : () => show(index)}>
            <div className="career-story-photo" aria-hidden="true">
              <Image src={portrait(index)} alt="" fill sizes="(max-width: 767px) 100vw, 360px" />
              <svg className="career-story-swoosh" viewBox="0 0 400 90" preserveAspectRatio="none"><path d="M0 74C110 92 270 70 400 4V90H0Z" /></svg>
            </div>
            <div className="career-story-body" inert={!active}>
              <Quote className="career-story-mark" aria-hidden="true" />
              <div id={textId} className={`story-text${long ? ' long' : ''}${open ? ' expanded' : ''}`}><p>{quote}</p></div>
              <div className="career-story-foot">
                <div className="career-story-profile"><h3>{person.name}</h3><p>{en ? person.enRole : person.msRole}</p></div>
                {long && <button className="career-read-more" type="button" aria-expanded={open} aria-controls={textId} onClick={() => setExpanded(value => !value)}>{en ? (open ? 'Read Less' : 'Read More') : (open ? 'Baca Kurang' : 'Baca Lagi')}<ArrowRight size={18} aria-hidden="true" /></button>}
              </div>
            </div>
          </article>;
        })}
      </div>
      <button className="career-story-arrow next" type="button" onClick={() => change(1)} aria-label={en ? 'Next testimonial' : 'Testimoni seterusnya'}><ArrowRight /></button>
    </div>
    <div className="career-story-dots">{people.map((person, index) => <button key={person.name} type="button" className={index === current ? 'is-active' : undefined} aria-current={index === current ? 'true' : undefined} aria-label={`${en ? 'Show testimonial from' : 'Papar testimoni'} ${person.name}`} onClick={() => show(index)} />)}</div>
  </div></section>;
}

function GalleryLightbox({ locale }: { locale: 'en' | 'ms' }) {
  const photos = gallery.flat();
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const en = locale === 'en';
  const photo = index === null ? null : photos[index];
  function open(next: number) { setIndex(next); dialog.current?.showModal(); }
  function step(direction: 1 | -1) { setIndex(value => value === null ? value : (value + direction + photos.length) % photos.length); }
  function onKeyDown(event: KeyboardEvent) {
    if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); step(1); }
  }
  return <>
    <div className="career-mosaic">{gallery.map(row => <div className="career-mosaic-row" key={row[0].src}>{row.map(item => <figure className={`career-mosaic-item is-${item.shape}`} key={item.src}><Media src={item.src} sizes="(max-width: 767px) 100vw, 50vw" alt={item[locale]} /><figcaption>{item.title[locale]}</figcaption><button type="button" className="career-mosaic-open" aria-label={`${en ? 'View full photo' : 'Lihat gambar penuh'}: ${item.title[locale]}`} onClick={() => open(photos.indexOf(item))} /></figure>)}</div>)}</div>
    <dialog ref={dialog} className={`career-lightbox is-${photo?.shape ?? 'photo'}`} aria-label={en ? 'Photo viewer' : 'Pemapar gambar'} onKeyDown={onKeyDown} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }} onClose={() => setIndex(null)}>
      <button type="button" className="career-lightbox-close" aria-label={en ? 'Close photo' : 'Tutup gambar'} onClick={() => dialog.current?.close()}><X /></button>
      {photo && <>
        <div className="career-lightbox-stage"><Media key={photo.src} src={photo.src} alt={photo[locale]} sizes="(max-width: 767px) 94vw, 1200px" /></div>
        <button type="button" className="career-lightbox-arrow is-previous" aria-label={en ? 'Previous photo' : 'Gambar sebelumnya'} onClick={() => step(-1)}><ArrowLeft /></button>
        <button type="button" className="career-lightbox-arrow is-next" aria-label={en ? 'Next photo' : 'Gambar seterusnya'} onClick={() => step(1)}><ArrowRight /></button>
      </>}
    </dialog>
  </>;
}

export function CareerExperience({ locale }: { locale: 'en' | 'ms' }) {
  const en = locale === 'en';
  return <>
    <section className="career-life content-section"><div className="container">
      <div className="reveal"><SectionHeading label={en ? 'Life at NAFAS' : 'Kehidupan di NAFAS'} center>{en ? 'Good people. Shared purpose.' : 'Insan hebat. Matlamat bersama.'}</SectionHeading><p className="career-section-intro">{en ? 'A glimpse of the people, places and moments that bring us together.' : 'Sekilas pandang insan, tempat dan detik yang menyatukan kami.'}</p></div>
      <GalleryLightbox locale={locale} />
    </div></section>
    <section className="career-perks content-section"><div className="container"><div className="reveal"><SectionHeading label={en ? 'Perks & Benefits' : 'Faedah & Manfaat'} center>{en ? 'A little more for you.' : 'Lebih lagi untuk anda.'}</SectionHeading><p className="career-section-intro">{en ? 'Support for your wellbeing, your ambitions and your everyday life.' : 'Sokongan untuk kesejahteraan, cita-cita dan kehidupan harian anda.'}</p></div><div className="career-benefit-grid">{benefits.map(({ icon, image, ...item }) => { const [title, description] = item[locale]; return <article className="career-benefit reveal" key={title}><Media src={image} sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" /><div className="career-benefit-copy"><span className="career-benefit-icon"><SolidIcon name={icon} /></span><h3>{title}</h3><p>{description}</p></div></article>; })}</div></div></section>
    <CareerTestimonials locale={locale} />
  </>;
}
