const socialAccounts = [
  { name: 'Instagram', glyph: '\uf16d', url: 'https://www.instagram.com/nafashq' },
  { name: 'Facebook', glyph: '\uf39e', url: 'https://www.facebook.com/nafashq' },
  { name: 'TikTok', glyph: '\ue07b', url: 'https://www.tiktok.com/@nafashq' },
];

export function FooterSocial() {
  return <div className="footer-social" aria-label="Social media">{socialAccounts.map(account => <a key={account.name} className="footer-social-icon" href={account.url} target="_blank" rel="noopener noreferrer" aria-label={account.name}><span aria-hidden="true">{account.glyph}</span></a>)}</div>;
}

export function FooterDisclaimer({ english = false }: { english?: boolean }) {
  if (english) return <p className="footer-disclaimer">Disclaimer: Some images on this website are sourced from Noun Project and Pexels. We strive to adhere to the terms of use of these sources and provide proper attribution.<br />If there are any concerns about the usage of these images, please contact us directly. We appreciate the contributions of these sources.</p>;
  return <p className="footer-disclaimer">Penafian: Sesetengah imej di laman web ini diperoleh daripada Noun Project dan Pexels. Kami berusaha mematuhi syarat penggunaan sumber tersebut dan memberikan kredit yang sewajarnya.<br />Sekiranya terdapat sebarang kebimbangan mengenai penggunaan imej ini, sila hubungi kami secara terus. Kami menghargai sumbangan sumber-sumber tersebut.</p>;
}
