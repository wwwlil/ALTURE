import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { packagingCaption, products } from "@/lib/products";
import { programFacts } from "./(phase2)/shared";

export default function ProductOptions() {
  return (
    <section id="options" className="product-options" aria-labelledby="options-title">
      <h2 id="options-title">Weight management options</h2>
      <p className="product-options-disclosure">{programFacts.education}</p>
      <ul className="product-options-grid" role="list">
        {products.map((product) => (
          <li key={product.slug}>
            <Link
              className="product-option-card"
              href={`/products/${product.slug}`}
              aria-labelledby={`${product.slug}-title ${product.slug}-details`}
              aria-describedby={`${product.slug}-description`}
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
                <h3 id={`${product.slug}-title`}>{product.name}</h3>
                <p id={`${product.slug}-description`}>{product.description}</p>
                <span id={`${product.slug}-details`} className="product-option-action">
                  View details <ArrowUpRight size={16} aria-hidden="true" />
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
