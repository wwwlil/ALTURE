"use client";
import {useRef,useState} from 'react';
import "./phase3-home.css";
import Image from 'next/image';
import {ArrowUpRight,Plus,Minus} from 'lucide-react';
import Link from 'next/link';
import gsap from 'gsap';
import {useGSAP} from '@gsap/react';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import ProductOptions from './product-options';
import Navigation from './(phase2)/navigation';
import { careRolesHref, productShowcaseHref } from './(phase2)/shared';
gsap.registerPlugin(useGSAP,ScrollTrigger);
const topics=[{title:'Movement & mobility',image:'movement',copy:'Explore everyday movement, mobility habits and ways to stay active.'},{title:'Longevity & wellness',image:'longevity',copy:'Discover the foundations of healthy aging, sleep and preventive care.'},{title:'Metabolic health',image:'texture',copy:'Learn about nutrition, metabolic health and individualized medical evaluation.'}];
const questions=[['What is ALTURE?','ALTURE is a wellness education brand focused on movement, healthy aging and informed healthcare decisions.'],['How will clinical care work?','Our planned clinical pathway begins with a secure intake and an independent evaluation by a licensed clinician.'],['Is treatment guaranteed?','No. A clinician must determine whether any treatment is appropriate.'],['Do I need an account to browse?','No. Product information, the care guide and policies are open to everyone.']];
export default function Home(){const root=useRef<HTMLElement>(null);const [open,setOpen]=useState<number|null>(0);
useGSAP(()=>{const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{gsap.from('.hero-copy > *',{y:24,opacity:0,stagger:.13,duration:.85,ease:'power3.out'});gsap.utils.toArray<HTMLElement>('.reveal').forEach(el=>gsap.from(el,{y:28,opacity:0,duration:.8,scrollTrigger:{trigger:el,start:'top 90%',once:true}}));});return ()=>mm.revert();},{scope:root});
return <main ref={root}><a className="p3home-skip" href="#top">Skip to content</a>
<Navigation home />
<section id="top" className="hero" tabIndex={-1}><Image src="/images/hero.jpg" alt="Two people walking along a coastal trail" fill priority sizes="100vw" className="cover"/><div className="shade"/><div className="hero-copy"><p className="eyebrow">MOVEMENT / LONGEVITY / FREEDOM</p><h1>Your years,<br/><em>elevated.</em></h1><p>More movement. More experiences. More life.</p><Link className="cta light" href={productShowcaseHref}>Browse products <ArrowUpRight size={18} aria-hidden="true"/></Link></div><span className="hero-index">01 / THE ART OF LIVING WELL</span></section>
<ProductOptions />
<div className="strip"><span>Movement</span><span>Healthy aging</span><span>Informed care</span></div>
<section id="wellness" className="section"><div className="sectionhead reveal"><p className="eyebrow">01 / EXPLORE WELLNESS</p><h2>Make room for<br/>more life.</h2><p>Wellness is not one size fits all. Start with what matters to you.</p></div><div className="cards">{topics.map((t,i)=><article key={t.title} className="topic reveal"><div className="photo"><Image src={`/images/${t.image}.jpg`} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" className="cover"/></div><p className="eyebrow">0{i+1} / WELLNESS</p><h3>{t.title}</h3><p>{t.copy}</p><a href={["/wellness/movement","/wellness/longevity","/wellness/metabolic-health"][i]} className="textlink">Explore more <ArrowUpRight size={16}/></a></article>)}</div></section>
<section id="approach" className="split"><div className="splitphoto"><Image src="/images/longevity.jpg" alt="Active lifestyle outdoors" fill sizes="(max-width: 760px) 100vw, 50vw" className="cover"/></div><div className="splitcopy reveal"><p className="eyebrow">02 / OUR PHILOSOPHY</p><h2>Life is meant<br/>to be lived.</h2><p>We believe in thoughtful wellness, accessible education and care guided by qualified medical professionals.</p><a className="cta" href="/how-it-works">See how it works <ArrowUpRight size={18}/></a></div></section>
<section id="process" className="section"><div className="sectionhead reveal"><p className="eyebrow">03 / THE PLANNED CARE EXPERIENCE</p><h2>Personal by design.</h2><p>MyOrbit Health provides technology for the planned care pathway. <Link style={{ textDecoration: "underline" }} href={careRolesHref}>See who prescribes and fills prescriptions</Link></p></div><div className="steps">{[['Explore','Learn about wellness and your options.'],['Complete an intake','Use the authorized secure clinical platform when available.'],['Meet your clinician','A licensed professional independently evaluates your needs.']].map(([t,d],i)=><article className="reveal" key={t}><span>0{i+1}</span><h3>{t}</h3><p>{d}</p></article>)}</div></section>
<section id="faq" className="section faq"><div><p className="eyebrow">04 / GOOD TO KNOW</p><h2>Questions,<br/>answered.</h2></div><div>{questions.map(([q,a],i)=><div className="question" key={q}><button aria-expanded={open===i} aria-controls={`answer-${i}`} onClick={()=>setOpen(open===i?null:i)}>{q}{open===i?<Minus size={20}/>:<Plus size={20}/>}</button><p id={`answer-${i}`} hidden={open!==i}>{a}</p></div>)}</div></section>
</main>}
