type MedicationOption = {
  name: string;
  description: string;
  safety: { label: string; href: `https://${string}` };
};

type Product = {
  slug: string;
  name: string;
  form: string;
  image: `/images/products/${string}.webp`;
  imageAlt: string;
  description: string;
  approvedOptions: readonly MedicationOption[];
  compoundedOption: MedicationOption;
};

const wegovyGuide = "https://www.novo-pi.com/wegovy.pdf#page=19";
const compoundedSafety = {
  label: "FDA safety information on compounded GLP-1 drugs",
  href: "https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss",
} as const;

export const products: readonly Product[] = [
  {
    slug: "semaglutide-injection",
    name: "Semaglutide injection",
    form: "Injection under the skin",
    image: "/images/products/semaglutide-injection.webp",
    imageAlt: "Tall ivory carton with a subtle embossed mountain design",
    description: "Injectable semaglutide is used in several prescription products with different FDA-approved uses.",
    approvedOptions: [
      {
        name: "Wegovy® injection",
        description: "One FDA-approved use of Wegovy injection is long-term weight management with diet and physical activity in adults and adolescents 12 and older with obesity, and in adults with overweight and a weight-related health condition.",
        safety: { label: "Wegovy injection Medication Guide (PDF)", href: wegovyGuide },
      },
      {
        name: "Ozempic® injection",
        description: "Ozempic injection is FDA-approved to improve blood sugar in adults with type 2 diabetes alongside diet and exercise. It also has specific heart and kidney indications for adults with type 2 diabetes and certain related conditions.",
        safety: { label: "Ozempic injection Medication Guide (PDF)", href: "https://www.novo-pi.com/ozempic.pdf#page=11" },
      },
    ],
    compoundedOption: {
      name: "Compounded semaglutide injection",
      description: "A prescriber may consider a compounded injection if an FDA-approved drug cannot meet a patient's medical needs.",
      safety: compoundedSafety,
    },
  },
  {
    slug: "semaglutide-tablets",
    name: "Semaglutide tablets",
    form: "Tablet taken by mouth",
    image: "/images/products/semaglutide-tablets.webp",
    imageAlt: "Short amber tablet bottle with an ivory label and a brushed champagne cap",
    description: "Semaglutide tablets are a prescription option whose approved uses depend on the specific product.",
    approvedOptions: [
      {
        name: "Wegovy® tablets",
        description: "Wegovy tablets are FDA-approved for long-term weight management in adults with obesity or with overweight and a weight-related health condition. They are also approved to lower the risk of major cardiovascular events in adults with established cardiovascular disease and obesity or overweight. Both uses are alongside diet and physical activity.",
        safety: { label: "Wegovy tablets Medication Guide (PDF)", href: wegovyGuide },
      },
    ],
    compoundedOption: {
      name: "Compounded oral semaglutide",
      description: "If an FDA-approved drug cannot meet a patient's medical needs, the prescriber and dispensing pharmacist can discuss whether an appropriate compounded oral formulation exists for that patient.",
      safety: compoundedSafety,
    },
  },
  {
    slug: "tirzepatide",
    name: "Tirzepatide",
    form: "Injection under the skin",
    image: "/images/products/tirzepatide.webp",
    imageAlt: "Slim amber vial with a narrow neck and a crimped metal cap",
    description: "Tirzepatide is an active ingredient in prescription injections with product-specific FDA-approved uses.",
    approvedOptions: [
      {
        name: "Zepbound® injection",
        description: "Zepbound is FDA-approved for long-term weight management in adults with obesity or with overweight and a weight-related health condition, and for moderate to severe obstructive sleep apnea in adults with obesity. Both uses are alongside diet and physical activity. The U.S. label lists single-dose pens, single-dose vials, multi-dose vials, and a single-patient-use KwikPen.",
        safety: { label: "Zepbound Medication Guide (PDF)", href: "https://pi.lilly.com/us/zepbound-us-mg.pdf" },
      },
    ],
    compoundedOption: {
      name: "Compounded tirzepatide injection",
      description: "A prescriber may consider a compounded injection if an FDA-approved drug cannot meet a patient's medical needs.",
      safety: compoundedSafety,
    },
  },
];

export const packagingCaption = "Illustrative packaging. Dispensed products and labels may differ.";

export const compoundingNotice =
  "Compounded drugs are not FDA-approved. FDA does not review them for safety, effectiveness, or quality before marketing.";
