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
      <section className="p2section">
        <h2>What we value</h2>
        <Cards items={[
          { title: "Movement", copy: "We value movement that fits your body and your daily life." },
          { title: "Freedom", copy: "You can explore your options, ask questions, and decide what matters to you." },
          { title: "Clear information", copy: "We explain how medications differ and where to find their official safety information." },
        ]} />
        <Link className="textlink" href="/wellness">Explore wellness education</Link>
      </section>
    </>
  );
}
