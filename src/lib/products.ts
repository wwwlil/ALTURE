type Product = {
  slug: string;
  name: string;
  image: `/images/products/${string}.webp`;
  imageAlt: string;
  description: string;
};

export const products: readonly Product[] = [
  {
    slug: "semaglutide-injection",
    name: "Semaglutide injection",
    image: "/images/products/semaglutide-injection.webp",
    imageAlt: "Tall ivory carton with a subtle embossed mountain design",
    description: "Semaglutide in an injectable formulation.",
  },
  {
    slug: "semaglutide-tablets",
    name: "Semaglutide tablets",
    image: "/images/products/semaglutide-tablets.webp",
    imageAlt: "Short amber tablet bottle with an ivory label and a brushed champagne cap",
    description: "Semaglutide in an oral tablet formulation.",
  },
  {
    slug: "tirzepatide",
    name: "Tirzepatide",
    image: "/images/products/tirzepatide.webp",
    imageAlt: "Slim amber vial with a narrow neck and a crimped metal cap",
    description: "Tirzepatide in an injectable formulation.",
  },
];

export const packagingCaption = "Illustrative packaging. Dispensed products and labels may differ.";
