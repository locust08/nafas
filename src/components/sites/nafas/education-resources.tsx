'use client';

import { useRef, useState } from 'react';
import { ArrowRight, Download, FileText, X } from 'lucide-react';
import type { MonthlyPoster, SustainabilityReport } from '@/lib/nafas/resources';
import { getResourceYears } from '@/lib/nafas/resource-years';
import { PosterRow } from '@/components/sites/nafas/poster-row';
import { PosterSlider } from '@/components/sites/nafas/poster-slider';
import { Media } from './shared/sections';

const months = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];

export function MonthlyPosters({ items }: { items: MonthlyPoster[] }) {
  const years = getResourceYears(items);
  const [year, setYear] = useState(years[0]);
  const [selected, setSelected] = useState<MonthlyPoster | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const posters = items.filter(item => item.year === year).sort((a, b) => b.month - a.month);
  function show(poster: MonthlyPoster) { setSelected(poster); dialog.current?.showModal(); }
  return <div className="monthly-posters">
    <div className="poster-navigation"><nav className="resource-years" aria-label="Tahun poster">{years.map(value => <button key={value} type="button" aria-pressed={value === year} onClick={() => setYear(value)}>{value}</button>)}</nav></div>
    {posters.length ? <PosterRow key={year} previousLabel="Poster sebelumnya" nextLabel="Poster seterusnya" cards={posters.map(poster => <button key={poster.id} type="button" className="monthly-poster-card" onClick={() => show(poster)}><Media src={poster.image} alt={poster.title} sizes="(max-width: 767px) 85vw, 20vw" /><span>Poster {poster.month === 9 ? "Sep" : months[poster.month - 1]} {poster.year}</span></button>)} /> : <div className="resource-empty" role="status"><span className="sr-only">Poster baharu akan dikemas kini di sini.</span></div>}
    <dialog ref={dialog} className="resource-dialog poster-preview-dialog" aria-labelledby="poster-preview-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }} onClose={() => setSelected(null)}><button type="button" className="resource-close" aria-label="Tutup poster" onClick={() => dialog.current?.close()}><X /></button>{selected && <><h3 id="poster-preview-title">{months[selected.month - 1]} {selected.year}</h3><PosterSlider key={selected.id} slides={selected.slides ?? [{ image: selected.image, title: selected.title }]} language="ms" /></>}</dialog>
  </div>;
}

export function ReportLibrary({ items }: { items: SustainabilityReport[] }) {
  // BugHerd #54: only years that have a published report get a tab (currently 2025).
  const years = [...new Set(items.map(item => item.year))].sort((a, b) => b - a);
  const [year, setYear] = useState(years[0]);
  const reports = items.filter(item => item.year === year);
  const [selected, setSelected] = useState<SustainabilityReport | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  return <div className="report-library"><nav className="report-years resource-years" aria-label="Tahun laporan">{years.map(value => <button key={value} type="button" aria-pressed={value === year} onClick={() => setYear(value)}>{value}</button>)}</nav>{reports.map(report => <article className="sustainability-report" key={report.id}><Media src={report.cover} alt={`Kulit ${report.title}`} sizes="(max-width: 767px) 70vw, 264px" /><div><h3>{report.title}</h3><p>{report.description}</p><button type="button" className="button" onClick={() => { setSelected(report); dialog.current?.showModal(); }}>Lihat Laporan <ArrowRight size={22} /></button></div></article>)}{!reports.length && <div className="resource-empty" role="status"><span className="sr-only">Laporan baharu akan dikemas kini di sini.</span></div>}
    <dialog ref={dialog} className="resource-dialog report-preview-dialog" aria-labelledby="report-preview-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }} onClose={() => setSelected(null)}><button className="resource-close" type="button" aria-label="Tutup laporan" onClick={() => dialog.current?.close()}><X /></button>{selected && <><div className="report-file-preview">{selected.pdfUrl ? <iframe src={selected.pdfUrl} title={`Pratonton ${selected.title}`} /> : <><FileText size={54} aria-hidden="true" /><p>Pratonton PDF belum tersedia</p><span>Fail laporan akan ditambah apabila dibekalkan.</span></>}</div><div><p className="eyebrow">Laporan — {selected.year}</p><h3 id="report-preview-title">{selected.title}</h3><p>{selected.description}</p>{selected.pdfUrl ? <a className="button" href={selected.pdfUrl} download><Download size={20} />Muat Turun PDF</a> : <button type="button" className="button" disabled><Download size={20} />Muat Turun PDF</button>}{selected.sample && <p className="resource-sample">Contoh susun atur — laporan belum diterbitkan.</p>}</div></>}</dialog>
  </div>;
}
