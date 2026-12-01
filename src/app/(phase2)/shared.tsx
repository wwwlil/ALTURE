import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const productShowcaseHref = "/#options";
export const careGuideHref = "/how-it-works";
export const careAccessHref = `${careGuideHref}#care-access`;
export const careRolesHref = `${careGuideHref}#prescribing-and-pharmacy`;

export const programFacts = {
  education: "These are educational examples. ALTURE has not confirmed them as program offerings.",
  availability: "ALTURE has not confirmed service areas, patient pricing, or what a price would include.",
  compounding: "When legally permitted, a licensed compounding pharmacy can prepare a medication prescribed for an individual whose medical needs cannot be met by an FDA-approved drug.",
  roles: {
    storefront: "ALTURE provides the storefront and explains the program and medication options.",
    technology: "MyOrbit Health provides technology for the planned care pathway, including sending signed prescriptions electronically and routing them to pharmacies.",
    clinician: "A licensed clinician evaluates you and decides whether to prescribe.",
    pharmacy: "A pharmacy licensed to serve your state reviews the prescription and dispenses it if appropriate.",
  },
} as const;

export function CareRoles() {
  const { storefront, technology, clinician, pharmacy } = programFacts.roles;

  return (
    <dl className="care-role-list">
      <dt>ALTURE storefront</dt><dd>{storefront}</dd>
      <dt>MyOrbit Health technology</dt><dd>{technology}</dd>
      <dt>Treating clinician</dt><dd>{clinician}</dd>
      <dt>Dispensing pharmacy</dt><dd>{pharmacy}</dd>
    </dl>
  );
}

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

type PublicImage = {
  url: string;
  width: number;
  height: number;
  alt: string;
};

export const siteImages = {
  trailGear: {
    url: "/images/trail-gear.webp",
    width: 1600,
    height: 900,
    alt: "A folded linen jacket, walking shoes and a metal bottle on a stone bench by a trail",
  },
  coastalTrail: {
    url: "/images/coastal-walking-trail.webp",
    width: 1500,
    height: 1000,
    alt: "An empty trail climbing through coastal grasses to an overlook above the sea",
  },
  careDesk: {
    url: "/images/care-desk.webp",
    width: 1500,
    height: 1000,
    alt: "A closed notebook, pencil and glass of water on a warm neutral desk",
  },
  stoneStillLife: {
    url: "/images/texture.jpg",
    width: 1672,
    height: 941,
    alt: "Travertine objects in warm sunlight",
  },
} satisfies Record<string, PublicImage>;

type SiteImageKey = keyof typeof siteImages;

export function publicPageMetadata(title: string, description: string, image: PublicImage = siteImages.trailGear): Metadata {
  const brandedTitle = `${title} | ALTURE`;
  return {
    title: brandedTitle,
    description,
    openGraph: { title: brandedTitle, description, images: [image] },
    twitter: { card: "summary_large_image", title: brandedTitle, description, images: [{ url: image.url, alt: image.alt }] },
  };
}

type HeroProps = {
  tag?: string;
  title: string;
  accent?: string;
  copy: string;
  image: SiteImageKey;
  action?: { label: string; href: string };
};

export function Hero({
  tag, title, accent, copy, image, action = { label: "How care works", href: careGuideHref },
}: HeroProps) {
  const { url, width, height, alt } = siteImages[image];

  return (
    <section className="p2hero">
      <div className="p2intro">
        {tag && <p className="p2tag">{tag}</p>}
        <h1>{title}{accent && <><br /><em>{accent}</em></>}</h1>
        <p>{copy}</p>
        <Link className="p2button" href={action.href}>{action.label}</Link>
      </div>
      <div className="p2photo" data-image={image}>
        <Image
          src={url}
          width={width}
          height={height}
          alt={image === "stoneStillLife" ? "" : alt}
          sizes="(max-width: 850px) 100vw, 50vw"
          preload
        />
      </div>
    </section>
  );
}

export function Cards({ items }: { items: { title: string; copy: string; href?: string; image?: SiteImageKey }[] }) {
  return (
    <div className="p2grid">
      {items.map(({ title, copy, href, image }) => (
        <article className="p2card" key={title}>
          {image && (
            <div className="p2photo">
              <Image
                src={siteImages[image].url}
                width={siteImages[image].width}
                height={siteImages[image].height}
                alt={image === "stoneStillLife" ? "" : siteImages[image].alt}
                sizes="(max-width: 850px) 100vw, 33vw"
              />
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
