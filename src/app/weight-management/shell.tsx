import Image from 'next/image';
import Link from 'next/link';
import './styles.css';

const links = [
  ['Treatments', '/treatments'],
  ['How it works', '/how-it-works'],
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
    </div>
  );
}
