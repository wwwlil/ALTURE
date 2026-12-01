import Link from "next/link";
import { integrationStatus } from "@/lib/myorbithealth";
import { Cards, Hero, careAccessHref, productShowcaseHref } from "../shared";

export default function Page() {
  const integration = integrationStatus();

  return (
    <>
      <Hero
        title="How care works"
        copy="Start by comparing prescription weight loss options. A licensed clinician reviews your health history and decides whether treatment is appropriate."
        image="texture"
        action={{ label: "Check enrollment status", href: careAccessHref }}
      />
      <div className="p2section p6legal">
        <Cards items={[
          { title: "Compare options", copy: "Read about semaglutide, tirzepatide, and how each is taken." },
          { title: "Complete intake", copy: "When enrollment opens, the clinical platform will ask about your health history." },
          { title: "Talk with a clinician", copy: "A licensed clinician reviews your information. They decide whether to prescribe." },
        ]} />

        <section id="prescribing-and-pharmacy">
          <h2>Who prescribes and who fills my prescription?</h2>
          <dl>
            <dt><strong>ALTURE</strong></dt>
            <dd>Explains the program and prescription weight loss options.</dd>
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
              <p className="p2notice">ALTURE enrollment is closed. You can still explore all three options and learn how a clinician makes prescribing decisions.</p>
              <Link className="p2button" href={productShowcaseHref}>Explore options</Link>
            </>
          )}
        </section>
      </div>
    </>
  );
}
