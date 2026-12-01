import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { compoundingNotice } from "@/lib/products";
import { careAccessHref, careGuideHref, careRolesHref, productShowcaseHref, programFacts } from "./(phase2)/shared";

type Question = {
  id: string;
  question: string;
  answer: string;
  link: { label: string; href: string };
  featured?: boolean;
};

const questions: readonly Question[] = [
  {
    id: "care-team",
    question: "What does ALTURE do, and who provides my care?",
    answer: `${programFacts.roles.storefront} ${programFacts.roles.clinician} ${programFacts.roles.pharmacy}`,
    link: { label: "See who provides care", href: careRolesHref },
    featured: true,
  },
  {
    id: "product-differences",
    question: "How do semaglutide injections, semaglutide tablets, and tirzepatide differ?",
    answer: "Semaglutide comes as an injection under the skin or a tablet taken by mouth. Tirzepatide has a different active ingredient from semaglutide and is given by injection. Approved uses depend on the specific medication.",
    link: { label: "Compare weight management options", href: productShowcaseHref },
    featured: true,
  },
  {
    id: "wegovy-and-ozempic",
    question: "Where do Wegovy® and Ozempic® fit into these options?",
    answer: "Wegovy® is a brand of semaglutide with FDA-approved injection and tablet forms, both with an indication for long-term weight management in eligible patients. Ozempic® injection also contains semaglutide, and its FDA-approved uses cover specific needs in adults with type 2 diabetes.",
    link: { label: "Read about Wegovy and Ozempic injections", href: "/products/semaglutide-injection" },
  },
  {
    id: "compounded-medications",
    question: "What does “compounded” mean, and who prepares the medication?",
    answer: `${programFacts.compounding} ${compoundingNotice}`,
    link: { label: "Read how prescriptions are filled", href: careRolesHref },
  },
  {
    id: "prescription-decision",
    question: "Does completing a consultation guarantee a prescription?",
    answer: "No. A licensed clinician evaluates you and decides whether a prescription is appropriate.",
    link: { label: "See how clinical evaluation works", href: careGuideHref },
    featured: true,
  },
  {
    id: "availability-and-cost",
    question: "Is care available in my state, and what will it cost?",
    answer: `Check the care guide for current enrollment status. ${programFacts.availability}`,
    link: { label: "Check current enrollment status", href: careAccessHref },
    featured: true,
  },
  {
    id: "lab-work",
    question: "Will I need lab work?",
    answer: "Your clinician decides whether lab work is needed. If they order a test, they’ll explain how to complete it and review the results with you.",
    link: { label: "Read about the care process", href: careGuideHref },
  },
  {
    id: "medication-instructions",
    question: "Who can answer questions about storage, a missed dose, or switching treatments?",
    answer: "For storage or a missed dose, use the information that came with your prescription or ask your dispensing pharmacist. Talk with your prescribing clinician about switching treatments.",
    link: { label: "Find medication safety information", href: productShowcaseHref },
  },
  {
    id: "clinical-privacy",
    question: "Where can I find the privacy notice for my clinical care?",
    answer: "Check the HIPAA Notice page for the status of the treating entity’s Notice of Privacy Practices. You can also ask your clinician’s office for a copy once you have a treating clinician.",
    link: { label: "View the HIPAA Notice page", href: "/hipaa-notice" },
  },
];

export default function FaqQuestions({ featured = false }: { featured?: boolean }) {
  const items = featured ? questions.filter((item) => item.featured) : questions;
  const group = featured ? "home-faq" : "all-faq";

  return (
    <div className="public-faq-list">
      {items.map(({ id, question, answer, link }) => (
        <details className="public-faq-item" key={id} name={group}>
          <summary className="public-faq-question">
            {question}
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <div className="public-faq-answer">
            <p>{answer}</p>
            <Link href={link.href}>{link.label}</Link>
          </div>
        </details>
      ))}
    </div>
  );
}
