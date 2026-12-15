import { headers } from 'next/headers';
import Script from 'next/script';
import { SiteHeader as EnglishHeader } from '@/components/sites/nafas/en/shared/header';
import { SiteFooter as EnglishFooter } from '@/components/sites/nafas/en/shared/footer';
import type { Metadata } from 'next';
import { Open_Sans, Raleway, Tomorrow } from 'next/font/google';
import { SiteHeader } from '@/components/sites/nafas/shared/header';
import { SiteFooter } from '@/components/sites/nafas/shared/footer';
import { MotionEnhancer } from '@/components/sites/nafas/shared/motion';
import './globals.css';
import '@/components/sites/nafas/refinements.css';
import '@/components/sites/nafas/figma-pages.css';
import '@/components/sites/nafas/bugherd-fixes.css';
import '@/components/sites/nafas/hero-sizing.css';
const body = Open_Sans({variable:'--font-body',subsets:['latin'],display:'swap'});
const heading = Tomorrow({variable:'--font-heading',subsets:['latin'],weight:['400','500','600','700'],display:'swap'});
const circular = Raleway({variable:'--font-circular',subsets:['latin'],weight:['400','700'],display:'swap'});
// Default metadata per language (also used by the 404 page). Language links (hreflang) and canonical tags are
// added once NAFAS_SITE_URL holds the confirmed production origin, so no wrong domain is ever published.
export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const english = requestHeaders.get('x-nafas-locale') === 'en';
  const path = requestHeaders.get('x-nafas-path') ?? '/';
  const configured = process.env.NAFAS_SITE_URL;
  const malayPath = english ? (path.replace(/^\/en(?=\/|$)/, '') || '/') : path;
  const englishPath = malayPath === '/' ? '/en' : `/en${malayPath}`;
  const alternates = configured ? { canonical: english ? englishPath : malayPath, languages: { 'ms-MY': malayPath, 'en-MY': englishPath, 'x-default': malayPath } } : undefined;
  return {
    ...(configured ? { metadataBase: new URL(configured) } : {}),
    title: english ? { default: 'NAFAS Bajakimia Sdn Bhd — From Farmers for Farmers', template: '%s | NAFAS Bajakimia' } : { default: 'NAFAS Bajakimia Sdn Bhd — Daripada Peladang untuk Peladang', template: '%s | NAFAS Bajakimia' },
    description: english
      ? "NAFAS Bajakimia Sdn Bhd has supported Malaysia's fertilizer supply chain since 1974 through importing, packaging, warehousing and distribution."
      : 'NAFAS Bajakimia Sdn Bhd menyokong rantaian bekalan baja negara sejak 1974 melalui pengimportan, pembungkusan, pergudangan dan pengedaran baja.',
    openGraph: { type: 'website', locale: english ? 'en_MY' : 'ms_MY', siteName: 'NAFAS Bajakimia Sdn Bhd' },
    ...(alternates ? { alternates } : {}),
  };
}
export default async function RootLayout({children}:Readonly<{children:React.ReactNode}>){const english = (await headers()).get('x-nafas-locale') === 'en';const whatsApp = process.env.NAFAS_WHATSAPP_NUMBER?.trim();return <html lang={english ? "en" : "ms"} data-scroll-behavior="smooth" className={`${body.variable} ${heading.variable} ${circular.variable}`}><body><a className="skip-link" href="#main-content">{english ? "Skip to content" : "Langkau ke kandungan"}</a>{english ? <EnglishHeader/> : <SiteHeader/>}<main id="main-content">{children}</main>{english ? <EnglishFooter/> : <SiteFooter/>}{whatsApp && /^\d{8,15}$/.test(whatsApp) ? <a className="whatsapp-link" href={`https://wa.me/${whatsApp}`} target="_blank" rel="noopener noreferrer" aria-label={english ? "Contact us via WhatsApp" : "Hubungi melalui WhatsApp"}><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0012.05 0C5.47 0 .12 5.35.12 11.93c0 2.1.55 4.16 1.6 5.97L0 24l6.25-1.64a11.9 11.9 0 005.8 1.48h.01c6.57 0 11.93-5.35 11.94-11.93a11.86 11.86 0 00-3.48-8.43zm-8.47 18.35a9.9 9.9 0 01-5.05-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.88 9.88 0 01-1.52-5.29c0-5.46 4.44-9.9 9.9-9.9a9.83 9.83 0 017 2.9 9.83 9.83 0 012.89 7c0 5.46-4.44 9.9-9.9 9.9zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z"/></svg></a> : <span className="whatsapp-link whatsapp-placeholder" role="img" aria-label="WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0012.05 0C5.47 0 .12 5.35.12 11.93c0 2.1.55 4.16 1.6 5.97L0 24l6.25-1.64a11.9 11.9 0 005.8 1.48h.01c6.57 0 11.93-5.35 11.94-11.93a11.86 11.86 0 00-3.48-8.43zm-8.47 18.35a9.9 9.9 0 01-5.05-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.88 9.88 0 01-1.52-5.29c0-5.46 4.44-9.9 9.9-9.9a9.83 9.83 0 017 2.9 9.83 9.83 0 012.89 7c0 5.46-4.44 9.9-9.9 9.9zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z"/></svg></span>}<MotionEnhancer/><Script id="bugherd-sidebar" src="https://www.bugherd.com/sidebarv2.js?apikey=9qfbfxszlrzdqply7v8asw" strategy="afterInteractive" async/></body></html>}
