import type { Metadata } from "next";

export const metadata: Metadata = { title: "HIPAA Notice | ALTURE", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <article className="p2section p6legal">
      <h1>HIPAA Notice</h1>
      <p className="p2notice">
        Draft for the ALTURE preview. The treating entity’s verified legal name and approved Notice of Privacy Practices have not been supplied.
      </p>
      <section>
        <h2>Notice of Privacy Practices</h2>
        <p>
          A treating entity’s notice explains its health information practices, your privacy rights, and whom to contact with questions.
        </p>
        <p>
          <a className="textlink" href="https://healthit.gov/privacy-security/hipaa-basics/hipaa-consumers/">
            Read the federal consumer guide to HIPAA notices
          </a>
        </p>
      </section>
    </article>
  );
}
