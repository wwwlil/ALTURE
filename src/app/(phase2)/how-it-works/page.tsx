import Link from "next/link";
import { integrationStatus } from "@/lib/myorbithealth";
import { Cards, Hero, productShowcaseHref } from "../shared";

export default function Page() {
  const integration = integrationStatus();

  return (
    <>
      <Hero
        tag="Care guide"
        title="Personal"
        accent="by design."
        copy="Learn how care would work, from exploring your options to talking with a licensed clinician."
        image="texture"
      />
      <div className="p2section p6legal">
        <Cards items={[
          { title: "01 / Explore", copy: "Read about products, the care process, and what to ask a clinician." },
          { title: "02 / Complete intake", copy: "When enrollment is open, the intake link takes you to the clinical platform." },
          { title: "03 / Meet a clinician", copy: "A licensed clinician reviews your information and decides whether a prescription is appropriate." },
        ]} />

        <section id="prescribing-and-pharmacy">
          <h2>Who prescribes and who fills my prescription?</h2>
          <dl>
            <dt><strong>ALTURE</strong></dt>
            <dd>Provides public information about the program and products.</dd>
            <dt><strong>MyOrbit Health</strong></dt>
            <dd>Provides the technology that connects the care team and pharmacy and sends prescriptions electronically.</dd>
            <dt><strong>Licensed clinician</strong></dt>
            <dd>Evaluates you and decides whether a prescription is appropriate.</dd>
            <dt><strong>Dispensing pharmacy</strong></dt>
            <dd>A pharmacy licensed for your state reviews the prescription and fills it if appropriate.</dd>
          </dl>

          <h3>Branded medications</h3>
          <p>A prescription for a branded medication can go to a retail or mail-order pharmacy that stocks it and is licensed for your state.</p>
          <h3>Patient-specific compounded medications</h3>
          <p>If an FDA-approved drug cannot meet your medical needs, a clinician may decide a compounded prescription is appropriate. A compounding pharmacy licensed for your state reviews that prescription and prepares the medication for you if it can fill it.</p>
          <p><a className="textlink" href="https://myorbithealth.com/pharmacy">Learn how MyOrbit Health connects clinicians and pharmacies</a></p>
        </section>

        <section id="care-access">
          <h2>Access to care</h2>
          {integration.connected ? (
            <>
              <p>Intake opens on the clinical platform. A licensed clinician makes the prescribing decision.</p>
              <a className="p2button" href={integration.intakeUrl}>Continue to clinical intake</a>
            </>
          ) : (
            <>
              <p className="p2notice">ALTURE enrollment is closed. You can browse products, learn how care works, and read our policies without an account.</p>
              <Link className="p2button" href={productShowcaseHref}>Browse products</Link>
            </>
          )}
        </section>
      </div>
    </>
  );
}
