import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy notice | ALTURE", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <article className="p2section p6legal">
      <h1>Privacy notice</h1>
      <p className="p2notice">
        Draft for the ALTURE preview. The legal name of the website operator and its privacy contact still need verification.
      </p>
      <section>
        <h2>Browsing ALTURE</h2>
        <p>
          You can browse product information, the care guide, and policies without an account.
          This preview has no public forms for submitting medical details, credentials, or payment information.
        </p>
      </section>
      <section>
        <h2>Technical information</h2>
        <p>
          Your browser sends technical information such as your IP address, browser details, and the page you request
          to the server that delivers the site. This application includes no analytics or advertising trackers in the preview.
          The live hosting provider, logging and retention practices, and any host-level tracking still need confirmation.
        </p>
      </section>
      <section>
        <h2>External websites</h2>
        <p>
          Links to medication guides, partner information, or social profiles take you to another website.
          Those websites explain their own privacy practices.
        </p>
        <p><Link className="textlink" href="/consent">Read the care consent overview</Link></p>
      </section>
    </article>
  );
}
