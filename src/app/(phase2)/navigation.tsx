"use client";
import {useState,useRef} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {usePathname} from 'next/navigation';
import {Menu,X,ArrowUpRight} from 'lucide-react';
const links=[['Wellness','/wellness'],['Our approach','/about'],['How it works','/how-it-works'],['FAQ','/faq'],['Patient portal','/portal']];
export default function Navigation(){const [open,setOpen]=useState(false);const path=usePathname();const toggle=useRef<HTMLButtonElement>(null);return <header className="p2nav" onKeyDown={e=>{if(e.key==='Escape'&&open){setOpen(false);toggle.current?.focus()}}}><Link className="p2brand" href="/" onClick={()=>setOpen(false)}><Image src="/alture-logo.svg" alt="" width={42} height={28}/>ALTURE</Link><button ref={toggle} className="p3menu" aria-expanded={open} aria-controls="p3links" aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><nav id="p3links" className={open?'p3links p3open':'p3links'} aria-label="Main navigation">{links.map(([label,url])=><Link key={url} href={url} aria-current={path===url?'page':undefined} onClick={()=>setOpen(false)}>{label}</Link>)}<Link className="p2button p3mobilecta" href="/consultation" onClick={()=>setOpen(false)}>Explore consultation <ArrowUpRight size={16}/></Link></nav><Link className="p2button p3desktopcta" href="/consultation">Explore consultation <ArrowUpRight size={16}/></Link></header>}
