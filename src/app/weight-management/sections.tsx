import Image from 'next/image';
import Link from 'next/link';
import { careStatus, commonEffects, compounding, compoundingSource, seriousRisks, treatments, type TreatmentSlug } from './content';

function ProductImage({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <figure className="wm-product">
      <div className="wm-image">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 740px) 100vw, 50vw"
        />
      </div>
      <figcaption>Concept imagery · Illustrative packaging</figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section className="wm-hero">
      <div>
        <h1>Weight loss, <em>elevated.</em></h1>
        <p>Explore prescription weight-management options and see how an order would move from intake to independent clinician review and payment.</p>
        <div className="wm-actions">
          <Link className="wm-button" href="/treatments">Explore treatments</Link>
          <Link className="wm-button wm-secondary" href="/how-it-works">How it works</Link>
        </div>
      </div>
      <ProductImage
        src="/images/alture-hero-vial.jpg"
        alt="Oversized concept vial with sculptural glass in a warm studio"
        priority
      />
    </section>
  );
}

export function TreatmentCards({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2';
  const CardHeading = standalone ? 'h2' : 'h3';
  return (
    <section className={standalone ? "wm-section" : "wm-section wm-collection"} id="treatments">
      <Heading>Explore treatment options</Heading>
      <p>Explore injectable and oral options, how they work, and what to discuss with a clinician.</p>
      <div className="wm-grid wm-treatment-grid">
        {(Object.keys(treatments) as TreatmentSlug[]).map(slug => {
          const treatment = treatments[slug];
          return (
            <article className="wm-card" key={slug}>
              <ProductImage src={treatment.image} alt={treatment.imageAlt} />
              <div className="wm-card-copy">
                <CardHeading>{treatment.name}</CardHeading>
                <p className="wm-form">{treatment.form}</p>
                <p>{treatment.description}</p>
                <p>{treatment.approval}</p>
                <Link className="wm-button wm-secondary" href={`/treatments/${slug}`} aria-label={`Learn more about ${treatment.name}`}>Learn more</Link>
              </div>
            </article>
          );
        })}
      </div>
      <p>{compounding} <Link href="/transparency">Read about sourcing and FDA approval</Link>.</p>
    </section>
  );
}

export function TreatmentDetail({ slug }: { slug: TreatmentSlug }) {
  const treatment = treatments[slug];
  return (
    <article className="wm-section">
      <Link href="/treatments">All treatments</Link>
      <div className="wm-grid wm-detail">
        <div>
          <h1>{treatment.name}</h1>
          <p className="wm-form">{treatment.form}</p>
          <p>{treatment.description}</p>
          <p>{treatment.approval} A licensed provider evaluates whether a specific treatment is appropriate.</p>
          <section className="wm-safety" aria-labelledby="treatment-safety">
            <h2 id="treatment-safety">Side effects and safety</h2>
            <p>{commonEffects} {seriousRisks}</p>
            <p>Discuss your medical history, current medications and pregnancy plans with a healthcare provider. Read the <a href={treatment.label}>FDA materials for {treatment.brand}</a> for product-specific warnings.</p>
          </section>
        </div>
        <ProductImage src={treatment.image} alt={treatment.imageAlt} />
      </div>
      <h2>FDA approval and compounding</h2>
      <p>{compounding} <a href={compoundingSource}>Read the FDA guidance</a>.</p>
      <p>{careStatus}</p>
    </article>
  );
}

export function Journey({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2';
  return (
    <section className="wm-section wm-panel">
      <Heading>How it works</Heading>
      <p>{careStatus}</p>
      <ol className="wm-steps">
        <li>Explore treatment options.</li>
        <li>Complete a health intake form when ordering becomes available.</li>
        <li>Consult with an independent licensed healthcare provider.</li>
        <li>If approved, review your medication and final price before authorizing payment with ALTURE.</li>
      </ol>
      <Link className="wm-button" href="/order-preview">Preview the order process</Link>
    </section>
  );
}

export function Transparency({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2';
  return (
    <section className="wm-section wm-panel">
      <Heading>Transparency</Heading>
      <dl className="wm-facts">
        <div><dt>Roles and eligibility</dt><dd>ALTURE provides education. An independent licensed healthcare provider would assess eligibility, considering health history, current medications and treatment goals.</dd></div>
        <div><dt>Sourcing and pricing</dt><dd>Medication sources and pharmacy relationships have yet to be verified. Pricing and availability have yet to be established. Details will be published when confirmed.</dd></div>
        <div><dt>FDA approval and compounding</dt><dd>{compounding} <a href={compoundingSource}>Read the FDA guidance</a>.</dd></div>
        <div><dt>Risks and side effects</dt><dd>See each <Link href="/treatments">treatment detail page</Link> for side effects, serious risks, and FDA prescribing information.</dd></div>
      </dl>
      {!standalone && <Link href="/transparency">Read about transparency</Link>}
    </section>
  );
}

const questions = [
  ['Is semaglutide available as a tablet?', 'The FDA has approved Wegovy tablets for long-term weight management in eligible adults. ALTURE currently provides education. Medication availability through ALTURE has yet to be established.'],
  ['What are semaglutide and tirzepatide?', 'They are medicines that act on receptors involved in appetite regulation. Semaglutide targets GLP-1. Tirzepatide targets both GIP and GLP-1.'],
  ['How does medical weight management work?', 'A provider reviews your health history and goals and may discuss changes to daily habits, follow-up and medication when clinically appropriate.'],
  ['Who determines treatment eligibility?', 'An independent licensed healthcare provider evaluates eligibility and makes any prescribing decision.'],
  ['Can I book a provider consultation?', 'Consultations and health assessments are currently unavailable through ALTURE.'],
  ['Where would medication come from?', 'Medication sources and pharmacy relationships have yet to be verified. Sourcing details will be published once confirmed.'],
  ['How much does treatment cost, and when will it be available?', 'Pricing and availability have yet to be established. You can try the order preview with fictional selections.'],
];

export function Faq({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2';
  return (
    <section className="wm-section">
      <Heading>Frequently asked questions</Heading>
      {questions.map(([question, answer]) => (
        <details key={question}><summary>{question}</summary><p>{answer}</p></details>
      ))}
    </section>
  );
}
