"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { productShowcaseHref, publicLinks } from "./shared";

export default function Navigation({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  const navId = home ? "home-navlinks" : "p3links";
  const navClass = home ? (open ? "navlinks shown" : "navlinks") : (open ? "p3links p3open" : "p3links");

  return (
    <header
      className={home ? "nav" : "p2nav"}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <Link className={home ? "brand" : "p2brand"} href="/" onClick={() => setOpen(false)}>
        <Image src="/alture-logo.svg" alt="" width={42} height={28} />
        ALTURE
      </Link>
      <button
        ref={toggle}
        className={home ? "menu" : "p3menu"}
        aria-expanded={open}
        aria-controls={navId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav id={navId} className={navClass} aria-label="Main navigation">
        {publicLinks.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            aria-current={path === href || (path.startsWith("/products/") && href === productShowcaseHref) ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
