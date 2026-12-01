type SafetyLink = {
  label: string;
  href: `https://${string}`;
};

type ApprovedOption = {
  name: string;
  indications: readonly string[];
  safety: SafetyLink;
  prescribingInfo: `https://${string}`;
};

type Product = {
  slug: string;
  name: string;
  form: string;
  comparisonDescription: string;
  image: `/images/products/${string}.webp`;
  imageAlt: string;
  description: string;
  approvedOptions: readonly ApprovedOption[];
  compoundedOptionName: string;
};

const wegovyPrescribingInfo = "https://www.novo-pi.com/wegovy.pdf";
const wegovyGuide = `${wegovyPrescribingInfo}#page=19`;
const ozempicPrescribingInfo = "https://www.novo-pi.com/ozempic.pdf";

export const products: readonly Product[] = [
  {
    slug: "semaglutide-injection",
    name: "Semaglutide injection",
    form: "Injection under the skin",
    comparisonDescription: "The FDA-approved uses of semaglutide injections depend on the specific medication.",
    image: "/images/products/semaglutide-injection.webp",
    imageAlt: "Tall ivory carton with a subtle embossed mountain design",
    description: "Compare two injectable semaglutide medicines with different approved uses.",
    approvedOptions: [
      {
        name: "Wegovy® injection",
        indications: [
          "Long-term weight management with a lower-calorie diet and more physical activity. This use is approved for adults and children age 12 and up with obesity, and adults with overweight and at least one weight-related condition.",
          "Reducing the risk of major cardiovascular events, including heart attack and stroke, in adults with established cardiovascular disease and obesity or overweight. This use is also alongside a lower-calorie diet and more physical activity.",
          "Treating metabolic dysfunction-associated steatohepatitis (MASH) without cirrhosis in adults with moderate to advanced liver scarring (F2–F3). FDA granted accelerated approval for this use, and continued approval may depend on confirmation of clinical benefit.",
        ],
        safety: { label: "Wegovy injection Medication Guide (PDF)", href: wegovyGuide },
        prescribingInfo: wegovyPrescribingInfo,
      },
      {
        name: "Ozempic® injection",
        indications: [
          "Improving blood sugar in adults with type 2 diabetes alongside diet and exercise.",
          "Reducing the risk of major cardiovascular events, including heart attack and stroke, in adults with type 2 diabetes and established cardiovascular disease.",
          "Reducing the risk of sustained loss of kidney function, kidney failure, and death from cardiovascular causes in adults with type 2 diabetes and chronic kidney disease.",
        ],
        safety: { label: "Ozempic injection Medication Guide (PDF)", href: `${ozempicPrescribingInfo}#page=11` },
        prescribingInfo: ozempicPrescribingInfo,
      },
    ],
    compoundedOptionName: "Compounded semaglutide injection",
  },
  {
    slug: "semaglutide-tablets",
    name: "Semaglutide tablets",
    form: "Tablet taken by mouth",
    comparisonDescription: "Semaglutide tablets contain the same active ingredient as semaglutide injections.",
    image: "/images/products/semaglutide-tablets.webp",
    imageAlt: "Short amber tablet bottle with an ivory label and a brushed champagne cap",
    description: "Learn about an oral form of semaglutide and its approved uses.",
    approvedOptions: [
      {
        name: "Wegovy® tablets",
        indications: [
          "Long-term weight management with a lower-calorie diet and more physical activity in adults with obesity or adults with overweight and at least one weight-related condition.",
          "Reducing the risk of major cardiovascular events, including heart attack and stroke, in adults with established cardiovascular disease and obesity or overweight. This use is also alongside a lower-calorie diet and more physical activity.",
        ],
        safety: { label: "Wegovy tablets Medication Guide (PDF)", href: wegovyGuide },
        prescribingInfo: wegovyPrescribingInfo,
      },
    ],
    compoundedOptionName: "Compounded oral semaglutide",
  },
  {
    slug: "tirzepatide",
    name: "Tirzepatide",
    form: "Injection under the skin",
    comparisonDescription: "Tirzepatide has a different active ingredient from semaglutide.",
    image: "/images/products/tirzepatide.webp",
    imageAlt: "Slim amber vial with a narrow neck and a crimped metal cap",
    description: "Explore an injection with a different active ingredient from semaglutide.",
    approvedOptions: [
      {
        name: "Zepbound® injection",
        indications: [
          "Long-term weight management with a lower-calorie diet and more physical activity in adults with obesity or adults with overweight and at least one weight-related condition.",
          "Treating moderate to severe obstructive sleep apnea in adults with obesity, alongside a lower-calorie diet and more physical activity.",
        ],
        safety: { label: "Zepbound Medication Guide (PDF)", href: "https://pi.lilly.com/us/zepbound-us-mg.pdf" },
        prescribingInfo: "https://pi.lilly.com/us/zepbound-uspi.pdf",
      },
    ],
    compoundedOptionName: "Compounded tirzepatide injection",
  },
];

export const packagingCaption = "Illustrative packaging. Dispensed products and labels may differ.";

export const compoundingNotice =
  "Compounded drugs are not FDA-approved. FDA does not review them for safety, effectiveness, or quality before marketing.";

export const compoundedSafety: SafetyLink = {
  label: "FDA safety information on compounded GLP-1 drugs",
  href: "https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss",
};
