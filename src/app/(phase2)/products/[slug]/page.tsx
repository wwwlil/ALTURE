import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { compoundingNotice, packagingCaption, products } from "@/lib/products";
import { careGuideHref, productShowcaseHref, publicPageMetadata } from "../../shared";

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

  return publicPageMetadata(product.name, product.description, product.image);
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct(params);
  const { compoundedOption } = product;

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
          <p className="product-detail-status">
            Read about the uses and safety information for each option below. Check the care guide for enrollment status.
          </p>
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
        <section aria-labelledby="medication-options">
          <h2 id="medication-options">What are the options?</h2>
          <ul className="product-medication-list" role="list">
            {product.approvedOptions.map((option) => (
              <li className="product-medication-option" key={option.name}>
                <h3>{option.name}</h3>
                <p>{option.description}</p>
                <a href={option.safety.href}>{option.safety.label}</a>
              </li>
            ))}
            <li className="product-medication-option product-medication-compounded">
              <h3>{compoundedOption.name}</h3>
              <p>{compoundedOption.description}</p>
              <p>{compoundingNotice}</p>
              <a href={compoundedOption.safety.href}>{compoundedOption.safety.label}</a>
            </li>
          </ul>
        </section>

        <section aria-labelledby="medication-decision">
          <h2 id="medication-decision">Who decides whether it’s appropriate for me?</h2>
          <p>
            A licensed prescriber reviews your health history, current medications, and treatment
            goals with you and decides whether to prescribe a medication.
          </p>
        </section>

        <section aria-labelledby="medication-safety">
          <h2 id="medication-safety">Where can I read the safety information?</h2>
          <p>
            The Medication Guide linked with each FDA-approved option explains its warnings and
            possible side effects. The FDA link beside the compounded entry explains the risks
            of compounded GLP-1 drugs. Ask the prescriber or dispensing pharmacist which safety
            information applies to the exact product you receive.
          </p>
        </section>

        <Link className="p2button" href={careGuideHref}>See how care works</Link>
      </div>
    </article>
  );
}
