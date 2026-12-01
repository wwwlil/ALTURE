import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Privacy policy | ALTURE' };

export default function Privacy() {
  return (
    <article className="p2section p6legal">
      <h1>Privacy policy</h1>
      <p>Last updated December 1, 2026</p>
      <p>This policy describes information handled when using the ALTURE educational website and its demo pages.</p>
      <section>
        <h2>Information handled by the website</h2>
        <p>The website does not offer live registration, clinical intake, or checkout. The consultation demo uses predefined fictional choices held in the page while you use it. Please keep medical information, credentials, and payment details out of this website.</p>
        <p>Hosting and infrastructure services may receive technical information when your browser requests a page, such as your IP address, browser details, requested URL, and request time.</p>
      </section>
      <section>
        <h2>Technical processing and retention</h2>
        <p>Hosting services may use request information to deliver pages, troubleshoot errors, and protect the site. Their logging settings and policies govern how long those services retain technical records.</p>
      </section>
      <section>
        <h2>External websites</h2>
        <p>Links to FDA materials and other outside websites take you to services with their own privacy practices. Their policies apply when you visit them.</p>
      </section>
      <section>
        <h2>Privacy questions and policy updates</h2>
        <p>See the <Link href="/contact">contact page</Link> for ALTURE contact availability. We will post updates here and revise the date above. Any future clinical or purchasing service would require a policy addressing the information that service handles.</p>
      </section>
    </article>
  );
}
