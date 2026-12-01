import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { packagingCaption, products } from "@/lib/products";

type Props = PageProps<"/products/[slug]">;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  return {
    title: `${product.name} | ALTURE`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  return (
    <article className="product-detail">
      <Link className="textlink" href="/#options">Back to all options</Link>
      <div className="product-detail-grid">
        <div>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <p>Clinical services are currently in development.</p>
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
      </div>
    </article>
  );
}
