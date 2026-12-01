import type { Metadata } from "next";

export const metadata: Metadata = { title: "Accessibility | ALTURE", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <article className="p2section p6legal">
      <h1>Accessibility</h1>
      <p className="p2notice">
        Draft for the ALTURE preview. A monitored channel for accessibility assistance still needs confirmation.
      </p>
      <section>
        <h2>Using the website</h2>
        <p>
          You can use Tab to move through links and controls and Enter to open links.
          Use the Skip to content link near the top of each page to bypass the main navigation.
        </p>
      </section>
      <section>
        <h2>Requesting assistance</h2>
        <p>ALTURE will list its verified assistance channel here once it has been confirmed.</p>
      </section>
    </article>
  );
}
