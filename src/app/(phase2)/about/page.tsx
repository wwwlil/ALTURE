import Link from "next/link";
import { Cards, Hero, productShowcaseHref } from "../shared";

export default function Page() {
  return (
    <>
      <Hero
        title="About ALTURE"
        copy="ALTURE helps you explore prescription weight loss options. We explain what the medications are, how they differ, and where a licensed clinician fits in."
        image="coastalTrail"
        action={{ label: "Explore options", href: productShowcaseHref }}
      />
      <div className="p2section">
        <section aria-labelledby="about-values">
          <h2 id="about-values">What we value</h2>
          <Cards items={[
            { title: "Movement", copy: "We value movement that fits your body and your daily life." },
            { title: "Freedom", copy: "You can explore your options, ask questions, and decide what matters to you." },
            { title: "Clear information", copy: "We explain how medications differ and where to find their official safety information." },
          ]} />
          <Link className="textlink" href="/wellness">Explore wellness education</Link>
        </section>
        <section className="mt-12 md:mt-16" aria-labelledby="about-how-we-work">
          <h2 id="about-how-we-work">How We Work</h2>
          <p className="mt-3 mb-6">Here’s what to expect from a clinical evaluation and what you can ask about next.</p>
          <Cards items={[
            {
              title: "Your history comes first",
              copy: "A licensed clinician reviews your health history before deciding whether a prescription is appropriate. You can bring questions about your current medications and treatment goals.",
            },
            {
              title: "Ask about the decision",
              copy: "If a treatment isn’t a good fit, ask your clinician why and what options you could consider next.",
            },
            {
              title: "Ask who to contact",
              copy: "Ask your clinician who oversees your care and whom to contact if questions come up after your evaluation.",
            },
          ]} />
        </section>
      </div>
    </>
  );
}
