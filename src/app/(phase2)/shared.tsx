import Image from 'next/image';import Link from 'next/link';
export const productShowcaseHref = "/#options";
export const careAccessHref = "/how-it-works#care-access";
export const careRolesHref = "/how-it-works#prescribing-and-pharmacy";

export const publicLinks = [
  { label: "Products", href: productShowcaseHref },
  { label: "How it works", href: "/how-it-works" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
] as const;

export const policyLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Consent overview", href: "/consent" },
] as const;

export function Hero({tag,title,accent,copy,image}:{tag:string;title:string;accent:string;copy:string;image:string}){return <section className="p2hero"><div className="p2intro"><p className="p2tag">{tag}</p><h1>{title}<br/><em>{accent}</em></h1><p>{copy}</p><Link className="p2button" href={careAccessHref}>Explore the care journey ↗</Link></div><div className="p2photo"><Image src={`/images/${image}.jpg`} alt="" fill sizes="(max-width:850px) 100vw, 50vw" priority/></div></section>}
export function Cards({items}:{items:{title:string;copy:string;href?:string;image?:string}[]}){return <div className="p2grid">{items.map(x=><article className="p2card" key={x.title}>{x.image&&<div className="p2photo"><Image src={`/images/${x.image}.jpg`} alt="" fill sizes="(max-width:850px) 100vw, 33vw"/></div>}<h3>{x.title}</h3><p>{x.copy}</p>{x.href&&<Link href={x.href}>Explore more ↗</Link>}</article>)}</div>}
