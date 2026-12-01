import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { packagingCaption, products } from "@/lib/products";
import { programFacts } from "./(phase2)/shared";

export default function ProductOptions() {
  return (
    <section id="options" className="product-options" aria-labelledby="options-title">
      <header className="mb-5">
        <h2 id="options-title">Medical weight loss</h2>
        <p className="max-w-3xl text-lg leading-relaxed">
          When the changes you’ve made haven’t brought the progress you hoped for, it’s reasonable to ask what else could help. Explore GLP-1 options and the questions to discuss with your clinician.
        </p>
      </header>
      <p className="product-options-disclosure">{programFacts.education}</p>
      <ul className="product-options-grid" role="list">
        {products.map((product) => (
          <li key={product.slug}>
            <Link
              className="product-option-card"
              href={`/products/${product.slug}`}
              aria-labelledby={`${product.slug}-details`}
              aria-describedby={`${product.slug}-form ${product.slug}-description`}
            >
              <Image
                className="product-packaging-image"
                src={product.image}
                alt=""
                width={1200}
                height={900}
                sizes="(max-width: 760px) 88vw, (max-width: 1400px) 28vw, 400px"
              />
              <div className="product-option-card-text">
                <div>
                  <h3>{product.name}</h3>
                  <span id={`${product.slug}-form`} className="mt-1 block text-sm font-medium">{product.form}</span>
                </div>
                <p id={`${product.slug}-description`}>{product.comparisonDescription}</p>
                <span id={`${product.slug}-details`} className="product-option-action">
                  Explore {product.name.toLowerCase()} <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <p className="product-packaging-caption">{packagingCaption}</p>
    </section>
  );
}
