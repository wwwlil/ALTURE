import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Terms of use | ALTURE", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <article className="p2section p6legal">
      <h1>Terms of use</h1>
      <p className="p2notice">
        Draft for the ALTURE preview. The legal website operator, approved terms, and verified contact for terms questions still need confirmation.
      </p>
      <section>
        <h2>What this website provides</h2>
        <p>
          ALTURE provides general education about wellness, products, and the care process.
          For medical advice, diagnosis, or treatment, talk with a licensed clinician.
        </p>
      </section>
      <section>
        <h2>Care and purchases</h2>
        <p>
          You can browse without an account. This preview does not provide clinical visits or process medication orders or payments.
          A licensed clinician decides whether a prescription is appropriate after evaluating a patient.
        </p>
        <p><Link className="textlink" href="/how-it-works">See how care works</Link></p>
      </section>
    </article>
  );
}
