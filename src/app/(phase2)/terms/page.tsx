import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Terms of service | ALTURE' };

export default function Terms() {
  return (
    <article className="p2section p6legal">
      <h1>Terms of service</h1>
      <p>Last updated December 1, 2026</p>
      <p>These terms apply to use of the ALTURE educational website and its demo pages.</p>
      <section>
        <h2>Educational information</h2>
        <p>ALTURE provides general information about weight management. A licensed healthcare provider can advise you about diagnosis, eligibility, and treatment based on your circumstances. If you have a medical emergency, contact local emergency services.</p>
      </section>
      <section>
        <h2>Availability and product information</h2>
        <p>Appointments, prescriptions, medication orders, and payments are unavailable through this website. Medication descriptions are educational, and images show packaging concepts. Use the prescribing information linked on each treatment page for product-specific information.</p>
      </section>
      <section>
        <h2>Using the website</h2>
        <p>Use the demo with fictional information only. Do not impersonate another person, attempt to access restricted systems, or interfere with the operation of the website. Website content may be used for personal informational purposes, subject to applicable law.</p>
      </section>
      <section>
        <h2>Privacy and external information</h2>
        <p>See our <Link href="/privacy">privacy policy</Link> for information about the website. External sites are subject to their own terms and privacy policies.</p>
      </section>
      <section>
        <h2>Changes and questions</h2>
        <p>We may update these terms as the website changes. Updates will appear here with a revised date. See the <Link href="/contact">contact page</Link> for ALTURE contact availability. Your rights under applicable law continue to apply.</p>
      </section>
    </article>
  );
}
