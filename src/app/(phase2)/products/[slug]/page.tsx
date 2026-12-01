import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { compoundedSafety, compoundingNotice, packagingCaption, products } from "@/lib/products";
import { integrationStatus } from "@/lib/myorbithealth";
import { CareRoles, careAccessHref, careGuideHref, productShowcaseHref, programFacts, publicPageMetadata } from "../../shared";

type Props = PageProps<"/products/[slug]">;

async function getProduct(params: Props["params"]) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  return product;
}

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct(params);

  return publicPageMetadata(product.name, product.description, {
    url: product.image,
    width: 1200,
    height: 900,
    alt: product.imageAlt,
  });
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct(params);
  const integration = integrationStatus();

  return (
    <article className="product-detail">
      <Link className="product-detail-back" href={productShowcaseHref}>
        <span aria-hidden="true">←</span> Back to all weight management options
      </Link>

      <header className="product-detail-grid">
        <div>
          <p className="product-detail-form">{product.form}</p>
          <h1>{product.name}</h1>
          <p className="product-detail-intro">{product.description}</p>
          <p className="product-detail-status">{programFacts.education}</p>
        </div>
        <figure>
          <Image
            className="product-packaging-image"
            src={product.image}
            alt={product.imageAlt}
            width={1200}
            height={900}
            sizes="(max-width: 760px) 88vw, (max-width: 1400px) 41vw, 584px"
          />
          <figcaption className="product-packaging-caption">{packagingCaption}</figcaption>
        </figure>
      </header>

      <div className="product-detail-answers">
        <section aria-labelledby="medication-access">
          <h2 id="medication-access">Availability and cost</h2>
          <p>
            {integration.connected ? "See the care guide for current enrollment information." : "ALTURE enrollment is closed."}
            {" "}{programFacts.availability}
          </p>
          <Link className="textlink" href={careAccessHref}>Check enrollment status</Link>
        </section>

        <section aria-labelledby="medication-options">
          <h2 id="medication-options">FDA-approved medication examples</h2>
          <ul className="product-medication-list" role="list">
            {product.approvedOptions.map((option) => (
              <li className="product-medication-option" key={option.name}>
                <h3>{option.name}</h3>
                <ul className="product-medication-indications">
                  {option.indications.map((indication) => <li key={indication}>{indication}</li>)}
                </ul>
                <div className="product-medication-links">
                  <a href={option.safety.href}>{option.safety.label}</a>
                  <a href={option.prescribingInfo} aria-label={`Full prescribing information for ${option.name} (PDF)`}>Full prescribing information (PDF)</a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="compounded-example">
          <h2 id="compounded-example">Compounded medication example</h2>
          <div className="product-medication-option product-medication-compounded">
            <h3>{product.compoundedOptionName}</h3>
            <p><strong>{compoundingNotice}</strong></p>
            <p>{programFacts.compounding}</p>
            <a href={compoundedSafety.href}>{compoundedSafety.label}</a>
          </div>
        </section>

        <section aria-labelledby="medication-decision">
          <h2 id="medication-decision">Who evaluates, prescribes, and fills?</h2>
          <CareRoles />
          <Link className="textlink" href={careGuideHref}>See how care works</Link>
        </section>

        <section aria-labelledby="medication-safety">
          <h2 id="medication-safety">Where can I read safety information?</h2>
          <p>
            The Medication Guide next to each branded example contains its warnings and possible side effects.
            The FDA link beside the compounded example explains risks of compounded GLP-1 drugs.
            Ask your prescriber or dispensing pharmacist about the exact medication you receive.
          </p>
        </section>
      </div>
    </article>
  );
}
