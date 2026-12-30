// Generated from the BM design source by scripts/generate-english.mjs.
'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import "../../shared/header.css";
import { LanguageSwitch } from '@/components/sites/nafas/shared/language-switch';
import { assets } from "@/lib/nafas/en/assets";

const categories = ["Straight Fertilizers", "High Grade Fertilizers", "Compound Fertilizers", "Compacted Compound Fertilizers", "Foliar Fertilizers", "Organic Fertilizers", "Blended Fertilizers"];
export const categorySlugs = ['baja-tunggal', 'baja-gred-tinggi', 'baja-sebatian', 'baja-sebatian-kompak', 'baja-foliar', 'baja-organik', 'baja-campuran'];
const navigation = [
  { label: "About Us", href: "/en/tentang-kami", children: [{ label: "Services", href: "/en/perkhidmatan" }] },
  { label: "Our Products", href: "/en/produk", children: categories.map((label, i) => ({ label, href: `/en/produk/${categorySlugs[i]}` })) },
  { label: "Sustainability", href: "/en/kelestarian" }, { label: "News & Media", href: "/en/berita-media" },
  { label: "Distributors", href: "/en/pengedar" }, { label: "Careers", href: "/en/kerjaya" },
];
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const header = useRef<HTMLElement>(null);
  function closeDropdowns() { header.current?.querySelectorAll('details[open]').forEach(details => details.removeAttribute('open')); }
  useEffect(() => {
    const outside = (event: PointerEvent) => { if (!header.current?.contains(event.target as Node)) closeDropdowns(); };
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { const focused = document.activeElement?.closest('details'); closeDropdowns(); focused?.querySelector('summary')?.focus(); } };
    const desktop = window.matchMedia('(min-width: 1100px)');
    const resize = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener('change', resize);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => { desktop.removeEventListener('change', resize); document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); };
  }, []);
  useEffect(() => { const update = () => setScrolled(window.scrollY > 40); update(); window.addEventListener('scroll', update, { passive: true }); return () => window.removeEventListener('scroll', update); }, []);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const keydown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); menuButton.current?.focus(); }
      if (e.key === 'Tab') {
        const nodes = [menuButton.current, ...Array.from(panel.current?.querySelectorAll<HTMLElement>('a,button,summary') ?? [])].filter(Boolean) as HTMLElement[];
        const first = nodes[0], last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
        if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener('keydown', keydown);
    return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', keydown); };
  }, [open]);
  useEffect(() => {
    const hover = window.matchMedia('(min-width: 1100px) and (hover: hover) and (pointer: fine)');
    const cleanups = Array.from(header.current?.querySelectorAll<HTMLElement>('.desktop-nav .nav-item') ?? []).map(item => {
      const details = item.querySelector('details');
      if (!details) return () => {};
      const enter = () => { if (hover.matches) { closeDropdowns(); details.open = true; } };
      const leave = () => { if (hover.matches && !item.contains(document.activeElement)) details.open = false; };
      const blur = (event: FocusEvent) => { if (!item.contains(event.relatedTarget as Node | null)) details.open = false; };
      item.addEventListener('pointerenter', enter);
      item.addEventListener('pointerleave', leave);
      item.addEventListener('focusout', blur);
      return () => { item.removeEventListener('pointerenter', enter); item.removeEventListener('pointerleave', leave); item.removeEventListener('focusout', blur); };
    });
    return () => cleanups.forEach(cleanup => cleanup());
  }, []);
  const solid = scrolled || open;
  const lightHero = pathname !== "/en" && pathname !== "/en/tentang-kami";
  return <header ref={header} onClick={event => { if ((event.target as HTMLElement).closest('a')) { closeDropdowns(); setOpen(false); } }} className={`site-header ${solid ? 'solid' : ''} ${lightHero ? 'light-hero' : ''}`}><div className="header-inner"><div className="brand"><Link href="/en" aria-label="NAFAS Bajakimia — Home" onClick={() => setOpen(false)}><span className="brand-logo"><Image className={solid || lightHero ? undefined : "brand-white"} src={solid || lightHero ? assets.logo : assets.logoWhite} alt="NAFAS Bajakimia Sdn Bhd" width={211} height={87} priority /></span></Link><span className="ssm-number">(20581-U)</span></div><nav className="desktop-nav" aria-label="Main navigation">{navigation.map((item) => <div className="nav-item" key={item.href}>{item.children ? <><Link href={item.href} aria-current={(pathname.startsWith(item.href) || item.children.some(child => child.href === pathname)) ? 'page' : undefined}>{item.label}</Link><details><summary aria-label={`Open menu ${item.label}`}><ChevronDown size={14} /></summary><div className="dropdown">{item.children.map((child) => <Link href={child.href} key={child.href}>{child.label}</Link>)}</div></details></> : <Link href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>{item.label}</Link>}</div>)}</nav><LanguageSwitch /><Link className="header-contact button button-outline" href="/en/hubungi-kami">Contact Us<ArrowRight size={20} /></Link><button ref={menuButton} className="menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>{open && <nav ref={panel} id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{navigation.map((item) => item.children ? <div className="mobile-nav-group" key={item.href}><Link href={item.href} onClick={() => setOpen(false)}>{item.label}</Link><details><summary aria-label={`Open menu ${item.label}`}><ChevronDown size={18} /></summary><div className="mobile-submenu">{item.children.map((child) => <Link href={child.href} key={child.href} onClick={() => setOpen(false)}>{child.label}</Link>)}</div></details></div> : <Link href={item.href} key={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}<Link className="button" href="/en/hubungi-kami" onClick={() => setOpen(false)}>Contact Us<ArrowRight size={20} /></Link></nav>}</header>;
}
