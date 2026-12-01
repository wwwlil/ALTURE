"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FaqQuestions from "./faq-questions";
import ProductOptions from "./product-options";
import Navigation from "./(phase2)/navigation";
import { careGuideHref, careRolesHref, homeHero, productShowcaseHref, siteImages } from "./(phase2)/shared";
import "./phase3-home.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const careSteps = [
  { title: "Compare options", description: "See how semaglutide and tirzepatide differ and how each is taken." },
  { title: "Check enrollment", description: "The care guide shows whether clinical intake is open." },
  { title: "Talk with a clinician", description: "A licensed clinician reviews your health history and decides whether a prescription is appropriate." },
];

export default function Home() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero-copy > *", { y: 24, opacity: 0, stagger: .13, duration: .85, ease: "power3.out" });
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.from(element, { y: 28, opacity: 0, duration: .8, scrollTrigger: { trigger: element, start: "top 90%", once: true } });
      });
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <>
      <a className="p3home-skip" href="#top">Skip to content</a>
      <Navigation home />
      <main ref={root}>
        <section id="top" className="hero weight-hero" tabIndex={-1}>
          <Image
            src={siteImages.trailGear.url}
            width={siteImages.trailGear.width}
            height={siteImages.trailGear.height}
            alt=""
            preload
            sizes="100vw"
            className="cover"
          />
          <div className="shade" />
          <div className="hero-copy">
            <h1>{homeHero.headline}</h1>
            <p>{homeHero.description}</p>
            <div className="weight-hero-actions">
              <Link className="cta light" href={productShowcaseHref}>
                Explore options <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link className="cta weight-hero-secondary" href={careGuideHref}>How care works</Link>
            </div>
          </div>
        </section>

        <ProductOptions />

        <section id="process" className="section" aria-labelledby="home-care-title">
          <div className="sectionhead reveal">
            <h2 id="home-care-title">What to expect</h2>
            <Link className="textlink" href={careGuideHref}>Read the care guide <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="steps">
            {careSteps.map(({ title, description }) => (
              <article className="reveal" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <p>MyOrbit Health provides the technology for planned care. <Link className="textlink" href={careRolesHref}>See who prescribes and fills prescriptions</Link></p>
        </section>

        <section id="faq" className="section faq" aria-labelledby="home-faq-title">
          <h2 id="home-faq-title">Common questions</h2>
          <div>
            <FaqQuestions featured />
            <Link className="public-faq-more" href="/faq">See all questions <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </section>
      </main>
    </>
  );
}
