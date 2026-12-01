import Link from "next/link";
import Navigation from "./navigation";
import Motion from "./motion";
import { policyLinks, publicLinks } from "./shared";
import "./phase2.css";
import "./phase6.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="p2">
      <a className="p3skip" href="#p3main">Skip to content</a>
      <Navigation />
      <main id="p3main" tabIndex={-1}>
        <Motion />
        {children}
      </main>
      <footer className="p2footer">
        <Link href="/" className="p2brand">ALTURE</Link>
        <h2>Your years, elevated.</h2>
        <nav aria-label="Footer navigation">
          {[...publicLinks, ...policyLinks].map(({ label, href }) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>
        <p>Educational information only.</p>
      </footer>
    </div>
  );
}
