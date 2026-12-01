import Image from "next/image";
import Link from "next/link";

const policies = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "HIPAA Notice", href: "/hipaa-notice" },
  { label: "Accessibility", href: "/accessibility" },
] as const;

function getInstagramProfile(instagramUrl: string | undefined) {
  if (!instagramUrl) return null;

  try {
    const url = new URL(instagramUrl);
    if (
      url.protocol !== "https:" ||
      !["instagram.com", "www.instagram.com"].includes(url.hostname) ||
      url.port || url.username || url.password
    ) {
      return null;
    }

    const handle = url.pathname.match(/^\/([a-z0-9._]{1,30})\/?$/i)?.[1];
    return handle ? { handle, href: `https://www.instagram.com/${handle}/` } : null;
  } catch {
    return null;
  }
}

export default function SiteFooter() {
  const instagram = getInstagramProfile(process.env.ALTURE_INSTAGRAM_URL);

  return (
    <footer id="site-footer" className="site-footer">
      <div className="site-footer-inner">
        <Link className="site-footer-wordmark" href="/" aria-label="ALTURE home">
          <Image src="/alture-logo.svg" alt="" width={27} height={15} />
          ALTURE
        </Link>
        <p className="site-footer-tagline">Your years, elevated.</p>
        <nav className="site-footer-policies" aria-label="Footer policies">
          {policies.map(({ label, href }) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>
        <div className="site-footer-bottom">
          <p className="site-footer-notice">
            © 2026 ALTURE. All rights reserved. · ALTURE provides information about weight management. Licensed clinicians make treatment decisions. For a medical emergency, call your local emergency number.
          </p>
          {instagram && (
            <a className="site-footer-instagram" href={instagram.href} aria-label={`Instagram @${instagram.handle}`}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              @{instagram.handle}
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
