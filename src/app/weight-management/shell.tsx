import Image from 'next/image';
import Link from 'next/link';
import './styles.css';

const links = [
  ['Treatments', '/treatments'],
  ['How it works', '/how-it-works'],
  ['Our providers', '/providers'],
  ['Transparency', '/transparency'],
  ['FAQ', '/faq'],
];

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="wm">
      <a className="wm-skip" href="#wm-main">Skip to content</a>
      <header className="wm-header">
        <Link className="wm-brand" href="/">
          <Image src="/alture-logo.svg" alt="" width={42} height={28} /> ALTURE
        </Link>
        <nav aria-label="Main navigation">
          {links.map(([label, url]) => <Link key={url} href={url}>{label}</Link>)}
        </nav>
        <Link className="wm-button" href="/treatments">Explore treatment</Link>
      </header>
      <main id="wm-main" tabIndex={-1}>{children}</main>
      <footer className="wm-footer">
        <Link className="wm-brand" href="/">ALTURE</Link>
        <nav aria-label="Footer navigation">
          {links.map(([label, url]) => <Link key={url} href={url}>{label}</Link>)}
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/terms">Terms of service</Link>
        </nav>
        <p>For education only. This website does not provide medical advice, consultations, prescriptions or medication sales. Discuss treatment decisions with a licensed healthcare provider.</p>
      </footer>
    </div>
  );
}
