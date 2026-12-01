import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { packagingCaption, products } from "@/lib/products";

export default function ProductOptions() {
  return (
    <section id="options" className="product-options" aria-labelledby="options-title">
      <h2 id="options-title">Explore your options</h2>
      <ul className="product-options-grid" role="list">
        {products.map((product) => (
          <li key={product.slug}>
            <Link className="product-option-card" href={`/products/${product.slug}`}>
              <Image
                className="product-packaging-image"
                src={product.image}
                alt=""
                width={1200}
                height={900}
                sizes="(max-width: 760px) 88vw, (max-width: 1400px) 28vw, 400px"
              />
              <div className="product-option-card-text">
                <h3>{product.name}</h3>
                <span className="product-option-action">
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
