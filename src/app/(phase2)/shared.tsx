import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const productShowcaseHref = "/#options";
export const careGuideHref = "/how-it-works";
export const careAccessHref = `${careGuideHref}#care-access`;
export const careRolesHref = `${careGuideHref}#prescribing-and-pharmacy`;

export const homeHero = {
  headline: "Explore prescription weight loss options.",
  description: "Learn about semaglutide and tirzepatide, compare medication forms, and see how a clinician decides whether treatment is right for you.",
};

export const publicLinks = [
  { label: "Weight loss options", href: productShowcaseHref },
  { label: "How care works", href: careGuideHref },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
] as const;

export function publicPageMetadata(title: string, description: string, image = "/images/hero.jpg"): Metadata {
  const brandedTitle = `${title} | ALTURE`;
  return {
    title: brandedTitle,
    description,
    openGraph: { title: brandedTitle, description, images: [image] },
    twitter: { card: "summary_large_image", title: brandedTitle, description, images: [image] },
  };
}

type HeroProps = {
  tag?: string;
  title: string;
  accent?: string;
  copy: string;
  image: string;
  action?: { label: string; href: string };
};

export function Hero({
  tag, title, accent, copy, image, action = { label: "How care works", href: careGuideHref },
}: HeroProps) {
  return (
    <section className="p2hero">
      <div className="p2intro">
        {tag && <p className="p2tag">{tag}</p>}
        <h1>{title}{accent && <><br /><em>{accent}</em></>}</h1>
        <p>{copy}</p>
        <Link className="p2button" href={action.href}>{action.label}</Link>
      </div>
      <div className="p2photo">
        <Image src={`/images/${image}.jpg`} alt="" fill sizes="(max-width: 850px) 100vw, 50vw" priority />
      </div>
    </section>
  );
}

export function Cards({ items }: { items: { title: string; copy: string; href?: string; image?: string }[] }) {
  return (
    <div className="p2grid">
      {items.map(({ title, copy, href, image }) => (
        <article className="p2card" key={title}>
          {image && (
            <div className="p2photo">
              <Image src={`/images/${image}.jpg`} alt="" fill sizes="(max-width: 850px) 100vw, 33vw" />
            </div>
          )}
          <h3>{title}</h3>
          <p>{copy}</p>
          {href && <Link href={href}>Learn about {title.toLowerCase()}</Link>}
        </article>
      ))}
    </div>
  );
}
