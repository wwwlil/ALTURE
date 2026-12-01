import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { notFound } from "next/navigation";
import AssessmentPreview from "./assessment-preview";
import "./product-detail.css";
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

const semaglutideFormats = [
  { slug: "semaglutide-injection", label: "Injection" },
  { slug: "semaglutide-tablets", label: "Tablets" },
] as const;

export default async function ProductPage({ params }: Props) {
  const product = await getProduct(params);
  const integration = integrationStatus();
  const firstGuide = product.approvedOptions[0]?.safety ?? compoundedSafety;

  return (
    <article className="product-detail">
      <nav className="product-breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li><Link href={productShowcaseHref}>Weight loss options</Link></li>
          <li aria-current="page">{product.name}</li>
        </ol>
      </nav>

      <header className="product-hero">
        <div className="product-hero-title">
          <p className="product-detail-form">Medical weight loss</p>
          <h1>{product.name}</h1>
        </div>

        <figure className="product-hero-gallery">
          <div className="product-hero-frame">
            <Image
              className="product-packaging-image"
              src={product.image}
              alt={product.imageAlt}
              width={1200}
              height={900}
              sizes="(max-width: 760px) 88vw, (max-width: 1450px) 43vw, 660px"
              preload
            />
            <Image className="product-hero-mark" src="/alture-logo.svg" alt="" width={38} height={22} />
          </div>
          <figcaption className="product-packaging-caption">{packagingCaption}</figcaption>
        </figure>

        <div className="product-hero-decision">
          <p className="product-detail-intro">{product.comparisonDescription}</p>
          <p className="product-hero-form">{product.form}</p>
          {semaglutideFormats.some(({ slug }) => slug === product.slug) && (
            <nav className="product-format" aria-label="Semaglutide format">
              {semaglutideFormats.map(({ slug, label }) => (
                <Link key={slug} href={`/products/${slug}`} aria-current={slug === product.slug ? "page" : undefined}>
                  {label}
                </Link>
              ))}
            </nav>
          )}

          <AssessmentPreview key={product.slug} productName={product.name} />
          <a className="product-safety-link" href={firstGuide.href}>{firstGuide.label}</a>

          {integration.connected && (
            <a className="product-safety-link" href={integration.intakeUrl}>Continue to clinical intake</a>
          )}
          <p className="product-detail-status">{programFacts.education}</p>
        </div>
      </header>

      <section className="product-accordions" aria-label="Product details">
        <details>
          <summary>About this option <ChevronDown size={20} aria-hidden="true" /></summary>
          <div className="product-accordion-body">
            <h2>FDA-approved medication examples</h2>
            <ul className="product-medication-list" role="list">
              {product.approvedOptions.map((option) => (
                <li className="product-medication-option" key={option.name}>
                  <h3>{option.name}</h3>
                  <ul className="product-medication-indications">
                    {option.indications.map((indication) => <li key={indication}>{indication}</li>)}
                  </ul>
                  <a href={option.prescribingInfo} aria-label={`Full prescribing information for ${option.name} (PDF)`}>Full prescribing information (PDF)</a>
                </li>
              ))}
            </ul>
            <h2>Compounded medication example</h2>
            <div className="product-medication-option product-medication-compounded">
              <h3>{product.compoundedOptionName}</h3>
              <p><strong>{compoundingNotice}</strong></p>
              <p>{programFacts.compounding}</p>
              <a href={compoundedSafety.href}>{compoundedSafety.label}</a>
            </div>
          </div>
        </details>

        <details>
          <summary>What happens after intake? <ChevronDown size={20} aria-hidden="true" /></summary>
          <div className="product-accordion-body">
            <p>When enrollment is open, a licensed clinician reviews your health history and decides whether a prescription is appropriate.</p>
            <CareRoles />
            <h2>Availability and cost</h2>
            <p>
              {integration.connected ? "See the care guide for current enrollment information." : "ALTURE enrollment is closed."}
              {" "}{programFacts.availability}
            </p>
            <Link className="product-safety-link" href={careAccessHref}>Check enrollment status</Link>
            <Link className="product-safety-link" href={careGuideHref}>See how care works</Link>
          </div>
        </details>

        <details>
          <summary>Safety information <ChevronDown size={20} aria-hidden="true" /></summary>
          <div className="product-accordion-body">
            <p>The Medication Guides explain warnings and possible side effects. Ask your prescriber or dispensing pharmacist about the exact medication you receive.</p>
            <ul className="product-guide-list" role="list">
              {product.approvedOptions.map(({ name, safety }) => (
                <li key={name}><a className="product-safety-link" href={safety.href}>{safety.label}</a></li>
              ))}
              <li><a className="product-safety-link" href={compoundedSafety.href}>{compoundedSafety.label}</a></li>
            </ul>
          </div>
        </details>
      </section>
    </article>
  );
}
